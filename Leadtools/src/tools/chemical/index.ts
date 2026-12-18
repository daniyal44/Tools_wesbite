import { registerTools } from '@/lib/tools/registry';
import { molarityCalculatorDefinition } from './molarity-calculator.definition';
import { dilutionCalculatorDefinition } from './dilution-calculator.definition';
import { idealGasLawCalculatorDefinition } from './ideal-gas-law-calculator.definition';
import { phCalculatorDefinition } from './ph-calculator.definition';

export const chemicalTools = [
  molarityCalculatorDefinition,
  dilutionCalculatorDefinition,
  idealGasLawCalculatorDefinition,
  phCalculatorDefinition,
];

registerTools(chemicalTools);

export {
  molarityCalculatorDefinition,
  dilutionCalculatorDefinition,
  idealGasLawCalculatorDefinition,
  phCalculatorDefinition,
};
