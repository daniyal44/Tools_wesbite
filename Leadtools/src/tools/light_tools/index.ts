import { registerTools } from '@/lib/tools/registry';
import { light_toolsStarterDefinition } from './light-tools-starter.definition';

export const light_toolsTools = [
  light_toolsStarterDefinition,
];

registerTools(light_toolsTools);

export {
  light_toolsStarterDefinition,
};
