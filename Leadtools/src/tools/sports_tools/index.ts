import { registerTools } from '@/lib/tools/registry';
import { sports_toolsStarterDefinition } from './sports-tools-starter.definition';

export const sports_toolsTools = [
  sports_toolsStarterDefinition,
];

registerTools(sports_toolsTools);

export {
  sports_toolsStarterDefinition,
};
