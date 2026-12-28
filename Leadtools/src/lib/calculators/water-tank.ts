export type TankShape = 'rectangular' | 'cylindrical';

export interface RectangularTankInput {
  shape: 'rectangular';
  lengthM: number;
  widthM: number;
  heightM: number;
}

export interface CylindricalTankInput {
  shape: 'cylindrical';
  radiusM: number;
  heightM: number;
}

export type WaterTankInput = RectangularTankInput | CylindricalTankInput;

export interface WaterTankResult {
  volumeM3: number;
  liters: number;
  usGallons: number;
  imperialGallons: number;
}

const LITERS_PER_M3 = 1000;
const US_GALLONS_PER_LITER = 1 / 3.785411784;
const IMPERIAL_GALLONS_PER_LITER = 1 / 4.54609;

export function calculateWaterTank(input: WaterTankInput): WaterTankResult | null {
  let volumeM3 = 0;

  if (input.shape === 'rectangular') {
    const { lengthM, widthM, heightM } = input;
    if (![lengthM, widthM, heightM].every(Number.isFinite)) return null;
    if (lengthM <= 0 || widthM <= 0 || heightM <= 0) return null;
    volumeM3 = lengthM * widthM * heightM;
  } else if (input.shape === 'cylindrical') {
    const { radiusM, heightM } = input;
    if (![radiusM, heightM].every(Number.isFinite)) return null;
    if (radiusM <= 0 || heightM <= 0) return null;
    volumeM3 = Math.PI * radiusM * radiusM * heightM;
  } else {
    return null;
  }

  const liters = volumeM3 * LITERS_PER_M3;

  return {
    volumeM3: Math.round(volumeM3 * 1000) / 1000,
    liters: Math.round(liters),
    usGallons: Math.round(liters * US_GALLONS_PER_LITER),
    imperialGallons: Math.round(liters * IMPERIAL_GALLONS_PER_LITER),
  };
}
