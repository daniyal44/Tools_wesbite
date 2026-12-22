import { registerTools } from '@/lib/tools/registry';
import { glasses_toolsStarterDefinition } from './glasses-tools-starter.definition';

export const glasses_toolsTools = [
  glasses_toolsStarterDefinition,
];

registerTools(glasses_toolsTools);

export {
  glasses_toolsStarterDefinition,
};
