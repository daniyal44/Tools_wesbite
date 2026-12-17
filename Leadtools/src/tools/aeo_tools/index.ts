// AEO (Answer Engine Optimization) Tools

import { registerTools } from '@/lib/tools/registry';
import { aeoAnswerReadinessDefinition } from './aeo-answer-readiness.definition';
import { aeoFaqBuilderDefinition } from './aeo-faq-builder.definition';
import { directAnswerSnapshotDefinition } from './direct-answer-snapshot.definition';

registerTools([
  aeoAnswerReadinessDefinition,
  aeoFaqBuilderDefinition,
  directAnswerSnapshotDefinition,
]);
