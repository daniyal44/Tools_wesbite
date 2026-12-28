import test from 'node:test';
import assert from 'node:assert/strict';
import { checkCodeQuality } from '../src/lib/developers/code-quality.ts';

test('clean code scores one hundred', () => {
  const result = checkCodeQuality('const answer = 42;\n');
  assert.equal(result.score, 100);
  assert.equal(result.issues.length, 0);
});

test('debug logs are informational', () => {
  const result = checkCodeQuality('console.log(1);\n');
  assert.ok(result.score < 100);
  assert.equal(result.issues[0]?.severity, 'info');
  assert.ok(result.issues.some((issue) => issue.code === 'debug-log'));
});

test('trailing whitespace, long lines and TODO markers are reported', () => {
  const result = checkCodeQuality('const x = 1;   \n' + 'const y = "' + 'a'.repeat(120) + '";\n// TODO: finish\n');
  assert.ok(result.score < 100);
  assert.ok(result.issues.some((issue) => issue.code === 'trailing-whitespace'));
  assert.ok(result.issues.some((issue) => issue.code === 'long-line'));
  assert.ok(result.issues.some((issue) => issue.code === 'todo-marker'));
});

test('empty input is a critical issue', () => {
  const result = checkCodeQuality('   \n');
  assert.equal(result.score, 0);
  assert.equal(result.issues[0]?.code, 'empty-input');
  assert.equal(result.issues[0]?.severity, 'critical');
});

test('custom line length is respected', () => {
  const result = checkCodeQuality('const a = 1;\nconst b = 2;\n', 5);
  assert.ok(result.issues.some((issue) => issue.code === 'long-line'));
});
