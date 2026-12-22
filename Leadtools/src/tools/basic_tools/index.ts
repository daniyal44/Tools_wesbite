import { registerTools } from '@/lib/tools/registry';
import { basic_toolsStarterDefinition } from './basic-tools-starter.definition';

export const basic_toolsTools = [
  basic_toolsStarterDefinition,
];

registerTools(basic_toolsTools);

export {
  basic_toolsStarterDefinition,
};
