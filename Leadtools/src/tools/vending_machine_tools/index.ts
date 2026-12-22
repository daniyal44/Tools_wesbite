import { registerTools } from '@/lib/tools/registry';
import { vending_machine_toolsStarterDefinition } from './vending-machine-tools-starter.definition';

export const vending_machine_toolsTools = [
  vending_machine_toolsStarterDefinition,
];

registerTools(vending_machine_toolsTools);

export {
  vending_machine_toolsStarterDefinition,
};
