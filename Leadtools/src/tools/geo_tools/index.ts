// GEO (Generative Engine Optimization) Tools

import { registerTools } from '@/lib/tools/registry';
import { geoEntityPromptTesterDefinition } from './geo-entity-prompt-tester.definition';
import { geoCitationPromptTesterDefinition } from './geo-citation-prompt-tester.definition';
import { aiSearchReadinessChecklistDefinition } from './ai-search-readiness-checklist.definition';

registerTools([
  geoEntityPromptTesterDefinition,
  geoCitationPromptTesterDefinition,
  aiSearchReadinessChecklistDefinition,
]);
