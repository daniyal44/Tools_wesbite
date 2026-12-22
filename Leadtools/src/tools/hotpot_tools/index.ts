import { registerTools } from '@/lib/tools/registry';
import { hotpot_toolsStarterDefinition } from './hotpot-tools-starter.definition';

export const hotpot_toolsTools = [
  hotpot_toolsStarterDefinition,
];

registerTools(hotpot_toolsTools);

export {
  hotpot_toolsStarterDefinition,
};
