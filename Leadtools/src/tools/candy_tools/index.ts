import { registerTools } from '@/lib/tools/registry';
import { candy_toolsStarterDefinition } from './candy-tools-starter.definition';

export const candy_toolsTools = [
  candy_toolsStarterDefinition,
];

registerTools(candy_toolsTools);

export {
  candy_toolsStarterDefinition,
};
