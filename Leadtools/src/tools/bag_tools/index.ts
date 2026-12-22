import { registerTools } from '@/lib/tools/registry';
import { bag_toolsStarterDefinition } from './bag-tools-starter.definition';

export const bag_toolsTools = [
  bag_toolsStarterDefinition,
];

registerTools(bag_toolsTools);

export {
  bag_toolsStarterDefinition,
};
