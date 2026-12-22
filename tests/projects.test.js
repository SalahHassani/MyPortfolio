import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, PROJECT_FILTERS, CV_PROJECT_IDS } from '../src/data/projects.js';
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
import { getProjectCategoryCounts, getProgressionSummary } from '../src/utils/profileStats.js';

test('chart totals agree with each project filter', () => {
  const stats = getProjectCategoryCounts(PROJECTS, PROJECT_FILTERS);
  assert.ok(!stats.some(s => s.category === 'In Progress'));
  for (const {category, count} of stats) {
    assert.equal(count, filterProjects(PROJECTS, category, '').length);
  }
  assert.deepEqual(filterProjects(PROJECTS, 'In Progress', '').map(p => p.title).sort(),
    ['CostraMesh', 'Flowlet', 'Memory Engine']);
});

test('both work roles count alongside current studies', () => {
  assert.equal(getProgressionSummary(TIMELINE_ITEMS).currentCount, 3);
  assert.deepEqual(TIMELINE_ITEMS.filter(i => i.isCurrent && i.type === 'work')
    .map(i => i.organization).sort(), ['QuantSingularity', 'SchengeN Routes']);
});
