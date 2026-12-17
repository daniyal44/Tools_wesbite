// Keyword Research Tools
import { registerTools } from '@/lib/tools/registry';
import { keywordIdeaGeneratorDefinition } from './keyword-idea-generator.definition';
import { keywordDensityCheckerDefinition } from './keyword-density-checker.definition';

registerTools([
  keywordIdeaGeneratorDefinition,
  keywordDensityCheckerDefinition,
]);
