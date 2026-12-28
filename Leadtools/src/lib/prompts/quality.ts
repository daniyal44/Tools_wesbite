export type PromptIssueSeverity = 'info' | 'warning' | 'critical';

export interface PromptIssue {
  code: string;
  severity: PromptIssueSeverity;
  message: string;
  suggestion: string;
}

export interface PromptQualityResult {
  score: number;
  wordCount: number;
  characterCount: number;
  issues: PromptIssue[];
  strengths: string[];
}

const ACTION_VERBS = [
  'write', 'create', 'generate', 'summarize', 'analyse', 'analyze', 'convert',
  'list', 'compare', 'design', 'build', 'explain', 'plan', 'draft', 'review',
];

const CONTEXT_CUES = ['you are', 'your role', 'act as', 'as a', 'our ', 'we ', 'the user'];

const CONSTRAINT_CUES = [
  'must', 'must not', 'do not', 'don\'t', 'avoid', 'only', 'exactly',
  'within', 'at most', 'at least', 'no more than',
];

const FORMAT_CUES = [
  'table', 'list', 'bullet', 'json', 'markdown', 'email', 'code', 'csv',
  'step-by-step', 'headings',
];

const EXAMPLE_CUES = ['e.g.', 'for example', 'such as', 'including'];

const AUDIENCE_CUES = ['for a', 'for an', 'audience', 'client', 'customer', 'student'];

export function assessPromptQuality(prompt: string): PromptQualityResult {
  const trimmed = prompt.trim();
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
  const characterCount = trimmed.length;
  const issues: PromptIssue[] = [];
  const strengths: string[] = [];

  if (!trimmed) {
    return {
      score: 0,
      wordCount: 0,
      characterCount: 0,
      issues: [
        {
          code: 'empty-prompt',
          severity: 'critical',
          message: 'The prompt is empty.',
          suggestion: 'Add the task, context and desired output.',
        },
      ],
      strengths,
    };
  }

  const lower = trimmed.toLowerCase();

  if (ACTION_VERBS.some((verb) => lower.includes(verb))) {
    strengths.push('A clear action verb is present.');
  } else {
    issues.push({
      code: 'missing-action',
      severity: 'warning',
      message: 'No obvious action verb was found.',
      suggestion: 'Start with an action such as "Write", "Summarise" or "Compare".',
    });
  }

  if (CONTEXT_CUES.some((cue) => lower.includes(cue))) {
    strengths.push('Role or context cues are present.');
  } else {
    issues.push({
      code: 'missing-context',
      severity: 'info',
      message: 'No role or context cues were detected.',
      suggestion: 'Add who the AI should act as or the background it should use.',
    });
  }

  if (CONSTRAINT_CUES.some((cue) => lower.includes(cue))) {
    strengths.push('Constraints or limits are present.');
  } else {
    issues.push({
      code: 'missing-constraints',
      severity: 'warning',
      message: 'No explicit constraints were detected.',
      suggestion: 'Add limits such as length, tone, things to avoid, or required format.',
    });
  }

  if (FORMAT_CUES.some((cue) => lower.includes(cue))) {
    strengths.push('An output format is specified.');
  } else {
    issues.push({
      code: 'missing-format',
      severity: 'info',
      message: 'No output format was specified.',
      suggestion: 'Ask for a table, list, JSON, email, code or another structure.',
    });
  }

  if (EXAMPLE_CUES.some((cue) => lower.includes(cue))) {
    strengths.push('An example is included.');
  } else if (wordCount >= 40) {
    issues.push({
      code: 'no-example',
      severity: 'info',
      message: 'No example was included for a long prompt.',
      suggestion: 'Add a short example of the desired input or output.',
    });
  }

  if (AUDIENCE_CUES.some((cue) => lower.includes(cue))) {
    strengths.push('The audience is mentioned.');
  }

  if (/\d/.test(trimmed)) {
    strengths.push('Specific numbers or details are included.');
  } else if (wordCount >= 25) {
    issues.push({
      code: 'no-specific-details',
      severity: 'info',
      message: 'No specific numbers or details were detected.',
      suggestion: 'Include names, dates, amounts, or other concrete details.',
    });
  }

  if (wordCount < 20) {
    issues.push({
      code: 'short-prompt',
      severity: 'warning',
      message: `The prompt is short (${wordCount} words).`,
      suggestion: 'Add context, constraints and the desired output format.',
    });
  }

  if (wordCount > 250) {
    issues.push({
      code: 'very-long-prompt',
      severity: 'info',
      message: `The prompt is long (${wordCount} words).`,
      suggestion: 'Consider splitting the task or putting background material in a separate attachment.',
    });
  }

  const deduction = issues.reduce((total, issue) => {
    if (issue.severity === 'critical') return total + 40;
    if (issue.severity === 'warning') return total + 15;
    return total + 5;
  }, 0);

  return {
    score: Math.max(0, 100 - deduction),
    wordCount,
    characterCount,
    issues,
    strengths,
  };
}
