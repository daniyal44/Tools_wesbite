import { registerTools } from '@/lib/tools/registry';
import { media_toolsStarterDefinition } from './media-tools-starter.definition';

export const media_toolsTools = [
  media_toolsStarterDefinition,
];

registerTools(media_toolsTools);

export {
  media_toolsStarterDefinition,
};
