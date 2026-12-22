import { registerTools } from '@/lib/tools/registry';
import { system_toolsStarterDefinition } from './system-tools-starter.definition';

export const system_toolsTools = [
  system_toolsStarterDefinition,
];

registerTools(system_toolsTools);

export {
  system_toolsStarterDefinition,
};
