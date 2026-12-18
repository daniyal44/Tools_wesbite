import { registerTools } from '@/lib/tools/registry';
import { concreteVolumeCalculatorDefinition } from './concrete-volume-calculator.definition';
import { brickCalculatorDefinition } from './brick-calculator.definition';
import { slopeCalculatorDefinition } from './slope-calculator.definition';
import { rebarWeightCalculatorDefinition } from './rebar-weight-calculator.definition';

export const civilEngineerTools = [
  concreteVolumeCalculatorDefinition,
  brickCalculatorDefinition,
  slopeCalculatorDefinition,
  rebarWeightCalculatorDefinition,
];

registerTools(civilEngineerTools);

export {
  concreteVolumeCalculatorDefinition,
  brickCalculatorDefinition,
  slopeCalculatorDefinition,
  rebarWeightCalculatorDefinition,
};
