import { registerTools } from '@/lib/tools/registry';
import { plumber_toolsStarterDefinition } from './plumber-tools-starter.definition';

export const plumber_toolsTools = [
  plumber_toolsStarterDefinition,
];

registerTools(plumber_toolsTools);

export {
  plumber_toolsStarterDefinition,
};
