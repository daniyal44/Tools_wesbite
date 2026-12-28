export interface ConversionCategory {
  id: string;
  name: string;
  /** Factor to the category's base unit. Temperature is handled separately. */
  units: Record<string, number>;
  temperature?: boolean;
}

const TEMPERATURE_UNITS = ['Celsius', 'Fahrenheit', 'Kelvin'] as const;
export type TemperatureUnit = (typeof TEMPERATURE_UNITS)[number];

export const CONVERSION_CATEGORIES: ConversionCategory[] = [
  {
    id: 'temperature',
    name: 'Temperature',
    temperature: true,
    units: { Celsius: 1, Fahrenheit: 1, Kelvin: 1 },
  },
  {
    id: 'length',
    name: 'Length',
    units: {
      mm: 0.001,
      cm: 0.01,
      m: 1,
      km: 1000,
      inch: 0.0254,
      foot: 0.3048,
      yard: 0.9144,
      mile: 1609.344,
      'nautical mile': 1852,
    },
  },
  {
    id: 'weight',
    name: 'Weight',
    units: {
      mg: 0.000001,
      g: 0.001,
      kg: 1,
      'metric ton': 1000,
      oz: 0.028349523125,
      lb: 0.45359237,
      stone: 6.35029318,
      'US ton': 907.18474,
    },
  },
  {
    id: 'area',
    name: 'Area',
    units: {
      'mm²': 0.000001,
      'cm²': 0.0001,
      'm²': 1,
      'km²': 1000000,
      'inch²': 0.00064516,
      'foot²': 0.09290304,
      'yard²': 0.83612736,
      acre: 4046.8564224,
      hectare: 10000,
      'mile²': 2589988.110336,
    },
  },
  {
    id: 'volume',
    name: 'Volume',
    units: {
      mL: 0.001,
      L: 1,
      'm³': 1000,
      tsp: 0.00492892159375,
      tbsp: 0.01478676478125,
      'fl oz (US)': 0.0295735295625,
      'cup (US)': 0.2365882365,
      'pint (US)': 0.473176473,
      'quart (US)': 0.946352946,
      'gallon (US)': 3.785411784,
      'fl oz (UK)': 0.0284130625,
      'pint (UK)': 0.56826125,
      'gallon (UK)': 4.54609,
    },
  },
  {
    id: 'speed',
    name: 'Speed',
    units: {
      'm/s': 1,
      'km/h': 0.2777777777777778,
      mph: 0.44704,
      knots: 0.5144444444444445,
      'ft/s': 0.3048,
    },
  },
  {
    id: 'time',
    name: 'Time',
    units: {
      ms: 0.001,
      seconds: 1,
      minutes: 60,
      hours: 3600,
      days: 86400,
      weeks: 604800,
      months: 2629948.8,
      years: 31557600,
    },
  },
  {
    id: 'pressure',
    name: 'Pressure',
    units: {
      Pa: 1,
      kPa: 1000,
      bar: 100000,
      psi: 6894.757293168,
      atm: 101325,
      mmHg: 133.322387415,
      inHg: 3386.3881578947,
    },
  },
  {
    id: 'energy',
    name: 'Energy',
    units: {
      J: 1,
      kJ: 1000,
      cal: 4.184,
      kcal: 4184,
      Wh: 3600,
      kWh: 3600000,
      BTU: 1055.05585262,
      eV: 1.602176634e-19,
    },
  },
  {
    id: 'data-size',
    name: 'Data Size',
    units: {
      bit: 0.125,
      byte: 1,
      KB: 1e3,
      MB: 1e6,
      GB: 1e9,
      TB: 1e12,
      PB: 1e15,
      KiB: 1024,
      MiB: 1048576,
      GiB: 1073741824,
      TiB: 1099511627776,
    },
  },
];

const CATEGORY_MAP = new Map(CONVERSION_CATEGORIES.map((category) => [category.id, category]));

export function getCategory(id: string): ConversionCategory | undefined {
  return CATEGORY_MAP.get(id);
}

export function getUnitIds(categoryId: string): string[] {
  const category = getCategory(categoryId);
  if (!category) return [];
  if (category.temperature) return [...TEMPERATURE_UNITS];
  return Object.keys(category.units);
}

export function convertTemperature(
  value: number,
  from: TemperatureUnit,
  to: TemperatureUnit
): number {
  if (from === to) return value;
  const celsius = from === 'Fahrenheit' ? (value - 32) * 5 / 9 : from === 'Kelvin' ? value - 273.15 : value;
  if (to === 'Fahrenheit') return celsius * 9 / 5 + 32;
  if (to === 'Kelvin') return celsius + 273.15;
  return celsius;
}

export function convertValue(
  value: number,
  categoryId: string,
  fromUnit: string,
  toUnit: string
): number | null {
  const category = getCategory(categoryId);
  if (!category || !Number.isFinite(value)) return null;
  if (category.temperature) {
    if (
      !TEMPERATURE_UNITS.includes(fromUnit as TemperatureUnit) ||
      !TEMPERATURE_UNITS.includes(toUnit as TemperatureUnit)
    ) {
      return null;
    }
    return convertTemperature(value, fromUnit as TemperatureUnit, toUnit as TemperatureUnit);
  }
  const units = category.units;
  if (!(fromUnit in units) || !(toUnit in units)) return null;
  return (value * units[fromUnit]) / units[toUnit];
}

export interface ConvertedUnit {
  unit: string;
  value: number;
}

/** Converts a value into every unit of the category, using the first unit as the source. */
export function convertAll(value: number, categoryId: string): ConvertedUnit[] {
  const category = getCategory(categoryId);
  if (!category || !Number.isFinite(value)) return [];
  const units = getUnitIds(categoryId);
  const source = units[0];
  return units.map((unit) => ({
    unit,
    value: convertValue(value, categoryId, source, unit) ?? 0,
  }));
}
