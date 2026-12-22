import { registerTools } from '@/lib/tools/registry';
import { wallet_toolsStarterDefinition } from './wallet-tools-starter.definition';

export const wallet_toolsTools = [
  wallet_toolsStarterDefinition,
];

registerTools(wallet_toolsTools);

export {
  wallet_toolsStarterDefinition,
};
