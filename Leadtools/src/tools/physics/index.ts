import { registerTools } from '@/lib/tools/registry';
import { kineticEnergyCalculatorDefinition } from './kinetic-energy-calculator.definition';
import { forceCalculatorDefinition } from './force-calculator.definition';
import { densityCalculatorDefinition } from './density-calculator.definition';
import { wavelengthFrequencyCalculatorDefinition } from './wavelength-frequency-calculator.definition';

export const physicsTools = [
  kineticEnergyCalculatorDefinition,
  forceCalculatorDefinition,
  densityCalculatorDefinition,
  wavelengthFrequencyCalculatorDefinition,
];

registerTools(physicsTools);

export {
  kineticEnergyCalculatorDefinition,
  forceCalculatorDefinition,
  densityCalculatorDefinition,
  wavelengthFrequencyCalculatorDefinition,
};
