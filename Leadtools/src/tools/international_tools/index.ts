import { registerTools } from '@/lib/tools/registry';
import { international_toolsStarterDefinition } from './international-tools-starter.definition';

export const international_toolsTools = [
  international_toolsStarterDefinition,
];

registerTools(international_toolsTools);

export {
  international_toolsStarterDefinition,
};
