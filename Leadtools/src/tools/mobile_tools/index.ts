import { registerTools } from '@/lib/tools/registry';
import { mobile_toolsStarterDefinition } from './mobile-tools-starter.definition';

export const mobile_toolsTools = [
  mobile_toolsStarterDefinition,
];

registerTools(mobile_toolsTools);

export {
  mobile_toolsStarterDefinition,
};
