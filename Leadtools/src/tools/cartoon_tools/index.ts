import { registerTools } from '@/lib/tools/registry';
import { cartoon_toolsStarterDefinition } from './cartoon-tools-starter.definition';

export const cartoon_toolsTools = [
  cartoon_toolsStarterDefinition,
];

registerTools(cartoon_toolsTools);

export {
  cartoon_toolsStarterDefinition,
};
