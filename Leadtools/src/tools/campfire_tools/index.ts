import { registerTools } from '@/lib/tools/registry';
import { campfire_toolsStarterDefinition } from './campfire-tools-starter.definition';

export const campfire_toolsTools = [
  campfire_toolsStarterDefinition,
];

registerTools(campfire_toolsTools);

export {
  campfire_toolsStarterDefinition,
};
