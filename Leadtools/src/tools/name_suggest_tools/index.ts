import { registerTools } from '@/lib/tools/registry';
import { name_suggest_toolsStarterDefinition } from './name-suggest-tools-starter.definition';

export const name_suggest_toolsTools = [
  name_suggest_toolsStarterDefinition,
];

registerTools(name_suggest_toolsTools);

export {
  name_suggest_toolsStarterDefinition,
};
