import { getCategories, SPECIAL_FILTERS } from "./projectCategories.js";

export function getSkillCategoryCounts(techStack, categories = []) {
  const countsMap = new Map();

  for (const item of techStack) {
    countsMap.set(item.category, (countsMap.get(item.category) || 0) + 1);
  }

  const orderedCategories = categories.filter((c) => c !== "All");
  const extraCategories = Array.from(countsMap.keys()).filter(
    (c) => !orderedCategories.includes(c)
  );

  return [...orderedCategories, ...extraCategories].map((category) => ({
    category,
    count: countsMap.get(category) || 0
  }));
}

export function getProjectCategoryCounts(projects, filterCategories = []) {
  const countsMap = new Map();

  // for (const project of projects) {
  //   countsMap.set(project.category, (countsMap.get(project.category) || 0) + 1);
  // }
  for (const project of projects) {
    for (const category of getCategories(project)) {
      countsMap.set(category, (countsMap.get(category) || 0) + 1);
    }
  }

  // const orderedCategories = filterCategories.filter(
  //   (c) => c !== "All" && c !== "Featured"
  // );

  const orderedCategories = filterCategories.filter((c) => !SPECIAL_FILTERS[c]);
  
  const extraCategories = Array.from(countsMap.keys()).filter(
    (c) => !orderedCategories.includes(c)
  );

  return [...orderedCategories, ...extraCategories].map((category) => ({
    category,
    count: countsMap.get(category) || 0
  }));
}

// The technologies used in the most projects, most used first
export function getTopTechnologies(projects, limit = 6) {
  const counts = new Map();

  for (const project of projects) {
    for (const name of project.tech) {
      const key = name.toLowerCase();
      const entry = counts.get(key) || { name, count: 0 };
      entry.count += 1;
      counts.set(key, entry);
    }
  }

  return [...counts.values()].sort((a, b) => b.count - a.count).slice(0, limit);
}

export function getProgressionSummary(timelineItems) {
  return {
    total: timelineItems.length,
    currentCount: timelineItems.filter((item) => item.isCurrent).length,
    completedCount: timelineItems.filter((item) => !item.isCurrent).length,
    items: timelineItems
  };
}