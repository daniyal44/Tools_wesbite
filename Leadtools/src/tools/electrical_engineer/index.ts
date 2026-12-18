import { registerTools } from '@/lib/tools/registry';
import { ohmsLawCalculatorDefinition } from './ohms-law-calculator.definition';
import { voltageDividerCalculatorDefinition } from './voltage-divider-calculator.definition';
import { resistorColorCodeCalculatorDefinition } from './resistor-color-code-calculator.definition';
import { ledResistorCalculatorDefinition } from './led-resistor-calculator.definition';

export const electricalEngineerTools = [
  ohmsLawCalculatorDefinition,
  voltageDividerCalculatorDefinition,
  resistorColorCodeCalculatorDefinition,
  ledResistorCalculatorDefinition,
];

registerTools(electricalEngineerTools);

export {
  ohmsLawCalculatorDefinition,
  voltageDividerCalculatorDefinition,
  resistorColorCodeCalculatorDefinition,
  ledResistorCalculatorDefinition,
};
