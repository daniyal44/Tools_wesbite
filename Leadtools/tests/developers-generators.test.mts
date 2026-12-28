import test from 'node:test';
import assert from 'node:assert/strict';
import { generateReadme } from '../src/lib/developers/readme.ts';
import { generateSkillsMd } from '../src/lib/developers/skills-md.ts';

test('README generator includes the core sections', () => {
  const readme = generateReadme({
    name: 'My Tool',
    description: 'Does a useful thing.',
    features: ['Fast', 'Private'],
    install: 'npm install my-tool',
    usage: 'my-tool --help',
    license: 'MIT',
  });
  assert.ok(readme);
  assert.ok(readme.includes('# My Tool'));
  assert.ok(readme.includes('> Does a useful thing.'));
  assert.ok(readme.includes('- Fast'));
  assert.ok(readme.includes('npm install my-tool'));
  assert.ok(readme.includes('my-tool --help'));
  assert.ok(readme.includes('## License'));
});

test('README generator rejects missing name or description', () => {
  assert.equal(generateReadme({ name: '', description: 'x' }), null);
  assert.equal(generateReadme({ name: 'x', description: '  ' }), null);
});

test('README generator omits optional sections when absent', () => {
  const readme = generateReadme({ name: 'X', description: 'Y' });
  assert.ok(readme);
  assert.ok(!readme.includes('## Installation'));
  assert.ok(!readme.includes('## Usage'));
});

test('Skills.md generator includes frontmatter and instructions', () => {
  const skills = generateSkillsMd({
    name: 'code-review',
    description: 'Reviews code for correctness.',
    instructions: 'Inspect the diff and report concrete issues.',
    license: 'MIT',
    constraints: ['No speculation'],
    examples: ['Example: flag a null dereference.'],
  });
  assert.ok(skills);
  assert.ok(skills.includes('name: "code-review"'));
  assert.ok(skills.includes('description: "Reviews code for correctness."'));
  assert.ok(skills.includes('# Instructions'));
  assert.ok(skills.includes('## Constraints'));
  assert.ok(skills.includes('## Examples'));
});

test('Skills.md generator rejects missing required fields', () => {
  assert.equal(generateSkillsMd({ name: '', description: 'd', instructions: 'i' }), null);
  assert.equal(generateSkillsMd({ name: 'n', description: '', instructions: 'i' }), null);
  assert.equal(generateSkillsMd({ name: 'n', description: 'd', instructions: '  ' }), null);
});

test('Skills.md generator omits empty optional sections', () => {
  const skills = generateSkillsMd({ name: 'n', description: 'd', instructions: 'i' });
  assert.ok(skills);
  assert.ok(!skills.includes('## Constraints'));
  assert.ok(!skills.includes('## Examples'));
});
