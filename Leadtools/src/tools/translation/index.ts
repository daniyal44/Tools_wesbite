import { registerTools } from '@/lib/tools/registry';
import { languageDetectorDefinition } from './language-detector.definition';
import { rtlTextFormatterDefinition } from './rtl-text-formatter.definition';
import { unicodeTextInspectorDefinition } from './unicode-text-inspector.definition';
import { arabicDiacriticsRemoverDefinition } from './arabic-diacritics-remover.definition';

/**
 * Language tools. No machine-translation engine is connected, so this category
 * contains only operations that are genuinely performed in the browser:
 * script/language detection, bidi formatting, Unicode inspection and Arabic
 * diacritic normalisation. See `.md files/MULTILINGUAL_GUIDE.md`.
 */
export const translationTools = [
  languageDetectorDefinition,
  rtlTextFormatterDefinition,
  unicodeTextInspectorDefinition,
  arabicDiacriticsRemoverDefinition,
];

registerTools(translationTools);

export {
  languageDetectorDefinition,
  rtlTextFormatterDefinition,
  unicodeTextInspectorDefinition,
  arabicDiacriticsRemoverDefinition,
};
