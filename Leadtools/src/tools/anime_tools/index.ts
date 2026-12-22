import { registerTools } from '@/lib/tools/registry';
import { anime_toolsStarterDefinition } from './anime-tools-starter.definition';

export const anime_toolsTools = [
  anime_toolsStarterDefinition,
];

registerTools(anime_toolsTools);

export {
  anime_toolsStarterDefinition,
};
