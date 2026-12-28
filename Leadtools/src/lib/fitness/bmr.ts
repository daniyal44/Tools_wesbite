export type Sex = 'male' | 'female';

export type ActivityLevel =
  | 'sedentary'
  | 'light'
  | 'moderate'
  | 'active'
  | 'very_active';

export interface BmrInput {
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  activityLevel: ActivityLevel;
}

export interface BmrResult {
  bmr: number;
  tdee: number;
}

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export function calculateBmr(input: BmrInput): BmrResult | null {
  const { sex, age, heightCm, weightKg, activityLevel } = input;

  if (!Number.isFinite(age) || !Number.isFinite(heightCm) || !Number.isFinite(weightKg)) return null;
  if (age <= 0 || heightCm <= 0 || weightKg <= 0) return null;
  if (!(activityLevel in ACTIVITY_MULTIPLIERS)) return null;

  const base =
    10 * weightKg +
    6.25 * heightCm -
    5 * age +
    (sex === 'male' ? 5 : -161);

  const bmr = Math.max(0, Math.round(base));
  const tdee = Math.max(0, Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel]));

  return { bmr, tdee };
}
