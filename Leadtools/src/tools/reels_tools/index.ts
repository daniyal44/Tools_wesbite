import { registerTools } from '@/lib/tools/registry';
import { reels_toolsStarterDefinition } from './reels-tools-starter.definition';

export const reels_toolsTools = [
  reels_toolsStarterDefinition,
];

registerTools(reels_toolsTools);

export {
  reels_toolsStarterDefinition,
};
