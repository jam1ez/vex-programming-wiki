import bank from './questions.json' with { type: 'json' };
import catalog from './catalog.json' with { type: 'json' };
import { chooseRoute, recommendLesson, scoreSkills } from './placement.mjs';
import { routeLessons } from './tracks.mjs';

export const STORAGE_KEY = 'vexwiki.progress.v1';
const CODE_PREFIX = 'VEXWIKI1-';

export function quizPlacement(quiz, passed = []) {
  const route = chooseRoute(quiz?.q1, quiz?.q2);
  if (!route || !quiz.submitted) return null;
  const answers = {};
  for (const { id, choices } of bank.routes[route].questions) {
    const values = quiz.answers?.[id];
    if (!Array.isArray(values)) return null;
    answers[id] = new Set(values.filter((value) => choices.some(([choice]) => choice === value)));
    if (!answers[id].size) return null;
  }
  const { id } = recommendLesson(route, scoreSkills(bank, route, answers), new Set(passed), catalog.paths);
  return { route, start: id };
}

function normalize(data) {
  const passed = Array.isArray(data?.passed)
    ? [...new Set(data.passed.filter((id) => typeof id === 'string' && Object.hasOwn(catalog.lessons, id)))]
    : [];
  const quiz = data?.quiz ?? null;
  const enrollment = data && Object.hasOwn(data, 'enrollment') ? data.enrollment : quizPlacement(quiz, passed);
  const valid = enrollment && routeLessons(enrollment.route).includes(enrollment.start);
  return { passed, quiz, enrollment: valid ? enrollment : null, updated: data?.updated ?? null };
}

export function activeLesson({ enrollment, passed }) {
  if (!enrollment) return null;
  const route = routeLessons(enrollment.route);
  return route.slice(route.indexOf(enrollment.start)).find((slug) => !passed.includes(slug)) ?? null;
}

export function loadProgress() {
  try {
    return normalize(JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'));
  } catch {
    return normalize(null);
  }
}

export function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...data, v: 1, updated: new Date().toISOString() }));
    return true;
  } catch {
    return false;
  }
}

export function encodeProgress(data) {
  const { passed, quiz, enrollment, updated } = normalize(data);
  const json = JSON.stringify({ v: 1, p: passed, q: quiz, r: enrollment, t: updated });
  const binary = Array.from(new TextEncoder().encode(json), (byte) => String.fromCharCode(byte)).join('');
  return CODE_PREFIX + btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeProgress(code) {
  const trimmed = code.replace(/\s+/g, '');
  if (!trimmed.startsWith(CODE_PREFIX)) throw new Error('prefix');
  const base64 = trimmed.slice(CODE_PREFIX.length).replace(/-/g, '+').replace(/_/g, '/');
  const json = new TextDecoder().decode(Uint8Array.from(atob(base64), (char) => char.charCodeAt(0)));
  const data = JSON.parse(json);
  if (data?.v !== 1 || !Array.isArray(data.p)) throw new Error('format');
  const progress = { passed: data.p, quiz: data.q, updated: data.t };
  if (Object.hasOwn(data, 'r')) progress.enrollment = data.r;
  return normalize(progress);
}
