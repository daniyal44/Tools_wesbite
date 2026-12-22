import { registerTools } from '@/lib/tools/registry';
import { beginner_toolsStarterDefinition } from './beginner-tools-starter.definition';

export const beginner_toolsTools = [
  beginner_toolsStarterDefinition,
];

registerTools(beginner_toolsTools);

export {
  beginner_toolsStarterDefinition,
};
