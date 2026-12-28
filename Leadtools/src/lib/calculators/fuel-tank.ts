export type TankShape = 'rectangular' | 'cylinder-vertical' | 'cylinder-horizontal';
export type LengthUnit = 'cm' | 'm' | 'in' | 'ft';

export interface FuelTankInput {
  shape: TankShape;
  length: number;
  width: number;
  height: number;
  diameter: number;
  unit: LengthUnit;
  fillPercent?: number;
  pricePerLitre?: number;
}

export interface FuelTankResult {
  volumeLitres: number;
  volumeCubicMetres: number;
  volumeMillilitres: number;
  gallonsUs: number;
  gallonsUk: number;
  cost?: number;
  formula: string;
  note?: string;
}

const UNIT_TO_METRES: Record<LengthUnit, number> = {
  cm: 0.01,
  m: 1,
  in: 0.0254,
  ft: 0.3048,
};

const LITRES_PER_CUBIC_METRE = 1000;
const GALLONS_US_PER_LITRE = 1 / 3.785411784;
const GALLONS_UK_PER_LITRE = 1 / 4.54609;

export function calculateFuelTank(input: FuelTankInput): FuelTankResult | null {
  const unitFactor = UNIT_TO_METRES[input.unit];
  if (!Number.isFinite(unitFactor)) return null;

  const toMetres = (value: number) => value * unitFactor;
  const length = toMetres(input.length);
  const width = toMetres(input.width);
  const height = toMetres(input.height);
  const diameter = toMetres(input.diameter);

  let cubicMetres = 0;
  let formula = '';
  let note: string | undefined;

  switch (input.shape) {
    case 'rectangular': {
      if (![length, width, height].every((value) => Number.isFinite(value) && value > 0)) return null;
      cubicMetres = length * width * height;
      formula = 'Volume = length × width × height';
      break;
    }
    case 'cylinder-vertical': {
      if (![diameter, height].every((value) => Number.isFinite(value) && value > 0)) return null;
      const radius = diameter / 2;
      cubicMetres = Math.PI * radius * radius * height;
      formula = 'Volume = π × radius² × height';
      break;
    }
    case 'cylinder-horizontal': {
      if (![diameter, length].every((value) => Number.isFinite(value) && value > 0)) return null;
      const radius = diameter / 2;
      cubicMetres = Math.PI * radius * radius * length;
      formula = 'Full volume = π × radius² × length';
      note = 'This is the full tank volume. Partial horizontal-tank fill needs a segment-area calculation and is not included here.';
      break;
    }
  }

  const fill = input.fillPercent ?? 100;
  if (!Number.isFinite(fill) || fill < 0 || fill > 100) return null;

  const effectiveCubicMetres = cubicMetres * (fill / 100);
  const litres = effectiveCubicMetres * LITRES_PER_CUBIC_METRE;

  const result: FuelTankResult = {
    volumeLitres: litres,
    volumeCubicMetres: effectiveCubicMetres,
    volumeMillilitres: litres * 1000,
    gallonsUs: litres * GALLONS_US_PER_LITRE,
    gallonsUk: litres * GALLONS_UK_PER_LITRE,
    formula,
    note,
  };

  if (
    typeof input.pricePerLitre === 'number' &&
    Number.isFinite(input.pricePerLitre) &&
    input.pricePerLitre >= 0
  ) {
    return { ...result, cost: litres * input.pricePerLitre };
  }

  return result;
}
