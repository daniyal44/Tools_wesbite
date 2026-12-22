import { registerTools } from '@/lib/tools/registry';
import { smoking_toolsStarterDefinition } from './smoking-tools-starter.definition';

export const smoking_toolsTools = [
  smoking_toolsStarterDefinition,
];

registerTools(smoking_toolsTools);

export {
  smoking_toolsStarterDefinition,
};
