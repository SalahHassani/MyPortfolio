import { isFeatured } from './projectCategories.js';

// Featured projects in display order: work in progress, then hackathon wins.
export function getFeatured(projects) {
  const featured = projects.filter(isFeatured);
  return [
    ...featured.filter((p) => p.inProgress),
    ...featured.filter((p) => !p.inProgress)
  ];
}

// Sizes the featured cards for a six-column row: three cards side by side, two
// sharing a row, and a card left alone on its row filling it as a strip.
export function layoutFeatured(projects) {
  const ordered = getFeatured(projects);
  const leftover = ordered.length % 3;

  return ordered.map((project, index) => {
    const onLastRow = index >= ordered.length - leftover;
    return { project, perRow: onLastRow ? leftover : 3 };
  });
}

// Projects for the CV: everything featured, then the listed finished projects.
export function getCvProjects(projects, listedIds) {
  const listed = listedIds.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  return [...new Set([...getFeatured(projects), ...listed])];
}

// "A", "A & B" or "A, B & C"
export function joinNames(names) {
  return names.length < 2
    ? names.join("")
    : `${names.slice(0, -1).join(", ")} & ${names.at(-1)}`;
}
