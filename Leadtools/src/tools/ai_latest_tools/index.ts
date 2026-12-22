import { registerTools } from '@/lib/tools/registry';
import { ai_latest_toolsStarterDefinition } from './ai-latest-tools-starter.definition';

export const ai_latest_toolsTools = [
  ai_latest_toolsStarterDefinition,
];

registerTools(ai_latest_toolsTools);

export {
  ai_latest_toolsStarterDefinition,
};
