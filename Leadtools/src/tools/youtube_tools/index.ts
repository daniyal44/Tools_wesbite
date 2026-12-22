import { registerTools } from '@/lib/tools/registry';
import { youtube_toolsStarterDefinition } from './youtube-tools-starter.definition';

export const youtube_toolsTools = [
  youtube_toolsStarterDefinition,
];

registerTools(youtube_toolsTools);

export {
  youtube_toolsStarterDefinition,
};
