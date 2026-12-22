import { registerTools } from '@/lib/tools/registry';
import { fire_toolsStarterDefinition } from './fire-tools-starter.definition';

export const fire_toolsTools = [
  fire_toolsStarterDefinition,
];

registerTools(fire_toolsTools);

export {
  fire_toolsStarterDefinition,
};
