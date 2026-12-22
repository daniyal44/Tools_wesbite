import { registerTools } from '@/lib/tools/registry';
import { beach_toolsStarterDefinition } from './beach-tools-starter.definition';

export const beach_toolsTools = [
  beach_toolsStarterDefinition,
];

registerTools(beach_toolsTools);

export {
  beach_toolsStarterDefinition,
};
