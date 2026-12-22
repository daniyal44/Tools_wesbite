import { registerTools } from '@/lib/tools/registry';
import { payment_toolsStarterDefinition } from './payment-tools-starter.definition';
import { paymentProcessingFeeCalculatorDefinition } from './payment-processing-fee-calculator.definition';

export const payment_toolsTools = [
  payment_toolsStarterDefinition,
  paymentProcessingFeeCalculatorDefinition,
];

registerTools(payment_toolsTools);

export {
  payment_toolsStarterDefinition,
  paymentProcessingFeeCalculatorDefinition,
};