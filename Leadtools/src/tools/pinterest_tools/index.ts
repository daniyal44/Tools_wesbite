import { registerTools } from '@/lib/tools/registry';
import { pinterest_toolsStarterDefinition } from './pinterest-tools-starter.definition';

export const pinterest_toolsTools = [
  pinterest_toolsStarterDefinition,
];

registerTools(pinterest_toolsTools);

export {
  pinterest_toolsStarterDefinition,
};
