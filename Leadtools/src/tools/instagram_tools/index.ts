import { registerTools } from '@/lib/tools/registry';
import { instagram_toolsStarterDefinition } from './instagram-tools-starter.definition';

export const instagram_toolsTools = [
  instagram_toolsStarterDefinition,
];

registerTools(instagram_toolsTools);

export {
  instagram_toolsStarterDefinition,
};
