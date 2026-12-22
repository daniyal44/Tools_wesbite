import { registerTools } from '@/lib/tools/registry';
import { facebook_toolsStarterDefinition } from './facebook-tools-starter.definition';

export const facebook_toolsTools = [
  facebook_toolsStarterDefinition,
];

registerTools(facebook_toolsTools);

export {
  facebook_toolsStarterDefinition,
};
