import { registerTools } from '@/lib/tools/registry';
import { internet_toolsStarterDefinition } from './internet-tools-starter.definition';

export const internet_toolsTools = [
  internet_toolsStarterDefinition,
];

registerTools(internet_toolsTools);

export {
  internet_toolsStarterDefinition,
};
