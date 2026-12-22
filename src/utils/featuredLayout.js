// Orders the featured cards (work in progress first) and sizes them for a
// six-column row: three cards side by side, two sharing a row, and a card
// left alone on its row filling it as a horizontal strip.
export function layoutFeatured(projects) {
  const featured = projects.filter((p) => p.featured);
  const ordered = [
    ...featured.filter((p) => p.inProgress),
    ...featured.filter((p) => !p.inProgress)
  ];
  const leftover = ordered.length % 3;

  return ordered.map((project, index) => {
    const onLastRow = index >= ordered.length - leftover;
    return { project, perRow: onLastRow ? leftover : 3 };
  });
}
