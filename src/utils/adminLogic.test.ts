import test from 'node:test';
import assert from 'node:assert/strict';
import { cloneDefaultSiteConfig } from '../data/defaultSiteConfig';
import {
  addCustomPageToConfig,
  deletePageFromConfig,
  moveItemInArray,
  movePageInConfig,
  normalizeImportedConfig,
  registerMultiClick,
  restorePageInConfig,
  slugifyPageId,
} from './adminLogic';

test('registerMultiClick unlocks on the 4th rapid click and resets buffer', () => {
  const c1 = registerMultiClick([], 1000, 4, 2400);
  assert.equal(c1.unlocked, false);
  assert.equal(c1.remaining, 3);

  const c2 = registerMultiClick(c1.timestamps, 1300, 4, 2400);
  assert.equal(c2.unlocked, false);
  assert.equal(c2.remaining, 2);

  const c3 = registerMultiClick(c2.timestamps, 1600, 4, 2400);
  assert.equal(c3.unlocked, false);
  assert.equal(c3.remaining, 1);

  const c4 = registerMultiClick(c3.timestamps, 1900, 4, 2400);
  assert.equal(c4.unlocked, true);
  assert.equal(c4.remaining, 0);
  assert.deepEqual(c4.timestamps, []);
});

test('registerMultiClick drops expired clicks outside rolling window', () => {
  const c1 = registerMultiClick([1000, 1100, 1200], 5000, 4, 2400);
  assert.equal(c1.unlocked, false);
  assert.equal(c1.count, 1);
  assert.equal(c1.remaining, 3);
});

test('deletePageFromConfig soft-deletes and restorePageInConfig brings page back', () => {
  const base = cloneDefaultSiteConfig();
  const afterDelete = deletePageFromConfig(base, 'portfolio');
  const portfolio = afterDelete.pages.find((p) => p.id === 'portfolio');
  assert.equal(portfolio?.deleted, true);

  const afterRestore = restorePageInConfig(afterDelete, 'portfolio');
  const restored = afterRestore.pages.find((p) => p.id === 'portfolio');
  assert.equal(restored?.deleted, false);
});

test('deletePageFromConfig permanent removes custom page completely', () => {
  const withCustom = addCustomPageToConfig(cloneDefaultSiteConfig(), 'Careers', 'Careers');
  assert.ok(withCustom.pages.some((p) => p.id === 'careers'));

  const removed = deletePageFromConfig(withCustom, 'careers', true);
  assert.equal(removed.pages.some((p) => p.id === 'careers'), false);
});

test('movePageInConfig reorders active pages while skipping deleted ones', () => {
  let config = cloneDefaultSiteConfig();
  config = deletePageFromConfig(config, 'about');
  // Active order starts: home, services, portfolio, ...
  const moved = movePageInConfig(config, 'services', 'up');
  const activeIds = moved.pages.filter((p) => !p.deleted).map((p) => p.id);
  assert.equal(activeIds[0], 'services');
  assert.equal(activeIds[1], 'home');
});

test('slugifyPageId avoids collisions cleanly', () => {
  assert.equal(slugifyPageId('Press Room!', ['press-room']), 'press-room-2');
  assert.equal(slugifyPageId('  ', []), 'custom-page');
});

test('moveItemInArray swaps items immutably and guards bounds', () => {
  const arr = ['a', 'b', 'c'];
  assert.deepEqual(moveItemInArray(arr, 1, 'up'), ['b', 'a', 'c']);
  assert.deepEqual(moveItemInArray(arr, 0, 'up'), ['a', 'b', 'c']);
  assert.deepEqual(moveItemInArray(arr, 2, 'down'), ['a', 'b', 'c']);
});

test('normalizeImportedConfig validates structure and rejects invalid data', () => {
  const fallback = cloneDefaultSiteConfig();
  assert.equal(normalizeImportedConfig(null, fallback), null);
  assert.equal(normalizeImportedConfig({ foo: 'bar' }, fallback), null);

  const modified = cloneDefaultSiteConfig();
  modified.hero.headlineHighlight2 = 'PURE IMPACT';
  const normalized = normalizeImportedConfig(modified, fallback);
  assert.equal(normalized?.hero.headlineHighlight2, 'PURE IMPACT');
});
