import { registerTools } from '@/lib/tools/registry';
import { master_toolsStarterDefinition } from './master-tools-starter.definition';

export const master_toolsTools = [
  master_toolsStarterDefinition,
];

registerTools(master_toolsTools);

export {
  master_toolsStarterDefinition,
};
