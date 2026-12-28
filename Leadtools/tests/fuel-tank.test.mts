import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateFuelTank } from '../src/lib/calculators/fuel-tank.ts';

test('rectangular tank volume in litres', () => {
  const result = calculateFuelTank({
    shape: 'rectangular',
    length: 100,
    width: 50,
    height: 40,
    diameter: 0,
    unit: 'cm',
  });
  assert.ok(result);
  assert.ok(Math.abs(result.volumeLitres - 200) < 1e-9);
  assert.ok(Math.abs(result.volumeCubicMetres - 0.2) < 1e-12);
  assert.ok(Math.abs(result.volumeMillilitres - 200000) < 1e-6);
});

test('vertical and horizontal cylinder full volumes match', () => {
  const vertical = calculateFuelTank({
    shape: 'cylinder-vertical',
    length: 0,
    width: 0,
    height: 200,
    diameter: 100,
    unit: 'cm',
  });
  const horizontal = calculateFuelTank({
    shape: 'cylinder-horizontal',
    length: 200,
    width: 0,
    height: 0,
    diameter: 100,
    unit: 'cm',
  });
  assert.ok(vertical && horizontal);
  assert.ok(Math.abs(vertical.volumeLitres - horizontal.volumeLitres) < 1e-9);
  assert.ok(Math.abs(vertical.volumeLitres - 1570.7963267948966) < 1e-6);
});

test('fill percentage scales the volume', () => {
  const full = calculateFuelTank({
    shape: 'rectangular',
    length: 100,
    width: 50,
    height: 40,
    diameter: 0,
    unit: 'cm',
    fillPercent: 100,
  });
  const half = calculateFuelTank({
    shape: 'rectangular',
    length: 100,
    width: 50,
    height: 40,
    diameter: 0,
    unit: 'cm',
    fillPercent: 50,
  });
  assert.ok(full && half);
  assert.ok(Math.abs(half.volumeLitres - full.volumeLitres / 2) < 1e-9);
});

test('price per litre adds a cost', () => {
  const result = calculateFuelTank({
    shape: 'rectangular',
    length: 100,
    width: 50,
    height: 40,
    diameter: 0,
    unit: 'cm',
    pricePerLitre: 1.5,
  });
  assert.ok(result);
  assert.ok(Math.abs((result.cost ?? 0) - 300) < 1e-9);
});

test('imperial and metre units convert correctly', () => {
  const feet = calculateFuelTank({
    shape: 'rectangular',
    length: 1,
    width: 1,
    height: 1,
    diameter: 0,
    unit: 'ft',
  });
  assert.ok(feet);
  assert.ok(Math.abs(feet.volumeLitres - 28.316846592) < 1e-9);
});

test('invalid dimensions or fill level return null', () => {
  assert.equal(
    calculateFuelTank({
      shape: 'rectangular',
      length: 0,
      width: 50,
      height: 40,
      diameter: 0,
      unit: 'cm',
    }),
    null
  );
  assert.equal(
    calculateFuelTank({
      shape: 'rectangular',
      length: 100,
      width: 50,
      height: 40,
      diameter: 0,
      unit: 'cm',
      fillPercent: 150,
    }),
    null
  );
  assert.equal(
    calculateFuelTank({
      shape: 'rectangular',
      length: 100,
      width: 50,
      height: 40,
      diameter: 0,
      unit: 'furlong' as never,
    }),
    null
  );
});
