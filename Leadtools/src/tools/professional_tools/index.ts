import { registerTools } from '@/lib/tools/registry';
import { professional_toolsStarterDefinition } from './professional-tools-starter.definition';

export const professional_toolsTools = [
  professional_toolsStarterDefinition,
];

registerTools(professional_toolsTools);

export {
  professional_toolsStarterDefinition,
};
