import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/siteData';
import {
  easeOutCubic,
  filterProjectsByCategory,
  formatCounterValue,
  generateInquiryReference,
  validateContactForm,
} from './siteLogic';

test('filterProjectsByCategory returns all items for All category', () => {
  const filtered = filterProjectsByCategory(PROJECTS, 'All');
  assert.equal(filtered.length, PROJECTS.length);
});

test('filterProjectsByCategory filters accurately by category', () => {
  const web = filterProjectsByCategory(PROJECTS, 'Web Platforms');
  assert.ok(web.length > 0);
  assert.ok(web.every((p) => p.category === 'Web Platforms'));

  const brand = filterProjectsByCategory(PROJECTS, 'Brand & PR');
  assert.ok(brand.length > 0);
  assert.ok(brand.every((p) => p.category === 'Brand & PR'));
});

test('validateContactForm rejects empty or invalid submissions', () => {
  const result = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    phone: '123',
    service: '',
    message: 'Hi',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.service);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts valid input with optional phone omitted', () => {
  const result = validateContactForm({
    name: 'Jordan Lee',
    email: 'jordan@acme.io',
    phone: '',
    service: 'Web Engineering & Platforms',
    message: 'We are launching a new product in Q2 and need a flagship site.',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('easeOutCubic clamps and hits endpoints accurately', () => {
  assert.equal(easeOutCubic(-0.2), 0);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(1.5), 1);
  assert.ok(easeOutCubic(0.5) > 0.8);
});

test('formatCounterValue formats integer and decimal counters cleanly', () => {
  assert.equal(formatCounterValue(180, 1, '+'), '180+');
  assert.equal(formatCounterValue(3.6, 1, 'x'), '3.6x');
  assert.equal(formatCounterValue(180, 0, '+'), '0+');
});

test('generateInquiryReference returns deterministic 4PR reference format', () => {
  assert.equal(generateInquiryReference(123456789), '4PR-56789');
  assert.match(generateInquiryReference(42), /^4PR-\d{5}$/);
});

test('validateContactForm allows empty service when requireService is false', () => {
  const result = validateContactForm(
    {
      name: 'Jordan Lee',
      email: 'jordan@acme.io',
      phone: '',
      service: '',
      message: 'We would love to discuss a custom engagement.',
    },
    { requireService: false }
  );
  assert.equal(result.isValid, true);
  assert.equal(result.errors.service, undefined);
});

test('easeOutCubic and formatCounterValue guard against NaN and Infinity', () => {
  assert.equal(easeOutCubic(Number.NaN), 0);
  assert.equal(easeOutCubic(Number.POSITIVE_INFINITY), 0);
  assert.equal(formatCounterValue(Number.NaN, 1, '+'), '0+');
  assert.equal(formatCounterValue(100, Number.NaN, '+'), '0+');
});
