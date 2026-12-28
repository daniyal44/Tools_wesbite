import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateBmr } from '../src/lib/fitness/bmr.ts';
import { calculateWaterTank } from '../src/lib/calculators/water-tank.ts';

test('BMR uses the Mifflin-St Jeor formula', () => {
  const result = calculateBmr({
    sex: 'male',
    age: 30,
    heightCm: 175,
    weightKg: 70,
    activityLevel: 'sedentary',
  });
  assert.ok(result);
  assert.equal(result.bmr, 1649);
  assert.equal(result.tdee, 1979);
});

test('BMR uses the female constant', () => {
  const result = calculateBmr({
    sex: 'female',
    age: 30,
    heightCm: 160,
    weightKg: 60,
    activityLevel: 'light',
  });
  assert.ok(result);
  assert.ok(result.bmr > 0);
  assert.ok(result.tdee > result.bmr);
});

test('BMR rejects invalid input', () => {
  assert.equal(
    calculateBmr({ sex: 'male', age: 0, heightCm: 175, weightKg: 70, activityLevel: 'moderate' }),
    null
  );
  assert.equal(
    calculateBmr({ sex: 'male', age: 30, heightCm: -1, weightKg: 70, activityLevel: 'moderate' }),
    null
  );
  assert.equal(
    calculateBmr({ sex: 'male', age: 30, heightCm: 175, weightKg: 70, activityLevel: 'unknown' as never }),
    null
  );
});

test('water tank calculates rectangular volume and conversions', () => {
  const result = calculateWaterTank({ shape: 'rectangular', lengthM: 2, widthM: 1, heightM: 0.5 });
  assert.ok(result);
  assert.equal(result.volumeM3, 1);
  assert.equal(result.liters, 1000);
  assert.ok(Math.abs(result.usGallons - 264) <= 1);
  assert.ok(Math.abs(result.imperialGallons - 220) <= 1);
});

test('water tank calculates cylindrical volume', () => {
  const result = calculateWaterTank({ shape: 'cylindrical', radiusM: 1, heightM: 1 });
  assert.ok(result);
  assert.ok(Math.abs(result.volumeM3 - Math.PI) < 0.001);
  assert.ok(Math.abs(result.liters - Math.PI * 1000) < 1);
});

test('water tank rejects non-positive dimensions', () => {
  assert.equal(
    calculateWaterTank({ shape: 'rectangular', lengthM: 0, widthM: 1, heightM: 1 }),
    null
  );
  assert.equal(
    calculateWaterTank({ shape: 'cylindrical', radiusM: 1, heightM: -1 }),
    null
  );
});
