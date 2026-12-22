import { registerTools } from '@/lib/tools/registry';
import { ninja_toolsStarterDefinition } from './ninja-tools-starter.definition';

export const ninja_toolsTools = [
  ninja_toolsStarterDefinition,
];

registerTools(ninja_toolsTools);

export {
  ninja_toolsStarterDefinition,
};
