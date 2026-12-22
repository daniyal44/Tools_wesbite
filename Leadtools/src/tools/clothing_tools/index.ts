import { registerTools } from '@/lib/tools/registry';
import { clothing_toolsStarterDefinition } from './clothing-tools-starter.definition';

export const clothing_toolsTools = [
  clothing_toolsStarterDefinition,
];

registerTools(clothing_toolsTools);

export {
  clothing_toolsStarterDefinition,
};
