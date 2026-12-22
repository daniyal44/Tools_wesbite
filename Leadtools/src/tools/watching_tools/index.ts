import { registerTools } from '@/lib/tools/registry';
import { watching_toolsStarterDefinition } from './watching-tools-starter.definition';

export const watching_toolsTools = [
  watching_toolsStarterDefinition,
];

registerTools(watching_toolsTools);

export {
  watching_toolsStarterDefinition,
};
