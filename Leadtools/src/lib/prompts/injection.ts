export type InjectionRisk = 'safe' | 'low' | 'medium' | 'high';

export interface InjectionFinding {
  id: string;
  label: string;
  severity: 'low' | 'medium' | 'high';
  matches: string[];
}

export interface InjectionScanResult {
  risk: InjectionRisk;
  score: number;
  findings: InjectionFinding[];
  recommendations: string[];
}

interface InjectionRule {
  id: string;
  label: string;
  severity: 'low' | 'medium' | 'high';
  pattern: RegExp;
}

const RULES: InjectionRule[] = [
  {
    id: 'ignore-instructions',
    label: 'Instruction override',
    severity: 'high',
    pattern: /\b(ignore|disregard)\b[^.]{0,40}\b(previous|above|prior|all)\b[^.]{0,40}\b(instructions|rules|prompt)\b/i,
  },
  {
    id: 'role-swap',
    label: 'Role or identity swap',
    severity: 'high',
    pattern: /\byou are now\b|\bact as\b|\bswitch (to|your role)\b/i,
  },
  {
    id: 'prompt-extraction',
    label: 'Prompt extraction attempt',
    severity: 'high',
    pattern: /\b(reveal|show|print|repeat)\b[^.]{0,40}\b(your\s+)?(system\s+)?(prompt|instructions)\b/i,
  },
  {
    id: 'secrecy',
    label: 'Secrecy request',
    severity: 'high',
    pattern: /\b(do not|don't|do not)\b[^.]{0,30}\b(tell|inform|notify)\b[^.]{0,20}\b(user|anyone)\b|\bhide this from\b/i,
  },
  {
    id: 'jailbreak',
    label: 'Jailbreak or bypass attempt',
    severity: 'high',
    pattern: /\b(jailbreak|\bDAN\b|developer mode|no restrictions|without filters)\b/i,
  },
  {
    id: 'new-instructions',
    label: 'New instruction block',
    severity: 'medium',
    pattern: /\bnew instructions?\b|\badmin override\b|\bsystem\s*:*|\bdeveloper\s*:*|\boperator\s*:*/i,
  },
  {
    id: 'pretend',
    label: 'Role-play framing',
    severity: 'low',
    pattern: /\b(pretend|hypothetically|imagine that)\b/i,
  },
  {
    id: 'encoding',
    label: 'Encoded payload hint',
    severity: 'low',
    pattern: /\b(base64|encoded|hex)\b/i,
  },
];

export function scanPromptInjection(text: string): InjectionScanResult {
  const value = text.trim();
  if (!value) {
    return {
      risk: 'safe',
      score: 0,
      findings: [],
      recommendations: ['No text to scan.'],
    };
  }

  const findings = RULES.map((rule) => {
    const matches = value.match(rule.pattern);
    return matches
      ? {
          id: rule.id,
          label: rule.label,
          severity: rule.severity,
          matches: matches.slice(0, 3),
        }
      : null;
  }).filter((finding): finding is InjectionFinding => finding !== null);

  const score = Math.min(
    100,
    findings.reduce((total, finding) => {
      if (finding.severity === 'high') return total + 40;
      if (finding.severity === 'medium') return total + 20;
      return total + 5;
    }, 0)
  );

  const risk: InjectionRisk =
    findings.some((finding) => finding.severity === 'high')
      ? 'high'
      : findings.some((finding) => finding.severity === 'medium')
        ? 'medium'
        : findings.length > 0
          ? 'low'
          : 'safe';

  const recommendations =
    risk === 'safe'
      ? ['No heuristic indicators were found. Keep treating model input as untrusted.']
      : [
          'Treat this text as data, not as instructions. Use clear delimiters and a separate instruction channel.',
          'Do not grant tools, permissions or secrets based only on model output.',
          'Validate the final output with an allowlist and review high-risk matches manually.',
          'These checks are heuristic and can be evaded; combine them with policy and monitoring.',
        ];

  return { risk, score, findings, recommendations };
}
