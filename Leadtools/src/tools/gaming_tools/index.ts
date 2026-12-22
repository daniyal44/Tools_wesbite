import { registerTools } from '@/lib/tools/registry';
import { gaming_toolsStarterDefinition } from './gaming-tools-starter.definition';

export const gaming_toolsTools = [
  gaming_toolsStarterDefinition,
];

registerTools(gaming_toolsTools);

export {
  gaming_toolsStarterDefinition,
};
