import catalog from './catalog.json' with { type: 'json' };

const { paths, labels, electives } = catalog;
const sidebarGroup = (label, lessons, collapsed) => ({
  label,
  collapsed,
  items: lessons.map((slug) => 'lessons/' + slug),
});

export const requiredSidebar = Object.entries(paths).map(([key, lessons]) =>
  sidebarGroup(labels[key], lessons, true));
export const electiveSidebar = Object.values(electives).map(({ label, lessons }) =>
  sidebarGroup(`Optional · ${label}`, lessons, false));

export function routeLessons(route) {
  if (typeof route !== 'string' || route === 'shared' || !Object.hasOwn(paths, route)) return [];
  return [...new Set([...paths[route], ...paths.shared])];
}

export function lessonSequence(slug) {
  const sequences = [
    ...Object.entries(electives).map(([key, { label, lessons }]) =>
      ({ key, label: `Optional · ${label}`, lessons })),
  ];
  for (const [key, lessons] of Object.entries(paths)) {
    if (key === 'shared' || lessons.includes(slug) || slug === paths.shared[0]) {
      sequences.push({ key, label: labels[key], lessons: key === 'shared' ? lessons : routeLessons(key) });
    }
  }
  return sequences.flatMap(({ key, label, lessons }) => {
    const index = lessons.indexOf(slug);
    if (index < 0) return [];
    return [{ key, label, previous: lessons[index - 1], next: lessons[index + 1] }];
  });
}
