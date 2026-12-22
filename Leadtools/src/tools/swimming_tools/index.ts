import { registerTools } from '@/lib/tools/registry';
import { swimming_toolsStarterDefinition } from './swimming-tools-starter.definition';
import { swimmingPaceCalculatorDefinition } from './swimming-pace-calculator.definition';

export const swimming_toolsTools = [
  swimming_toolsStarterDefinition,
  swimmingPaceCalculatorDefinition,
];

registerTools(swimming_toolsTools);

export {
  swimming_toolsStarterDefinition,
  swimmingPaceCalculatorDefinition,
};