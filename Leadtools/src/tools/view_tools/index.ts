import { registerTools } from '@/lib/tools/registry';
import { view_toolsStarterDefinition } from './view-tools-starter.definition';

export const view_toolsTools = [
  view_toolsStarterDefinition,
];

registerTools(view_toolsTools);

export {
  view_toolsStarterDefinition,
};
