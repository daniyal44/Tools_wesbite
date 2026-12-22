import { registerTools } from '@/lib/tools/registry';
import { beauty_parlor_toolsStarterDefinition } from './beauty-parlor-tools-starter.definition';

export const beauty_parlor_toolsTools = [
  beauty_parlor_toolsStarterDefinition,
];

registerTools(beauty_parlor_toolsTools);

export {
  beauty_parlor_toolsStarterDefinition,
};
