import { registerTools } from '@/lib/tools/registry';
import { rentalYieldCalculatorDefinition } from './rental-yield-calculator.definition';
import { capRateCalculatorDefinition } from './cap-rate-calculator.definition';
import { rentToIncomeRatioCalculatorDefinition } from './rent-to-income-ratio-calculator.definition';
import { propertyAppreciationCalculatorDefinition } from './property-appreciation-calculator.definition';

export const realEstateTools = [
  rentalYieldCalculatorDefinition,
  capRateCalculatorDefinition,
  rentToIncomeRatioCalculatorDefinition,
  propertyAppreciationCalculatorDefinition,
];

registerTools(realEstateTools);

export {
  rentalYieldCalculatorDefinition,
  capRateCalculatorDefinition,
  rentToIncomeRatioCalculatorDefinition,
  propertyAppreciationCalculatorDefinition,
};
