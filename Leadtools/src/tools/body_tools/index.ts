import { registerTools } from '@/lib/tools/registry';
import { body_toolsStarterDefinition } from './body-tools-starter.definition';

export const body_toolsTools = [
  body_toolsStarterDefinition,
];

registerTools(body_toolsTools);

export {
  body_toolsStarterDefinition,
};
