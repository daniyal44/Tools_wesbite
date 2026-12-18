import { registerTools } from '@/lib/tools/registry';
import { quadraticEquationSolverDefinition } from './quadratic-equation-solver.definition';
import { gcdLcmCalculatorDefinition } from './gcd-lcm-calculator.definition';
import { primeFactorizationCalculatorDefinition } from './prime-factorization-calculator.definition';
import { standardDeviationCalculatorDefinition } from './standard-deviation-calculator.definition';

export const mathematicsTools = [
  quadraticEquationSolverDefinition,
  gcdLcmCalculatorDefinition,
  primeFactorizationCalculatorDefinition,
  standardDeviationCalculatorDefinition,
];

registerTools(mathematicsTools);

export {
  quadraticEquationSolverDefinition,
  gcdLcmCalculatorDefinition,
  primeFactorizationCalculatorDefinition,
  standardDeviationCalculatorDefinition,
};
