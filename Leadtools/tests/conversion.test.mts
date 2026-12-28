import test from 'node:test';
import assert from 'node:assert/strict';
import {
  convertAll,
  convertTemperature,
  convertValue,
  getUnitIds,
} from '../src/lib/conversion/engine.ts';

test('length conversions use exact factors', () => {
  assert.equal(convertValue(1, 'length', 'mile', 'm'), 1609.344);
  assert.ok(Math.abs(convertValue(1, 'length', 'foot', 'inch')! - 12) < 1e-12);
  assert.ok(Math.abs(convertValue(1000, 'length', 'm', 'km')! - 1) < 1e-12);
});

test('weight conversions are exact to the definition', () => {
  assert.ok(Math.abs(convertValue(1, 'weight', 'kg', 'lb')! - 2.2046226218487757) < 1e-12);
  assert.ok(Math.abs(convertValue(1, 'weight', 'US ton', 'kg')! - 907.18474) < 1e-9);
});

test('volume conversions keep US and UK units separate', () => {
  assert.ok(Math.abs(convertValue(1, 'volume', 'gallon (US)', 'L')! - 3.785411784) < 1e-12);
  assert.ok(Math.abs(convertValue(1, 'volume', 'gallon (UK)', 'L')! - 4.54609) < 1e-12);
});

test('temperature conversions handle all three scales', () => {
  assert.equal(convertTemperature(100, 'Celsius', 'Fahrenheit'), 212);
  assert.equal(convertTemperature(32, 'Fahrenheit', 'Celsius'), 0);
  assert.ok(Math.abs(convertTemperature(0, 'Celsius', 'Kelvin') - 273.15) < 1e-12);
  assert.ok(Math.abs(convertTemperature(273.15, 'Kelvin', 'Celsius') - 0) < 1e-12);
});

test('temperature convertAll covers every unit', () => {
  const results = convertAll(0, 'temperature');
  assert.equal(results.length, 3);
  assert.ok(results.some((entry) => entry.unit === 'Fahrenheit' && Math.abs(entry.value - 32) < 1e-12));
});

test('decimal and binary data units stay separate', () => {
  assert.ok(Math.abs(convertValue(1, 'data-size', 'KB', 'byte')! - 1000) < 1e-9);
  assert.ok(Math.abs(convertValue(1, 'data-size', 'KiB', 'byte')! - 1024) < 1e-9);
});

test('invalid category, unit or input returns null', () => {
  assert.equal(convertValue(1, 'unknown', 'm', 'cm'), null);
  assert.equal(convertValue(1, 'length', 'm', 'unknown'), null);
  assert.equal(convertValue(Number.NaN, 'length', 'm', 'cm'), null);
  assert.equal(convertValue(1, 'temperature', 'Celsius', 'Rankine'), null);
});

test('unit lists are finite and non-empty', () => {
  for (const id of ['length', 'weight', 'area', 'volume', 'speed', 'time', 'pressure', 'energy', 'data-size', 'temperature']) {
    assert.ok(getUnitIds(id).length > 0, id);
  }
});
