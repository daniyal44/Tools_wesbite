import { registerTools } from '@/lib/tools/registry';
import { mouse_toolsStarterDefinition } from './mouse-tools-starter.definition';
import { mouseDpiCalculatorDefinition } from './mouse-dpi-calculator.definition';

export const mouse_toolsTools = [
  mouse_toolsStarterDefinition,
  mouseDpiCalculatorDefinition,
];

registerTools(mouse_toolsTools);

export {
  mouse_toolsStarterDefinition,
  mouseDpiCalculatorDefinition,
};