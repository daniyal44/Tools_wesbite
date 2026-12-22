import { registerTools } from '@/lib/tools/registry';
import { extension_toolsStarterDefinition } from './extension-tools-starter.definition';

export const extension_toolsTools = [
  extension_toolsStarterDefinition,
];

registerTools(extension_toolsTools);

export {
  extension_toolsStarterDefinition,
};
