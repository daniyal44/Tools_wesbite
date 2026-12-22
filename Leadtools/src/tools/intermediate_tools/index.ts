import { registerTools } from '@/lib/tools/registry';
import { intermediate_toolsStarterDefinition } from './intermediate-tools-starter.definition';

export const intermediate_toolsTools = [
  intermediate_toolsStarterDefinition,
];

registerTools(intermediate_toolsTools);

export {
  intermediate_toolsStarterDefinition,
};
