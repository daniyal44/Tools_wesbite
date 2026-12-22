import { registerTools } from '@/lib/tools/registry';
import { map_toolsStarterDefinition } from './map-tools-starter.definition';

export const map_toolsTools = [
  map_toolsStarterDefinition,
];

registerTools(map_toolsTools);

export {
  map_toolsStarterDefinition,
};
