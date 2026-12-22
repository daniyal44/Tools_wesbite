import { registerTools } from '@/lib/tools/registry';
import { match_making_toolsStarterDefinition } from './match-making-tools-starter.definition';

export const match_making_toolsTools = [
  match_making_toolsStarterDefinition,
];

registerTools(match_making_toolsTools);

export {
  match_making_toolsStarterDefinition,
};
