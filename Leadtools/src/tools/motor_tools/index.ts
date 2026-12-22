import { registerTools } from '@/lib/tools/registry';
import { motor_toolsStarterDefinition } from './motor-tools-starter.definition';

export const motor_toolsTools = [
  motor_toolsStarterDefinition,
];

registerTools(motor_toolsTools);

export {
  motor_toolsStarterDefinition,
};
