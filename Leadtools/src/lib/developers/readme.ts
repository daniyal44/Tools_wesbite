export interface ReadmeInput {
  name: string;
  description: string;
  features?: string[];
  install?: string;
  usage?: string;
  license?: string;
}

export function generateReadme(input: ReadmeInput): string | null {
  const name = input.name.trim();
  const description = input.description.trim();
  if (!name || !description) return null;

  const features = (input.features ?? []).map((feature) => feature.trim()).filter(Boolean);
  const lines = [`# ${name}`, '', `> ${description}`, ''];

  if (features.length > 0) {
    lines.push('## Features', '', ...features.map((feature) => `- ${feature}`));
  }

  if (input.install?.trim()) {
    lines.push('## Installation', '', '```bash', input.install.trim(), '```', '');
  }

  if (input.usage?.trim()) {
    lines.push('## Usage', '', '```text', input.usage.trim(), '```', '');
  }

  if (input.license?.trim()) {
    lines.push('## License', '', input.license.trim(), '');
  }

  return `${lines.join('\n').trimEnd()}\n`;
}
