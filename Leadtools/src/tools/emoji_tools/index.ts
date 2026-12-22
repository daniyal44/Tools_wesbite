import { registerTools } from '@/lib/tools/registry';
import { emoji_toolsStarterDefinition } from './emoji-tools-starter.definition';

export const emoji_toolsTools = [
  emoji_toolsStarterDefinition,
];

registerTools(emoji_toolsTools);

export {
  emoji_toolsStarterDefinition,
};
