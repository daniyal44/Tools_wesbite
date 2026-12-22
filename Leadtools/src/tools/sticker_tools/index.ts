import { registerTools } from '@/lib/tools/registry';
import { sticker_toolsStarterDefinition } from './sticker-tools-starter.definition';

export const sticker_toolsTools = [
  sticker_toolsStarterDefinition,
];

registerTools(sticker_toolsTools);

export {
  sticker_toolsStarterDefinition,
};
