import { registerTools } from '@/lib/tools/registry';
import { football_toolsStarterDefinition } from './football-tools-starter.definition';
import { footballGoalDifferenceCalculatorDefinition } from './football-goal-difference-calculator.definition';

export const football_toolsTools = [
  football_toolsStarterDefinition,
  footballGoalDifferenceCalculatorDefinition,
];

registerTools(football_toolsTools);

export {
  football_toolsStarterDefinition,
  footballGoalDifferenceCalculatorDefinition,
};