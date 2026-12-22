import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, PROJECT_FILTERS, CV_PROJECT_IDS } from '../src/data/projects.js';
import { getCvProjects, joinNames, layoutFeatured } from '../src/utils/featuredLayout.js';
import { filterProjects } from '../src/utils/projectFilters.js';

test('All includes every project and recent additions are searchable', () => {
  assert.deepEqual(filterProjects(PROJECTS, 'All', ''), PROJECTS);
  for (const title of ['SchengeN Routes', 'Privacy Avatar', 'SkyVision']) {
    assert.ok(filterProjects(PROJECTS, 'All', title).some(p => p.title === title), title);
  }
});

test('every CV project exists', () => {
  for (const id of CV_PROJECT_IDS) assert.ok(PROJECTS.some(p => p.id === id), id);
});

test('Hackathon filters reflect project flags', () => {
  for (const [label, flag] of [['Hackathons', 'hackathon'], ['Hackathon Wins', 'hackathonWin']]) {
    assert.ok(PROJECT_FILTERS.includes(label));
    const matches = filterProjects(PROJECTS, label, '');
    assert.ok(matches.length);
    assert.deepEqual(matches, PROJECTS.filter(p => p[flag]));
  }
});

import { TIMELINE_ITEMS } from '../src/data/timeline.js';
import { getProjectCategoryCounts, getTopTechnologies, getProgressionSummary } from '../src/utils/profileStats.js';

test('chart totals agree with each project filter', () => {
  const stats = getProjectCategoryCounts(PROJECTS, PROJECT_FILTERS);
  assert.ok(!stats.some(s => s.category === 'In Progress'));
  for (const {category, count} of stats) {
    assert.equal(count, filterProjects(PROJECTS, category, '').length);
  }
});

test('both work roles count alongside current studies', () => {
  assert.equal(getProgressionSummary(TIMELINE_ITEMS).currentCount, 3);
  assert.deepEqual(TIMELINE_ITEMS.filter(i => i.isCurrent && i.type === 'work')
    .map(i => i.organization).sort(), ['QuantSingularity', 'SchengeN Routes']);
});

test('featured cards fill every row, with SkyVision last', () => {
  const win = { id: 'win', hackathonWin: true };
  const rows = (n) => layoutFeatured([win, ...Array.from({ length: n }, (_, i) =>
    ({ id: `p${i}`, inProgress: true }))]);
  assert.deepEqual([0, 1, 2, 3, 4].map((n) => rows(n).map((c) => c.perRow)),
    [[1], [2, 2], [3, 3, 3], [3, 3, 3, 1], [3, 3, 3, 2, 2]]);
  assert.equal(rows(3).at(-1).project, win);
});

test('finishing a project moves it to the regular list on its own', () => {
  const [first] = filterProjects(PROJECTS, 'In Progress', '');
  if (!first) return;
  const after = PROJECTS.map(p => p === first ? { ...p, inProgress: false, hackathonWin: false } : p);
  assert.ok(layoutFeatured(PROJECTS).some(c => c.project.id === first.id));
  assert.ok(!layoutFeatured(after).some(c => c.project.id === first.id));
});

test('CV lists featured projects first, without repeats', () => {
  const cv = getCvProjects(PROJECTS, CV_PROJECT_IDS);
  assert.equal(new Set(cv).size, cv.length);
  assert.deepEqual(cv.slice(0, layoutFeatured(PROJECTS).length), layoutFeatured(PROJECTS).map(c => c.project));
  assert.equal(joinNames(['A', 'B', 'C']), 'A, B & C');
});

test('most used technologies ignore letter case and sort by count', () => {
  const top = getTopTechnologies([{ tech: ['Scikit-learn', 'Python'] }, { tech: ['scikit-learn'] }], 1);
  assert.deepEqual(top, [{ name: 'Scikit-learn', count: 2 }]);
});
