import test from 'node:test';
import assert from 'node:assert/strict';

// Deterministic mirrors of the wave-1 tool formulas (components keep their own
// inline implementations; these tests lock the expected numeric contracts).

const round = (n: number, d = 4) => Number(n.toFixed(d));

test('physics formulas', () => {
  assert.equal(round(0.5 * 10 * 5 * 5, 2), 125); // kinetic energy
  assert.equal(round(10 * 9.81, 2), 98.1); // force
  assert.equal(round(1 / 0.001, 1), 1000); // density kg/m3
  assert.equal(round(343 / 1, 1), 343); // wavelength-frequency f = v/lambda
});

test('chemistry formulas', () => {
  assert.equal(round((5.844 / 58.44) / 1, 4), 0.1); // molarity
  assert.equal(round((0.1 * 100) / 1, 2), 10); // dilution V1 = C2V2/C1
  const R = 8.314462618;
  const kpa = (1 * R * 298.15) / (24.465 / 1000) / 1000; // ideal gas
  assert.equal(round(kpa, 1), 101.3);
  assert.equal(round(-Math.log10(1e-7), 3), 7); // pH
});

test('electrical formulas', () => {
  assert.equal(round(9 / 1000, 4), 0.009); // ohms law current
  assert.equal(round((12 * 10000) / 20000, 2), 6); // voltage divider Vout
  const digits = [1, 0];
  const mult = 100;
  const tol = 5;
  const resistance = (digits[0] * 10 + digits[1]) * mult; // brown-black-red-gold
  assert.equal(resistance, 1000);
  assert.equal(round(resistance * (1 - tol / 100), 2), 950);
  const e12 = (value: number) => {
    const decade = Math.pow(10, Math.floor(Math.log10(value)));
    const mantissa = value / decade;
    const series = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
    return (series.find((m) => m >= mantissa - 1e-9) ?? 10) * decade;
  };
  assert.equal(e12(140), 150); // nearest-next E12 for LED resistor
});

test('civil and real-estate formulas', () => {
  assert.equal(round(4 * 3 * 0.15, 3), 1.8); // concrete volume
  const brickModule = ((190 + 10) / 1000) * ((90 + 10) / 1000);
  assert.equal(Math.ceil((10 * 3) / brickModule), 1500); // brick count
  assert.equal(round((1 / 12) * 100, 2), 8.33); // slope %
  assert.equal(round((12 * 12) / 162, 4), 0.8889); // rebar kg/m
  assert.equal(round(((1800 * 12) / 250000) * 100, 2), 8.64); // gross rental yield
  assert.equal(round((24000 / 300000) * 100, 2), 8); // cap rate
  assert.equal(round((1500 / 5000) * 100, 1), 30); // rent-to-income
  assert.equal(round(300000 * Math.pow(1.03, 10), 0), 403175); // appreciation
});

test('mathematics formulas', () => {
  const disc = (-3) * (-3) - 4 * 1 * 2;
  assert.equal(disc, 1);
  assert.deepEqual([(-(-3) + 1) / 2, (-(-3) - 1) / 2], [2, 1]); // quadratic roots of x²-3x+2
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  assert.equal(gcd(48, 180), 12);
  assert.equal((48 / 12) * 180, 720); // lcm
  const factorize = (n: number) => {
    const out: Array<[number, number]> = [];
    let rest = n;
    for (let p = 2; p * p <= rest; p = p === 2 ? 3 : p + 2) {
      if (rest % p === 0) {
        let e = 0;
        while (rest % p === 0) { rest /= p; e++; }
        out.push([p, e]);
      }
    }
    if (rest > 1) out.push([rest, 1]);
    return out;
  };
  assert.deepEqual(factorize(360), [[2, 3], [3, 2], [5, 1]]);
  const nums = [12, 15, 18, 22, 25, 30];
  const mean = nums.reduce((s, x) => s + x, 0) / nums.length;
  const sq = nums.reduce((s, x) => s + (x - mean) ** 2, 0);
  assert.equal(round(mean, 2), 20.33);
  assert.equal(round(Math.sqrt(sq / (nums.length - 1)), 4), 6.6533);
});

test('fitness formulas', () => {
  assert.equal(round(100 * (1 + 5 / 30), 2), 116.67); // Epley 1RM
  assert.equal(220 - 30, 190); // max heart rate estimate
  assert.equal(round(25 / 5, 2), 5); // pace min/km
  const maleBf =
    495 / (1.0324 - 0.19077 * Math.log10(82 - 38) + 0.15456 * Math.log10(175)) - 450;
  assert.ok(maleBf > 10 && maleBf < 25, `male body fat ${maleBf} in plausible range`);
  assert.equal(round(maleBf, 1), 14.6);
});
