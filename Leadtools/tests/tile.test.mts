import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTiles } from '../src/lib/calculators/tile.ts';

const base = {
  roomLength: 4,
  roomWidth: 3,
  tileLength: 0.5,
  tileWidth: 0.5,
  wastagePercent: 0,
};

test('exact tile count without wastage', () => {
  const result = calculateTiles(base);
  assert.ok(result);
  assert.ok(Math.abs(result.roomAreaSquareMetres - 12) < 1e-12);
  assert.ok(Math.abs(result.tileAreaSquareMetres - 0.25) < 1e-12);
  assert.ok(Math.abs(result.exactTiles - 48) < 1e-12);
  assert.equal(result.tilesRequired, 48);
});

test('fractional tiles are rounded up', () => {
  const result = calculateTiles({ ...base, roomLength: 4.1 });
  assert.ok(result);
  assert.ok(Math.abs(result.exactTiles - 49.2) < 1e-9);
  assert.equal(result.tilesRequired, 50);
});

test('wastage increases the quantity and still rounds up', () => {
  const result = calculateTiles({ ...base, wastagePercent: 10 });
  assert.ok(result);
  assert.ok(Math.abs(result.exactTiles * 1.1 - 52.8) < 1e-9);
  assert.equal(result.tilesRequired, 53);
});

test('invalid dimensions or wastage return null', () => {
  assert.equal(calculateTiles({ ...base, roomLength: 0 }), null);
  assert.equal(calculateTiles({ ...base, tileLength: 0 }), null);
  assert.equal(calculateTiles({ ...base, wastagePercent: 120 }), null);
  assert.equal(calculateTiles({ ...base, roomWidth: Number.NaN }), null);
});
