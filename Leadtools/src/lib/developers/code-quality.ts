export type CodeQualitySeverity = 'info' | 'warning' | 'critical';

export interface CodeQualityIssue {
  line: number;
  severity: CodeQualitySeverity;
  code: string;
  message: string;
  suggestion: string;
}

export interface CodeQualityResult {
  score: number;
  lineCount: number;
  issues: CodeQualityIssue[];
}

export function checkCodeQuality(code: string, maxLineLength = 100): CodeQualityResult {
  if (typeof code !== 'string' || !code.trim()) {
    return {
      score: 0,
      lineCount: 0,
      issues: [
        {
          line: 0,
          severity: 'critical',
          code: 'empty-input',
          message: 'No code was provided.',
          suggestion: 'Paste the code you want checked.',
        },
      ],
    };
  }

  const issues: CodeQualityIssue[] = [];
  const lines = code.split('\n');

  lines.forEach((line, index) => {
    const lineNumber = index + 1;

    if (/[ \t]+$/.test(line)) {
      issues.push({
        line: lineNumber,
        severity: 'warning',
        code: 'trailing-whitespace',
        message: 'Line has trailing whitespace.',
        suggestion: 'Remove trailing spaces/tabs.',
      });
    }

    if (line.length > maxLineLength) {
      issues.push({
        line: lineNumber,
        severity: 'warning',
        code: 'long-line',
        message: `Line is ${line.length} characters (limit ${maxLineLength}).`,
        suggestion: 'Break the line or reformat it.',
      });
    }

    if (/\b(TODO|FIXME|XXX)\b/.test(line)) {
      issues.push({
        line: lineNumber,
        severity: 'info',
        code: 'todo-marker',
        message: 'A TODO/FIXME/XXX marker is present.',
        suggestion: 'Confirm the task is tracked or remove the marker if stale.',
      });
    }

    if (/^\s*\{\s*\}$/.test(line)) {
      issues.push({
        line: lineNumber,
        severity: 'warning',
        code: 'empty-block',
        message: 'An empty code block was found.',
        suggestion: 'Add logic or remove the empty block.',
      });
    }

    if (/^\s*\t/.test(line)) {
      issues.push({
        line: lineNumber,
        severity: 'info',
        code: 'tab-indentation',
        message: 'Line starts with a tab indentation.',
        suggestion: 'Use the indentation style required by your project.',
      });
    }

    if (/\bconsole\.log\s*\(/.test(line)) {
      issues.push({
        line: lineNumber,
        severity: 'info',
        code: 'debug-log',
        message: 'A console.log statement is present.',
        suggestion: 'Remove debug logs or keep them behind a guard.',
      });
    }
  });

  const deduction = issues.reduce((total, issue) => {
    if (issue.severity === 'critical') return total + 40;
    if (issue.severity === 'warning') return total + 10;
    return total + 3;
  }, 0);

  return {
    score: Math.max(0, 100 - deduction),
    lineCount: lines.length,
    issues,
  };
}
