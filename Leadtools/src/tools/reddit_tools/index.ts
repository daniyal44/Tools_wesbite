import { registerTools } from '@/lib/tools/registry';
import { reddit_toolsStarterDefinition } from './reddit-tools-starter.definition';

export const reddit_toolsTools = [
  reddit_toolsStarterDefinition,
];

registerTools(reddit_toolsTools);

export {
  reddit_toolsStarterDefinition,
};
