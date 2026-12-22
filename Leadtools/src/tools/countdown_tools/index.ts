import { registerTools } from '@/lib/tools/registry';
import { countdown_toolsStarterDefinition } from './countdown-tools-starter.definition';

export const countdown_toolsTools = [
  countdown_toolsStarterDefinition,
];

registerTools(countdown_toolsTools);

export {
  countdown_toolsStarterDefinition,
};
