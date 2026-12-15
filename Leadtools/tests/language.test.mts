import test from 'node:test';
import assert from 'node:assert/strict';

import { detectLanguage, getScriptSummary } from '../src/lib/language/detect.ts';
import { formatRtl, getDirectionStats } from '../src/lib/language/rtl.ts';
import { normalizeArabic } from '../src/lib/language/arabic.ts';
import { summarizeText, inspectText } from '../src/lib/language/unicode.ts';

test('detects English from common function words', () => {
  const result = detectLanguage('This is the text that you are looking for and it is in English.');
  assert.equal(result[0]?.code, 'en');
  assert.ok(result[0].confidence > 50);
});

test('separates Urdu from Arabic using Urdu-specific letters', () => {
  const urdu = detectLanguage('یہ ایک مثال ہے جو اردو زبان میں لکھی گئی ہے۔');
  assert.equal(urdu[0]?.code, 'ur');

  const arabic = detectLanguage('هذه فقرة باللغة العربية توضح كيف تعمل الأداة.');
  assert.equal(arabic[0]?.code, 'ar');
});

test('detects Japanese only when kana are present', () => {
  const japanese = detectLanguage('これは日本語のテキストです。ひらがなとカタカナがあります。');
  assert.equal(japanese[0]?.code, 'ja');

  const chinese = detectLanguage('这是一段中文文本，用于测试语言检测工具。');
  assert.equal(chinese[0]?.code, 'zh');
});

test('returns no candidates for empty input', () => {
  assert.deepEqual(detectLanguage('   '), []);
});

test('reports scripts with counts', () => {
  const scripts = getScriptSummary('Hello مرحبا');
  const names = scripts.map((entry) => entry.script);
  assert.ok(names.includes('Latin'));
  assert.ok(names.includes('Arabic'));
});

test('RLM prefix is optional and applied first', () => {
  const plain = formatRtl('مرحبا', { addRlm: false, isolateLtrRuns: false, embed: false });
  assert.equal(plain, 'مرحبا');

  const marked = formatRtl('مرحبا', { addRlm: true, isolateLtrRuns: false, embed: false });
  assert.equal(marked, '‏مرحبا');
});

test('isolates Latin runs with LRI and PDI', () => {
  const output = formatRtl('مرحبا LEADTOOLS 2026', {
    addRlm: false,
    isolateLtrRuns: true,
    embed: false,
  });
  assert.ok(output.includes('⁦'));
  assert.ok(output.includes('⁩'));
});

test('counts strong characters by direction', () => {
  const stats = getDirectionStats('مرحبا ABC');
  assert.equal(stats.rtlCharacters, 5);
  assert.equal(stats.ltrCharacters, 3);
  assert.equal(stats.dominant, 'rtl');
});

test('strips diacritics and reports the count', () => {
  const result = normalizeArabic('اَلْحَمْدُ', {
    removeDiacritics: true,
    removeTatweel: false,
    unifyAlef: false,
    unifyYeh: false,
    removeTaMarbuta: false,
  });
  assert.equal(result.text, 'الحمد');
  assert.ok(result.removed.diacritics > 0);
  assert.equal(result.remainingDiacritics, 0);
});

test('unifies alef forms only when asked', () => {
  const options = {
    removeDiacritics: false,
    removeTatweel: false,
    unifyAlef: true,
    unifyYeh: false,
    removeTaMarbuta: false,
  };
  const result = normalizeArabic('أحمد إبراهيم آمن', options);
  assert.equal(result.text, 'احمد ابراهيم امن');
  assert.equal(result.removed.alef, 3);
});

test('counts graphemes, code points, UTF-16 units and UTF-8 bytes separately', () => {
  const summary = summarizeText('a🙂');
  assert.equal(summary.codePoints, 2);
  assert.equal(summary.utf16Units, 3); // surrogate pair for the emoji
  assert.equal(summary.utf8Bytes, 5); // 1 + 4
  assert.equal(summary.graphemes, 2);
});

test('inspectText reports the code point of the first character', () => {
  const [first] = inspectText('A');
  assert.equal(first.hex, 'U+0041');
  assert.equal(first.decimal, 65);
  assert.equal(first.script, 'Latin');
});
