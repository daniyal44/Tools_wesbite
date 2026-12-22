import { registerTools } from '@/lib/tools/registry';
import { finding_anything_toolsStarterDefinition } from './finding-anything-tools-starter.definition';

export const finding_anything_toolsTools = [
  finding_anything_toolsStarterDefinition,
];

registerTools(finding_anything_toolsTools);

export {
  finding_anything_toolsStarterDefinition,
};
