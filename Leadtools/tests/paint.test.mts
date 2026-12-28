import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatePaint } from '../src/lib/calculators/paint.ts';

const base = {
  wallLength: 5,
  wallHeight: 3,
  wallCount: 1,
  openingsArea: 0,
  coats: 2,
  coveragePerLitre: 10,
  wastagePercent: 0,
};

test('base paint calculation uses area, coverage and coats', () => {
  const result = calculatePaint(base);
  assert.ok(result);
  assert.ok(Math.abs(result.grossAreaSquareMetres - 15) < 1e-12);
  assert.ok(Math.abs(result.netAreaSquareMetres - 15) < 1e-12);
  assert.ok(Math.abs(result.paintPerCoatLitres - 1.5) < 1e-12);
  assert.ok(Math.abs(result.totalLitres - 3) < 1e-12);
});

test('openings reduce the painted area', () => {
  const result = calculatePaint({ ...base, openingsArea: 5 });
  assert.ok(result);
  assert.ok(Math.abs(result.netAreaSquareMetres - 10) < 1e-12);
  assert.ok(Math.abs(result.totalLitres - 2) < 1e-12);
});

test('wastage increases the paint quantity', () => {
  const result = calculatePaint({ ...base, wastagePercent: 10 });
  assert.ok(result);
  assert.ok(Math.abs(result.netAreaSquareMetres - 16.5) < 1e-12);
  assert.ok(Math.abs(result.totalLitres - 3.3) < 1e-12);
});

test('openings equal to wall area produce zero paint', () => {
  const result = calculatePaint({ ...base, openingsArea: 15 });
  assert.ok(result);
  assert.equal(result.totalLitres, 0);
});

test('invalid dimensions, coverage, coats or wastage return null', () => {
  assert.equal(calculatePaint({ ...base, wallLength: 0 }), null);
  assert.equal(calculatePaint({ ...base, coveragePerLitre: 0 }), null);
  assert.equal(calculatePaint({ ...base, coats: 0 }), null);
  assert.equal(calculatePaint({ ...base, wastagePercent: 120 }), null);
  assert.equal(calculatePaint({ ...base, wallHeight: Number.NaN }), null);
});
