import { registerTools } from '@/lib/tools/registry';
import { advanced_toolsStarterDefinition } from './advanced-tools-starter.definition';

export const advanced_toolsTools = [
  advanced_toolsStarterDefinition,
];

registerTools(advanced_toolsTools);

export {
  advanced_toolsStarterDefinition,
};
