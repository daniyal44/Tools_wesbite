import { registerTools } from '@/lib/tools/registry';
import { skincare_toolsStarterDefinition } from './skincare-tools-starter.definition';

export const skincare_toolsTools = [
  skincare_toolsStarterDefinition,
];

registerTools(skincare_toolsTools);

export {
  skincare_toolsStarterDefinition,
};
