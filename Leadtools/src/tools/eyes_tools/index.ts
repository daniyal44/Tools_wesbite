import { registerTools } from '@/lib/tools/registry';
import { eyes_toolsStarterDefinition } from './eyes-tools-starter.definition';

export const eyes_toolsTools = [
  eyes_toolsStarterDefinition,
];

registerTools(eyes_toolsTools);

export {
  eyes_toolsStarterDefinition,
};
