// A project can have one or more categories.
// New style: categories: ["Computer Vision", "AI & Deep Learning"]
// Old style (still supported): category: "Generative AI"
export function getCategories(project) {
  if (Array.isArray(project.categories)) return project.categories;
  return project.category ? [project.category] : [];
}

// Work in progress and hackathon wins are featured automatically
export function isFeatured(project) {
  return !!(project.inProgress || project.hackathonWin);
}

// Filters that are not categories but flags on the project
export const SPECIAL_FILTERS = {
  All: () => true,
  Featured: isFeatured,
  "In Progress": (p) => !!p.inProgress,
  Hackathons: (p) => !!p.hackathon,
  "Hackathon Wins": (p) => !!p.hackathonWin
};

export function matchesProjectFilter(project, filter) {
  const special = SPECIAL_FILTERS[filter];
  return special ? special(project) : getCategories(project).includes(filter);
}
