import assert from 'node:assert/strict';
import { test } from 'node:test';
import { add } from './math.js';

test('adds two numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('refuses what is not a finite number', () => {
  assert.throws(() => add(1, Number.NaN), TypeError);
  assert.throws(() => add('1', 2), TypeError);
});

test('adds negative numbers and zero', () => {
  assert.equal(add(-2, -3), -5);
  assert.equal(add(-2, 2), 0);
  assert.equal(add(0, 0), 0);
});

test('adds decimal numbers', () => {
  assert.equal(add(0.5, 0.25), 0.75);
});

test('refuses infinities and missing arguments', () => {
  assert.throws(() => add(Number.POSITIVE_INFINITY, 1), TypeError);
  assert.throws(() => add(1, Number.NEGATIVE_INFINITY), TypeError);
  assert.throws(() => add(1), TypeError);
  assert.throws(() => add(null, 1), TypeError);
});
