import { registerTools } from '@/lib/tools/registry';
import { paint_toolsStarterDefinition } from './paint-tools-starter.definition';
import { wallPaintCalculatorDefinition } from './wall-paint-calculator.definition';

export const paint_toolsTools = [
  paint_toolsStarterDefinition,
  wallPaintCalculatorDefinition,
];

registerTools(paint_toolsTools);

export {
  paint_toolsStarterDefinition,
  wallPaintCalculatorDefinition,
};