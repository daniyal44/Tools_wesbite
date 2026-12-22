import { registerTools } from '@/lib/tools/registry';
import { tower_toolsStarterDefinition } from './tower-tools-starter.definition';

export const tower_toolsTools = [
  tower_toolsStarterDefinition,
];

registerTools(tower_toolsTools);

export {
  tower_toolsStarterDefinition,
};
