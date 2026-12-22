import { registerTools } from '@/lib/tools/registry';
import { cricket_toolsStarterDefinition } from './cricket-tools-starter.definition';
import { cricketRunRateCalculatorDefinition } from './cricket-run-rate-calculator.definition';

export const cricket_toolsTools = [
  cricket_toolsStarterDefinition,
  cricketRunRateCalculatorDefinition,
];

registerTools(cricket_toolsTools);

export {
  cricket_toolsStarterDefinition,
  cricketRunRateCalculatorDefinition,
};