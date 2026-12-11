import bank from './questions.json';
import catalog from './catalog.json';
import { chooseRoute, scoreSkills } from './placement.mjs';
import { activeLesson, decodeProgress, encodeProgress, loadProgress, quizPlacement, saveProgress, STORAGE_KEY } from './progress.mjs';

const { lessons } = catalog;
const basePath = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
const lessonURL = (id) => basePath + '/lessons/' + id + '/';

function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function inlineCode(node, text) {
  const parts = text.split('`');
  parts.forEach((part, index) => node.append(index % 2 ? element('code', part) : part));
}

function lessonLink(id, title = lessons[id].title) {
  const link = element('a', title + ' (opens in new tab)');
  link.href = lessonURL(id);
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

function questionField({ id, prompt, hint, code, context, choices, exclusive }) {
  const field = element('fieldset');
  field.dataset.question = id;
  const legend = element('legend');
  inlineCode(legend, prompt);
  field.append(legend);

  const describedBy = [];
  const hintParts = [];
  if (hint) hintParts.push(hint);
  if (exclusive) hintParts.push('Selecting “Not sure yet” clears other choices in this question.');
  if (hintParts.length) {
    const instructions = element('p', hintParts.join(' '));
    instructions.className = 'quiz-hint';
    instructions.id = id + '-hint';
    describedBy.push(instructions.id);
    field.append(instructions);
  }

  if (code) {
    const pre = element('pre');
    pre.tabIndex = 0;
    pre.setAttribute('aria-label', 'Code sample for question ' + id);
    pre.append(element('code', code));
    field.append(pre);
  }

  if (context) {
    const contextLine = element('p');
    contextLine.id = id + '-context';
    describedBy.push(contextLine.id);
    inlineCode(contextLine, context);
    field.append(contextLine);
  }

  if (describedBy.length) {
    field.setAttribute('aria-describedby', describedBy.join(' '));
  }

  for (const [value, text] of choices) {
    const label = element('label');
    label.className = 'quiz-choice';
    const input = element('input');
    input.type = exclusive ? 'checkbox' : 'radio';
    input.name = id;
    input.value = value;
    const caption = element('span');
    inlineCode(caption, text);
    label.append(input, caption);
    field.append(label);
  }
  return field;
}

for (const quiz of document.querySelectorAll('[data-placement-quiz]')) {
  const form = quiz.querySelector('[data-quiz-form]');
  const liveRegion = quiz.querySelector('[data-quiz-live]');
  const stepNotice = quiz.querySelector('[data-step-notice]');
  const stepNoticeText = quiz.querySelector('[data-step-notice-text]');
  const practical = quiz.querySelector('[data-practical]');
  const progress = quiz.querySelector('[data-quiz-progress]');
  const questionList = quiz.querySelector('[data-question-list]');
  const errorBox = quiz.querySelector('[data-quiz-error]');
  const submit = form.querySelector('button[type=submit]');
  const resetButtons = quiz.querySelectorAll('[data-quiz-reset]');
  const results = quiz.querySelector('[data-results]');
  const recommendation = quiz.querySelector('[data-recommendation]');
  const skillResults = quiz.querySelector('[data-skill-results]');
  const revisit = quiz.querySelector('[data-revisit]');
  const progressCode = quiz.querySelector('[data-progress-code]');
  const copyButton = quiz.querySelector('[data-progress-copy]');
  const loadButton = quiz.querySelector('[data-progress-load]');
  const clearButton = quiz.querySelector('[data-progress-clear]');
  const resume = quiz.querySelector('[data-quiz-resume]');
  const progressStatus = quiz.querySelector('[data-progress-status]');

  let route = null;
  let answers = {};
  let scores = null;
  let announceTimer = 0;
  let submitted = false;
  let state = loadProgress();
  let storageAvailable = true;

  function quizSnapshot() {
    if (!route) return null;
    return {
      q1: form.elements.Q1.value,
      q2: form.elements.Q2.value,
      answers: Object.fromEntries(Object.entries(answers).map(([id, set]) => [id, [...set]])),
      submitted,
    };
  }

  function persist(enrollment) {
    const latest = storageAvailable ? loadProgress() : state;
    state = { ...latest, quiz: quizSnapshot() };
    if (enrollment) state.enrollment = enrollment;
    storageAvailable = saveProgress(state);
    renderResume();
    if (!storageAvailable) {
      setProgressStatus('This browser blocks saving. You can read lessons and copy a progress code. Lesson completion requires browser storage.');
    }
  }

  function renderResume() {
    const current = activeLesson(state);
    resume.hidden = !current || !results.hidden;
    resume.replaceChildren();
    if (current) resume.append('Continue your route with ', lessonLink(current), '.');
  }

  function announce(text) {
    if (!liveRegion) return;
    window.clearTimeout(announceTimer);
    liveRegion.textContent = '';
    announceTimer = window.setTimeout(() => {
      liveRegion.textContent = text;
    }, 20);
  }

  function clearResults() {
    scores = null;
    submitted = false;
    results.hidden = true;
  }

  function updateProgress() {
    if (!route) {
      progress.textContent = '';
      submit.setAttribute('aria-disabled', 'true');
      return;
    }
    const questions = bank.routes[route].questions;
    const answeredCount = questions.filter(({ id }) => answers[id]?.size).length;
    const remaining = questions.length - answeredCount;
    progress.textContent = remaining === 0
      ? `All ${questions.length} practical questions answered.`
      : `${answeredCount} of ${questions.length} practical questions answered.`;
    submit.setAttribute('aria-disabled', String(remaining > 0));
  }

  function renderRecommendation() {
    if (!scores) return null;
    if (!state.enrollment) return null;
    const current = activeLesson(state);
    const id = current ?? state.enrollment.start;
    const lead = element('p', current ? 'Your current lesson' : 'Your assigned route is complete. Review your starting lesson any time.');
    const heading = element('h3');
    heading.append(lessonLink(id));
    const routeLabel = element('p', catalog.labels[state.enrollment.route]);
    const prerequisites = element('p');
    prerequisites.append(element('strong', 'Prerequisites'), ' — ' + lessons[id].prerequisites);
    recommendation.replaceChildren(routeLabel, lead, heading, prerequisites);
    return { id };
  }

  function selectRoute() {
    route = chooseRoute(form.elements.Q1.value, form.elements.Q2.value);
    answers = {};
    errorBox.hidden = true;
    errorBox.textContent = '';
    practical.hidden = !route;
    if (!route) {
      stepNotice.hidden = true;
      stepNoticeText.textContent = '';
      questionList.replaceChildren();
      updateProgress();
      return null;
    }
    const selected = bank.routes[route];
    practical.querySelector('[data-route-title]').textContent = 'Step 2 of 2 · ' + selected.title;
    questionList.replaceChildren(...selected.questions.map(questionField));
    stepNoticeText.textContent = `Path selected: ${selected.title} (${selected.questions.length} questions).`;
    stepNotice.hidden = false;
    updateProgress();
    return selected;
  }

  function showResults({ focus }) {
    scores = scoreSkills(bank, route, answers);
    submitted = true;
    const rec = renderRecommendation();
    skillResults.replaceChildren(...scores.map(({ name, passed: demonstrated }) => {
      const item = element('li');
      const label = element('span', name);
      label.className = 'skill-name';
      const badge = element('span');
      badge.className = 'skill-badge';
      badge.dataset.status = demonstrated ? 'pass' : 'revisit';
      const icon = element('span', demonstrated ? '✓' : '!');
      icon.setAttribute('aria-hidden', 'true');
      badge.append(icon, ' ', demonstrated ? 'Demonstrated in quiz' : 'Revisit');
      item.append(label, badge);
      return item;
    }));
    const gaps = scores.filter(({ passed: demonstrated }) => !demonstrated);
    if (gaps.length) {
      const list = element('ul');
      for (const { name, practice } of gaps) {
        const item = element('li');
        item.append(name + ' — ', lessonLink(practice));
        list.append(item);
      }
      revisit.replaceChildren(list);
    } else {
      revisit.replaceChildren(element('p', 'No quiz skills to revisit.'));
    }
    results.hidden = false;
    renderResume();
    if (!focus) return;
    if (rec) announce(`Placement ready. Current lesson: ${lessons[rec.id].title}.`);
    results.querySelector('h2').focus({ preventScroll: true });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    results.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
  }

  function applyProgress(data) {
    state = data;
    form.reset();
    clearResults();
    const saved = data.quiz;
    if (saved) {
      for (const name of ['Q1', 'Q2']) {
        const value = name === 'Q1' ? saved.q1 : saved.q2;
        const input = form.querySelector(`input[name="${name}"][value="${CSS.escape(String(value ?? ''))}"]`);
        if (input) input.checked = true;
      }
    }
    if (saved && selectRoute()) {
      for (const question of bank.routes[route].questions) {
        const raw = saved.answers?.[question.id];
        if (!Array.isArray(raw)) continue;
        const values = raw.filter((value) =>
          question.choices.some(([choice]) => choice === value));
        if (!values.length) continue;
        answers[question.id] = new Set(values);
        for (const value of values) {
          const input = questionList.querySelector(`input[name="${question.id}"][value="${CSS.escape(value)}"]`);
          if (input) input.checked = true;
        }
      }
      updateProgress();
      const complete = bank.routes[route].questions.every(({ id }) => answers[id]?.size);
      if (saved.submitted && complete) showResults({ focus: false });
    } else {
      selectRoute();
    }
    renderResume();
  }

  function setProgressStatus(text) {
    progressStatus.textContent = text;
  }

  form.addEventListener('change', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    const hadResults = !results.hidden;
    clearResults();

    if (input.name === 'Q1' || input.name === 'Q2') {
      const selected = selectRoute();
      persist();
      if (!selected) {
        if (hadResults) announce('Previous results cleared.');
        return;
      }
      announce(
        (hadResults ? 'Previous results cleared. ' : '') +
        `Selected path: ${selected.title}. ${selected.questions.length} practical questions added below.`
      );
      return;
    }

    const question = bank.routes[route].questions.find(({ id }) => id === input.name);
    const controls = [...input.closest('fieldset').querySelectorAll('input')];
    let clearedOthers = false;
    if (question.exclusive && input.checked) {
      if (input.value === question.exclusive) {
        controls.forEach((control) => {
          if (control !== input && control.checked) {
            control.checked = false;
            clearedOthers = true;
          }
        });
      } else {
        const exclusiveControl = controls.find((control) => control.value === question.exclusive);
        if (exclusiveControl) exclusiveControl.checked = false;
      }
    }
    answers[question.id] = new Set(controls.filter((control) => control.checked).map(({ value }) => value));
    updateProgress();
    persist();
    if (!errorBox.hidden && bank.routes[route].questions.every(({ id }) => answers[id]?.size)) {
      errorBox.hidden = true;
      errorBox.textContent = '';
    }
    if (clearedOthers) {
      announce('Other choices cleared for this question.');
    } else if (hadResults) {
      announce('Answer updated. Previous results cleared.');
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!route) {
      errorBox.textContent = 'Select both experience descriptions before viewing your placement.';
      errorBox.hidden = false;
      form.querySelector('input[name="Q1"]')?.focus();
      return;
    }
    const missing = bank.routes[route].questions.filter(({ id }) => !answers[id]?.size);
    if (missing.length) {
      errorBox.textContent = `Answer all practical questions before viewing your placement. ${missing.length} remaining.`;
      errorBox.hidden = false;
      questionList.querySelector(`[data-question="${missing[0].id}"] input`)?.focus();
      return;
    }

    errorBox.hidden = true;
    errorBox.textContent = '';
    submitted = true;
    persist(quizPlacement(quizSnapshot()));
    showResults({ focus: true });
  });

  for (const button of resetButtons) {
    button.addEventListener('click', () => {
      form.reset();
      route = null;
      answers = {};
      clearResults();
      practical.hidden = true;
      stepNotice.hidden = true;
      stepNoticeText.textContent = '';
      questionList.replaceChildren();
      errorBox.hidden = true;
      errorBox.textContent = '';
      updateProgress();
      persist();
      announce('Quiz restarted. Experience and practical answers cleared. Your current route and lesson progress are kept until you submit another placement.');
      form.querySelector('input[name="Q1"]')?.focus();
    });
  }

  copyButton.addEventListener('click', async () => {
    progressCode.value = encodeProgress(storageAvailable ? loadProgress() : state);
    progressCode.select();
    let copied = false;
    try {
      await navigator.clipboard.writeText(progressCode.value);
      copied = true;
    } catch {
      copied = false;
    }
    setProgressStatus(copied
      ? 'Progress code copied. It includes lesson progress, placement, and quiz answers.'
      : 'Progress code is selected in the box. Copy it with your keyboard or menu.');
  });

  loadButton.addEventListener('click', () => {
    let data;
    try {
      data = decodeProgress(progressCode.value);
    } catch {
      setProgressStatus('That progress code could not be read. Paste the whole code, starting with VEXWIKI1-.');
      progressCode.focus();
      return;
    }
    applyProgress(data);
    storageAvailable = saveProgress(state);
    setProgressStatus(`Progress loaded. ${state.passed.length} lessons recorded as complete.`
      + (storageAvailable ? '' : ' Browser storage is unavailable, so this will clear on reload.'));
  });

  clearButton.addEventListener('click', () => {
    if (!window.confirm('Clear all lesson progress, placement, and quiz answers saved in this browser? Copy your progress code first if you want a backup.')) return;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage unavailable: nothing saved to clear.
    }
    applyProgress(loadProgress());
    progressCode.value = '';
    setProgressStatus('Saved progress cleared from this browser.');
  });

  applyProgress(state);
  persist();
  quiz.querySelector('[data-quiz-interactive]').hidden = false;
}
