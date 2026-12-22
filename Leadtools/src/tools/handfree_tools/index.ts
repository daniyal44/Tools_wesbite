import { registerTools } from '@/lib/tools/registry';
import { handfree_toolsStarterDefinition } from './handfree-tools-starter.definition';

export const handfree_toolsTools = [
  handfree_toolsStarterDefinition,
];

registerTools(handfree_toolsTools);

export {
  handfree_toolsStarterDefinition,
};
