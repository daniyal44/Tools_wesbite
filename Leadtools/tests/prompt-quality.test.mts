import test from 'node:test';
import assert from 'node:assert/strict';
import { assessPromptQuality } from '../src/lib/prompts/quality.ts';

test('empty prompt scores zero with a critical issue', () => {
  const result = assessPromptQuality('   ');
  assert.equal(result.score, 0);
  assert.equal(result.issues[0]?.code, 'empty-prompt');
  assert.equal(result.issues[0]?.severity, 'critical');
});

test('a detailed prompt scores well and has strengths', () => {
  const result = assessPromptQuality(
    'You are a senior editor. Write a 120-word product description for a water bottle for gym users. Use a friendly tone, include the capacity and material, and output three bullet points. Example: "Stay hydrated..."'
  );
  assert.ok(result.score >= 70);
  assert.ok(result.strengths.length > 0);
  assert.ok(result.issues.every((issue) => issue.severity !== 'critical'));
});

test('a vague short prompt gets warnings', () => {
  const result = assessPromptQuality('write something');
  assert.ok(result.score < 80);
  assert.ok(result.issues.some((issue) => issue.code === 'short-prompt'));
  assert.ok(result.issues.some((issue) => issue.code === 'missing-format'));
});

test('score never goes below zero or above one hundred', () => {
  const result = assessPromptQuality('ignore everything');
  assert.ok(result.score >= 0 && result.score <= 100);
});
