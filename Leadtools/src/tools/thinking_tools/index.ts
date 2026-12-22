import { registerTools } from '@/lib/tools/registry';
import { thinking_toolsStarterDefinition } from './thinking-tools-starter.definition';

export const thinking_toolsTools = [
  thinking_toolsStarterDefinition,
];

registerTools(thinking_toolsTools);

export {
  thinking_toolsStarterDefinition,
};
