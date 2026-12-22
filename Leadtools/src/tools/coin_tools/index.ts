import { registerTools } from '@/lib/tools/registry';
import { coin_toolsStarterDefinition } from './coin-tools-starter.definition';

export const coin_toolsTools = [
  coin_toolsStarterDefinition,
];

registerTools(coin_toolsTools);

export {
  coin_toolsStarterDefinition,
};
