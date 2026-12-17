// Website Auditing Tools

import { registerTools } from '@/lib/tools/registry';
import { brokenLinkCheckerDefinition } from './broken-link-checker.definition';
import { redirectCheckerDefinition } from './redirect-checker.definition';
import { indexabilityCheckerDefinition } from './indexability-checker.definition';

registerTools([
  brokenLinkCheckerDefinition,
  redirectCheckerDefinition,
  indexabilityCheckerDefinition,
]);
