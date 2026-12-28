export interface SkillsMdInput {
  name: string;
  description: string;
  instructions: string;
  license?: string;
  constraints?: string[];
  examples?: string[];
}

export function generateSkillsMd(input: SkillsMdInput): string | null {
  const name = input.name.trim();
  const description = input.description.trim();
  const instructions = input.instructions.trim();
  if (!name || !description || !instructions) return null;

  const quote = (value: string) => JSON.stringify(value);
  const lines = ['---', `name: ${quote(name)}`, `description: ${quote(description)}`];

  if (input.license?.trim()) lines.push(`license: ${quote(input.license.trim())}`);

  lines.push('---', '', '# Instructions', '', instructions, '');

  const constraints = (input.constraints ?? []).map((constraint) => constraint.trim()).filter(Boolean);
  if (constraints.length > 0) {
    lines.push('## Constraints', '', ...constraints.map((constraint) => `- ${constraint}`), '');
  }

  const examples = (input.examples ?? []).map((example) => example.trim()).filter(Boolean);
  if (examples.length > 0) {
    lines.push(
      '## Examples',
      '',
      ...examples.map((example, index) => `### Example ${index + 1}\n\n${example}\n`)
    );
  }

  return `${lines.join('\n').trimEnd()}\n`;
}
