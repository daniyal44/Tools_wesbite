import { registerTools } from '@/lib/tools/registry';
import { keys_toolsStarterDefinition } from './keys-tools-starter.definition';
import { encryptionKeyLengthCalculatorDefinition } from './encryption-key-length-calculator.definition';

export const keys_toolsTools = [
  keys_toolsStarterDefinition,
  encryptionKeyLengthCalculatorDefinition,
];

registerTools(keys_toolsTools);

export {
  keys_toolsStarterDefinition,
  encryptionKeyLengthCalculatorDefinition,
};