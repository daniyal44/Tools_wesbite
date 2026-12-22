import { registerTools } from '@/lib/tools/registry';
import { toss_toolsStarterDefinition } from './toss-tools-starter.definition';

export const toss_toolsTools = [
  toss_toolsStarterDefinition,
];

registerTools(toss_toolsTools);

export {
  toss_toolsStarterDefinition,
};
