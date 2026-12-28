import { registerTools } from '@/lib/tools/registry';
import { oneRepMaxCalculatorDefinition } from './one-rep-max-calculator.definition';
import { heartRateZonesCalculatorDefinition } from './heart-rate-zones-calculator.definition';
import { runningPaceCalculatorDefinition } from './running-pace-calculator.definition';
import { bodyFatNavyCalculatorDefinition } from './body-fat-navy-calculator.definition';
import { bmrCalculatorDefinition } from './bmr-calculator.definition';

export const physicalFitnessTools = [
  oneRepMaxCalculatorDefinition,
  heartRateZonesCalculatorDefinition,
  runningPaceCalculatorDefinition,
  bodyFatNavyCalculatorDefinition,
  bmrCalculatorDefinition,
];

registerTools(physicalFitnessTools);

export {
  oneRepMaxCalculatorDefinition,
  heartRateZonesCalculatorDefinition,
  runningPaceCalculatorDefinition,
  bodyFatNavyCalculatorDefinition,
  bmrCalculatorDefinition,
};
