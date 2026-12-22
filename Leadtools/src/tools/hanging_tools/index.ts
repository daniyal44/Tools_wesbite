import { registerTools } from '@/lib/tools/registry';
import { hanging_toolsStarterDefinition } from './hanging-tools-starter.definition';

export const hanging_toolsTools = [
  hanging_toolsStarterDefinition,
];

registerTools(hanging_toolsTools);

export {
  hanging_toolsStarterDefinition,
};
