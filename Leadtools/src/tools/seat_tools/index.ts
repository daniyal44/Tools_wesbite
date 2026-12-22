import { registerTools } from '@/lib/tools/registry';
import { seat_toolsStarterDefinition } from './seat-tools-starter.definition';

export const seat_toolsTools = [
  seat_toolsStarterDefinition,
];

registerTools(seat_toolsTools);

export {
  seat_toolsStarterDefinition,
};
