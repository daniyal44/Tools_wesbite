import { registerTools } from '@/lib/tools/registry';
import { mobile_accessory_toolsStarterDefinition } from './mobile-accessory-tools-starter.definition';

export const mobile_accessory_toolsTools = [
  mobile_accessory_toolsStarterDefinition,
];

registerTools(mobile_accessory_toolsTools);

export {
  mobile_accessory_toolsStarterDefinition,
};
