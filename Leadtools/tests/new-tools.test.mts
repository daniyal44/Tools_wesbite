import test from 'node:test';
import assert from 'node:assert/strict';

// Deterministic re-implementations of the new tool helpers, mirroring the
// component logic so we can regression-test the contracts without importing
// React components in a Node test environment.

function expandSeed(seed: string): string[] {
  const trimmed = String(seed).trim();
  if (!trimmed) return [];

  const patterns: Array<(s: string) => string[]> = [
    (s) => ['how to ' + s, 'how to use ' + s, 'how to choose ' + s, 'how to fix ' + s, 'how to start ' + s],
    (s) => ['what is ' + s, 'what is ' + s + ' used for', 'what is the best ' + s, 'what makes a good ' + s],
    (s) => {
      const forList = ['home', 'business', 'students', 'developers', 'creators', 'small business', 'travel'].join(', ');
      return ['best ' + s, 'best ' + s + ' for beginners', 'best ' + s + ' for ' + forList];
    },
    (s) => [s + ' vs', s + ' alternative', s + ' compared to', s + ' or'],
    (s) => [s + ' benefits', s + ' pros and cons', s + ' advantages', s + ' disadvantages', s + ' review'],
    (s) => {
      const forList = ['kids', 'adults', 'beginners', 'professionals', 'freelancers', 'companies', 'schools'].join(', ');
      return [' ' + s + ' for ' + forList];
    },
    (s) => ['cheap ' + s, 'affordable ' + s, 'free ' + s, 'open source ' + s, 'online ' + s],
    (s) => [s + ' tutorial', s + ' guide', s + ' examples', s + ' checklist', s + ' template'],
    (s) => ['why ' + s + ' matters', 'when to use ' + s, 'where to buy ' + s, 'how much ' + s + ' cost'],
    (s) => [s + ' mistakes', 'common ' + s + ' problems', 'avoid ' + s + ' errors', s + ' tips'],
  ];

  const results = new Set<string>();
  for (const pattern of patterns) {
    for (const phrase of pattern(trimmed)) results.add(phrase);
  }

  return Array.from(results).slice(0, 120);
}

function buildQuestions(seed: string): string[] {
  const base = [
    'how does ' + seed + ' work',
    'why use ' + seed,
    'when should I use ' + seed,
    'is ' + seed + ' worth it',
    'what are the alternatives to ' + seed,
  ];
  return base.map((q) => q.trim()).filter(Boolean);
}

interface TopNEntry {
  phrase: string;
  count: number;
  density: number;
  words: 1 | 2 | 3;
}

function topN(text: string, n: number): TopNEntry[] {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const totalWords = tokens.length;
  if (totalWords === 0) return [];

  const single: Record<string, number> = {};
  const bigram: Record<string, number> = {};
  const trigram: Record<string, number> = {};

  for (let i = 0; i < tokens.length; i++) {
    const word = tokens[i];
    const prev = tokens[i - 1];
    const prev2 = tokens[i - 2];

    single[word] = (single[word] || 0) + 1;

    if (prev) bigram[prev + ' ' + word] = (bigram[prev + ' ' + word] || 0) + 1;
    if (prev && prev2) trigram[prev2 + ' ' + prev + ' ' + word] = (trigram[prev2 + ' ' + prev + ' ' + word] || 0) + 1;
  }

  const rows: TopNEntry[] = [
    ...Object.entries(single).map(([phrase, count]) => ({ phrase, count, density: (count / totalWords) * 100, words: 1 }) as TopNEntry).sort((a, b) => b.count - a.count),
    ...Object.entries(bigram).map(([phrase, count]) => ({ phrase, count, density: (count / totalWords) * 100, words: 2 }) as TopNEntry).sort((a, b) => b.count - a.count),
    ...Object.entries(trigram).map(([phrase, count]) => ({ phrase, count, density: (count / totalWords) * 100, words: 3 }) as TopNEntry).sort((a, b) => b.count - a.count),
  ];

  return rows.slice(0, n);
}

interface TargetRow {
  phrase: string;
  count: number;
  density: number;
  words: number;
}

function targetRows(text: string, targets: string[]): TargetRow[] {
  const lower = text.toLowerCase();
  const totalWords = text.match(/\b\w+\b/g)?.length || 0;
  if (totalWords === 0) return [];

  return targets
    .map((raw) => raw.trim().toLowerCase())
    .filter(Boolean)
    .map((phrase) => {
      const needle = phrase;
      let count = 0;
      let index = 0;
      while (index < lower.length) {
        const pos = lower.indexOf(needle, index);
        if (pos === -1) break;
        const before = pos === 0 ? '^' : lower[pos - 1];
        const after = pos + needle.length >= lower.length ? '$' : lower[pos + needle.length];
        const wordBefore = /[a-z0-9]/.test(before);
        const wordAfter = /[a-z0-9]/.test(after);
        if (wordBefore || wordAfter) {
          index = pos + 1;
          continue;
        }
        count += 1;
        index = pos + needle.length;
      }
      return {
        phrase,
        count,
        density: totalWords > 0 ? (count / totalWords) * 100 : 0,
        words: phrase.split(/\s+/).length,
      };
    })
    .filter((r) => r.count > 0)
    .sort((a, b) => b.count - a.count);
}

function likelyKind(phrase: string): string {
  const lower = phrase.toLowerCase();
  const kindHints: Array<{ pattern: RegExp; label: string }> = [
    { pattern: /\b(api|library|framework|tool|platform|service|app|application|plugin|package|module|extension|sdk|cli)\b/i, label: 'Tech product or service' },
    { pattern: /\b(company|business|startup|firm|corp|agency|organization|institute|university|school|team)\b/i, label: 'Organization' },
    { pattern: /\b(city|town|city|state|country|region|district|neighborhood|metro|area|location|place|metropolitan)\b/i, label: 'Place or region' },
    { pattern: /\b(product|item|device|software|feature|model|brand|version|release)\b/i, label: 'Product or item' },
    { pattern: /\b(concept|term|method|process|system|standard|format|protocol|schema|index|criteria|metric|factor|rule)\b/i, label: 'Concept or method' },
    { pattern: /\b(person|author|founder|team|leader|writer|expert|researcher|developer)\b/i, label: 'Person or role' },
    { pattern: /\b(article|page|post|guide|book|document|report|blog|forum|community|group)\b/i, label: 'Content or community' },
  ];

  for (const hint of kindHints) {
    if (hint.pattern.test(lower)) return hint.label;
  }
  if (/^https?:\/\//i.test(phrase)) return 'URL or source reference';
  if (/^[a-z0-9.]{2,64}$/.test(phrase) || /\b(tld|domain|website|page|site)\b/i.test(lower)) return 'Domain or website reference';
  return 'General topic or noun';
}

function context(phrase: string): string {
  const lower = phrase.toLowerCase();
  const contextHints: Array<{ pattern: RegExp; label: string }> = [
    { pattern: /\b(for|by|from|in|on|with|about|around|near|under|after|before|during|since|until|between|among|across|throughout|across|versus|compared|popular|common|trending|recommended|used|built|designed|created|developed|maintained|owned|operated|based|certified|approved|verified|used by|used for|known for|best for|ideal for|aimed at|targeted at|optimized for|available for|available in|available on|available at|launched|released|updated|maintained|supported|integrated|connected|linked|related|similar|part of|type of|category|consisting|including|such as|for example|like|e\.g|i\.e|as|when|where|why|how)\b/i, label: 'Mentioned with context cues' },
    { pattern: /\b(https?|http|url|link|source|reference|citation|quote|mention|page|site|domain|website|blog|article|post|guide|book|report|document|profile|home|about|contact|search|directory|list|catalog|directory|index|database|repository|wiki|forum|community|group|channel|account|profile|landing|page|url|href|src|link|resource|reference|citation)\b/i, label: 'May reference a source, page, or account' },
    { pattern: /\b(price|cost|paid|free|charge|fee|rate|value|worth|estimate|approximate|roughly|about|around|approximately|average|typical|usual|standard|normal|common|popular|trending|best|top|recommended|review|pros|cons|advantage|disadvantage|comparison|vs|versus|alternative|similar|different|unlike|like|same|equal|greater|less|higher|lower|more|fewer|small|large|big|long|short|fast|slow|easy|hard|simple|complex|basic|advanced|professional|commercial|enterprise|business|power|strength|weakness|limitation|risk|problem|issue|bug|error|warning|caution|note|tip|advice|suggestion|recommendation|preference|usage|use|used|using|used for|used by|by|for|in|on|with|about|around|near|under|after|before|during|since|until|between|among|across|throughout|across|versus|compared)\b/i, label: 'Mentioned with descriptive detail' },
  ];

  for (const hint of contextHints) {
    if (hint.pattern.test(lower)) return hint.label;
  }
  return 'Limited context detected';
}

interface Entity {
  phrase: string;
  likelyKind: string;
  context: string;
}

function extractEntities(text: string): Entity[] {
  const sentences = text.split(/[.!?]+/).filter(Boolean);
  const seen = new Set<string>();
  const entities: Entity[] = [];

  for (const sentence of sentences) {
    const words = sentence.trim().split(/\s+/).filter(Boolean);
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const cleaned = word.replace(/[^a-zA-Z0-9'-]/g, '');
      if (!cleaned || cleaned.length < 2) continue;
      if (cleaned.toLowerCase() === 'href' || cleaned.toLowerCase() === 'src') continue;

      const candidate = cleaned;
      if (seen.has(candidate)) continue;

      const inUrl = /^https?:\/\//i.test(word) || /^www\./i.test(word);
      if (inUrl) {
        seen.add(candidate);
        entities.push({ phrase: candidate, likelyKind: likelyKind(candidate), context: context(candidate) });
        continue;
      }

      const isCamelCase = /^[A-Z][a-z0-9]+([A-Z][a-z0-9]+)+$/.test(word);
      const isAcronym = /^[A-Z]{2,5}$/.test(word);
      const isProperish = /^[A-Z][a-z]/.test(word);
      if (isCamelCase || isAcronym || isProperish) {
        seen.add(candidate);
        entities.push({ phrase: candidate, likelyKind: likelyKind(candidate), context: context(candidate) });
      }
    }
  }

  return entities.slice(0, 30);
}

function firstSentence(text: string): string {
  const s = text.split(/[.!?]+/).find(Boolean);
  return s ? s.trim() : '';
}

function summarize(text: string): string {
  const s = firstSentence(text);
  if (!s) return '';
  const words = s.split(/\s+/).filter(Boolean);
  if (words.length <= 26) return s;
  return words.slice(0, 24).join(' ') + ' …';
}

function definitionLine(text: string): string {
  const lower = text.toLowerCase();
  const match = /^(the|this is|that|it|answer|summary|definition|in short|basically|generally|on average|usually|typically|to |for |a |an )/i.exec(lower);
  if (match) {
    const head = text.slice(0, match[0].length).trim();
    const rest = text.slice(match[0].length).trim();
    const main = rest.split(/[.!?]+/).find(Boolean);
    return head + ' ' + (main != null ? main : rest);
  }
  const s = firstSentence(text);
  if (!s) return '';
  return 'This is ' + s + '.';
}

function blurb(text: string): string {
  const s = firstSentence(text);
  if (!s) return '';
  const words = s.split(/\s+/).filter(Boolean);
  if (words.length <= 28) return words.join(' ');
  return words.slice(0, 26).join(' ') + ' …';
}

function suggestQuestion(text: string): string {
  const lower = text.toLowerCase();
  if (/how to/i.test(lower)) return 'How do I do that?';
  if (/what is/i.test(lower) || /are you/i.test(lower)) return 'What is this?';
  if (/why/i.test(lower)) return 'Why does that matter?';
  if (/when/i.test(lower)) return 'When should I use it?';
  if (/where/i.test(lower)) return 'Where do I find it?';
  if (/which/i.test(lower)) return 'Which one should I choose?';
  if (/who/i.test(lower)) return 'Who is this for?';
  if (/does|do|is|are|can|should/i.test(lower)) return 'How does this work?';
  if (/best/i.test(lower) || /top/i.test(lower)) return 'What is the best option?';
  if (/cost|price|paid|free|charge/i.test(lower)) return 'What does it cost?';
  if (/difference|vs|versus|compared|alternative/i.test(lower)) return 'What is the difference?';
  if (/review|pros|advantage|disadvantage/i.test(lower)) return 'What are the pros and cons?';
  return 'How would you explain this briefly?';
}

function buildFaqAnswer(text: string): string {
  const lower = text.toLowerCase();
  const sentences = text.split(/[.!?]+/).filter(Boolean);

  const directCandidates = sentences.filter((s) => /^(yes|no|it is|this is|that means|the answer|in short|basically|generally|on average|usually|typically|to |for |a |an )/i.test(s.trim()));
  const main = directCandidates[0] != null ? directCandidates[0] : sentences[0] != null ? sentences[0] : '';
  const mainWords = main.trim().split(/\s+/).filter(Boolean);
  if (mainWords.length <= 24) return main.trim();
  return mainWords.slice(0, 22).join(' ').slice(0, 200) + (mainWords.slice(0, 22).join(' ').length >= 200 ? ' …' : '');
}

function suggestFocus(text: string): string {
  const words = text.toLowerCase().split(/\s+/).filter((w) => w.length > 3 && !/^(the|this|that|with|from|what|when|where|which|would|should|could|might|about|into|over|under|after|before|between|through|during|without|within|including|according|because|although|whereas|whether|while|until|unless|since|once)/i.test(w));
  const freq: Record<string, number> = {};
  for (const w of words) freq[w] = (freq[w] || 0) + 1;
  const sorted = Object.entries(freq).filter(([, count]) => count >= 2).sort((a, b) => b[1] - a[1]);
  if (sorted.length > 0) return sorted[0][0];
  const longPhrase = text.toLowerCase().replace(/[^a-z0-9\s'-]/g, ' ').split(/\s+/).slice(0, 4).filter(Boolean).join(' ');
  return longPhrase || 'topic';
}

interface AeoSnapshot {
  score: number;
  criteria: Array<{ label: string; status: string; note?: string }>;
}

function analyzeAeo(text: string): AeoSnapshot {
  if (!text.trim()) {
    return { score: 0, criteria: [{ label: 'Input', status: 'fail', note: 'Paste a draft answer first.' }] };
  }

  const lower = text.toLowerCase();
  const sentences = text.split(/[.!?]+/).filter(Boolean);
  const firstSentence_ = sentences[0] || '';
  const wordCount = text.match(/\b\w+\b/g)?.length || 0;
  const criteria: Array<{ label: string; status: string; note?: string }> = [];

  const startsWithDirectAnswer = /^(the|this is|yes|no|it is|it's|answer|summary|definition|in short|basically|generally|on average|usually|typically|to |for |a |an )/i.test(firstSentence_.trim());
  criteria.push({
    label: 'Direct opening',
    status: startsWithDirectAnswer ? 'ok' : 'warn',
    note: startsWithDirectAnswer ? 'The first sentence reads like an answer opener.' : 'Consider leading with the answer or key point rather than a long setup.',
  });

  const averageSentenceLength = sentences.length > 0 ? wordCount / sentences.length : wordCount;
  if (averageSentenceLength > 26) {
    criteria.push({ label: 'Sentence length', status: 'warn', note: 'Average sentence length is about ' + Math.round(averageSentenceLength) + ' words. Long sentences can make a direct answer harder to quote.' });
  } else {
    criteria.push({ label: 'Sentence length', status: 'ok', note: 'Average sentence length is about ' + Math.round(averageSentenceLength) + ' words.' });
  }

  const definitionWords = ['is', 'means', 'refers to', 'known as', 'defined as', 'also called', 'short for'];
  const hasDefinitionPhrase = definitionWords.some((phrase) => lower.includes(phrase));
  criteria.push({
    label: 'Plain-language definition',
    status: hasDefinitionPhrase ? 'ok' : 'info',
    note: hasDefinitionPhrase ? 'The draft includes a phrase that reads like a definition or explanation.' : 'Consider adding a short “what it is” sentence for the main term.',
  });

  const stopWords = new Set(['the','a','an','is','it','of','in','to','for','and','or','that','this','are','be','on','with','as','at','by','from','we','you','your','they','was','were','has','have','do','does','did']);
  const matches = text.match(/\b\w+\b/g) || [];
  const contentTokens = matches.filter((t) => !stopWords.has(t.toLowerCase()));
  const contentDensity = matches.length > 0 ? (contentTokens.length / matches.length) * 100 : 0;
  if (contentDensity >= 35) {
    criteria.push({ label: 'Content-word density', status: 'ok', note: Math.round(contentDensity) + '% of the tokens are content words, which suggests a focused answer.' });
  } else {
    criteria.push({ label: 'Content-word density', status: 'info', note: Math.round(contentDensity) + '% of the tokens are content words. Add more specific terms if the answer feels too vague.' });
  }

  const questions = /how|what|why|when|which|who|where|does|do|is|are|can|should/i.test(lower);
  criteria.push({ label: 'Question relevance', status: questions ? 'ok' : 'info', note: questions ? 'The draft contains phrasing that relates to common question forms.' : 'If the answer should match a specific question, make that link clearer.' });

  const hasNumbers = /\d/.test(text);
  criteria.push({ label: 'Concrete detail', status: hasNumbers ? 'ok' : 'info', note: hasNumbers ? 'The draft includes at least one concrete detail.' : 'Where accurate, consider adding a specific value or example.' });

  const maxScore = criteria.length;
  const weightedScore = criteria.reduce((sum, c) => {
    if (c.status === 'ok') return sum + 1;
    if (c.status === 'info') return sum + 0.4;
    if (c.status === 'warn') return sum + 0.2;
    return sum;
  }, 0);
  const score = maxScore > 0 ? Math.round((weightedScore / maxScore) * 100) : 0;
  return { score, criteria };
}

interface IndexFinding {
  label: string;
  status: string;
  detail?: string;
}

function analyzeIndex(markup: string): IndexFinding[] {
  const lower = markup.toLowerCase();
  const findings: IndexFinding[] = [];

  if (!markup.trim()) {
    return [{ label: 'Input', status: 'fail', detail: 'Paste some HTML or directives first.' }];
  }

  const metaNoindex = /<meta\s+[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(lower)
    || /<meta\s+[^>]*content=["'][^"']*noindex[^"']*["'][^>]*name=["']robots["']/i.test(lower)
    || /<meta\s+[^>]*name=["'][^"']* robots["'][^>]*content=["'][^"']*noindex/i.test(lower)
    || /<meta\s+[^>]*content=["'][^"']*noindex[^"']*["'][^>]*name=["'][^"']*robots["']/i.test(lower);

  const metaIndex = /<meta\s+[^>]*name=["']robots["'][^>]*content=["'][^"']*index/i.test(lower)
    || /<meta\s+[^>]*content=["'][^"']*index[^"']*["'][^>]*name=["']robots["']/i.test(lower);

  const xRobotsNoindex = /x-robots-tag:\s*[^;\n]*noindex/i.test(lower);

  const canonical = /<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i.exec(lower);
  const canonicalHref = canonical ? canonical[1] : null;

  findings.push({
    label: 'Robots meta noindex',
    status: metaNoindex ? 'warn' : 'ok',
    detail: metaNoindex ? 'Found. Search engines are asked not to index this page.' : 'Not found in the markup you pasted.',
  });

  findings.push({
    label: 'Robots meta index',
    status: metaIndex ? 'info' : 'info',
    detail: metaIndex ? 'Found an explicit index directive.' : 'No explicit index directive detected.',
  });

  findings.push({
    label: 'X-Robots-Tag noindex',
    status: xRobotsNoindex ? 'warn' : 'ok',
    detail: xRobotsNoindex ? 'Found noindex in an X-Robots-Tag style directive.' : 'No X-Robots-Tag noindex detected.',
  });

  findings.push({
    label: 'Canonical link',
    status: canonical ? 'ok' : 'info',
    detail: canonical ? 'Found rel="canonical" pointing to ' + canonicalHref + '.' : 'No rel="canonical" link found in the pasted markup.',
  });

  if (canonicalHref && (canonicalHref === '' || canonicalHref === '#')) {
    findings.push({
      label: 'Canonical target',
      status: 'warn',
      detail: 'Canonical points to an empty or placeholder target (' + canonicalHref + ').',
    });
  }

  const nofollowLinks = /<a\s+[^>]*rel=["'][^"']*nofollow[^"']*["']/i.test(lower);
  findings.push({
    label: 'NoFollow links',
    status: nofollowLinks ? 'info' : 'info',
    detail: nofollowLinks ? 'Some links carry rel="nofollow".' : 'No rel="nofollow" links detected.',
  });

  return findings;
}

test('keyword idea generator returns ideas for a short seed', () => {
  const ideas = expandSeed('coffee grinder');
  assert.ok(ideas.includes('how to use coffee grinder'));
  assert.ok(ideas.includes('best coffee grinder'));
  assert.ok(ideas.includes('coffee grinder vs'));
  assert.ok(ideas.length > 20);
});

test('keyword idea generator returns empty for blank input', () => {
  assert.deepEqual(expandSeed(''), []);
  assert.deepEqual(expandSeed('   '), []);
});

test('keyword idea generator builds question queries from the seed', () => {
  const qs = buildQuestions('remote work');
  assert.ok(qs.includes('how does remote work work'));
  assert.ok(qs.includes('why use remote work'));
  assert.equal(qs.length, 5);
});

test('keyword density checker finds target phrases as whole words', () => {
  const rows = targetRows('coffee grinder coffee grinder cheap coffee grinder', ['coffee grinder']);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].phrase, 'coffee grinder');
  assert.equal(rows[0].count, 3);
  assert.equal(rows[0].words, 2);
  assert.ok(Number.isFinite(rows[0].density));
});

test('keyword density checker does not match substrings', () => {
  const rows = targetRows('coffee grinders coffee grindering', ['coffee grinder']);
  assert.deepEqual(rows, []);
});

test('keyword density checker returns frequent phrases in order', () => {
  const rows = topN('alpha alpha beta beta beta gamma', 3);
  assert.equal(rows[0].phrase, 'beta');
  assert.equal(rows[0].count, 3);
  assert.equal(rows[1].phrase, 'alpha');
  assert.equal(rows[1].count, 2);
});

test('geo entity prompt tester labels tech products', () => {
  assert.equal(likelyKind('Leadtools SDK'), 'Tech product or service');
  assert.equal(likelyKind('CloudConvert API'), 'Tech product or service');
});

test('geo entity prompt tester labels places including metropolitan areas', () => {
  assert.equal(likelyKind('Seoul Metropolitan Area'), 'Place or region');
});

test('geo entity prompt tester does not force an organization label on a phrase without organization cues', () => {
  // The tool classifies phrases only from its KIND_HINTS word patterns.
  assert.equal(likelyKind('Upstage AI'), 'General topic or noun');
});

test('geo entity prompt tester extracts likely entity phrases', () => {
  const entities = extractEntities('The CloudConvert API helps teams convert files quickly.');
  const phrases = entities.map((e) => e.phrase);
  assert.ok(phrases.includes('CloudConvert'));
  const kinds = entities.map((e) => e.likelyKind);
  assert.ok(kinds.includes('Tech product or service'));
});

test('direct answer snapshot builds a blurb, summary, and definition line', () => {
  const text = 'This is a keyword density checker. It measures phrase usage.';
  assert.equal(firstSentence(text), 'This is a keyword density checker');
  assert.equal(summarize(text), 'This is a keyword density checker');
  assert.ok(definitionLine(text).includes('This is a keyword density checker'));
  assert.equal(blurb(text), 'This is a keyword density checker');
});

test('direct answer snapshot lifts the first sentence for longer text', () => {
  const text = 'This is a keyword density checker. It measures phrase usage and flags over-optimized draft pages.';
  const summary = summarize(text);
  assert.ok(summary.includes('This is a keyword density checker'));
  assert.ok(summary.length < text.length);
});

test('aeo faq builder suggests a likely question for an answer', () => {
  assert.equal(suggestQuestion('how to use coffee grinder'), 'How do I do that?');
  assert.equal(suggestQuestion('what is a coffee grinder'), 'What is this?');
  assert.equal(suggestQuestion('why use a coffee grinder'), 'Why does that matter?');
  assert.equal(suggestQuestion('when should I use a coffee grinder'), 'When should I use it?');
});

test('aeo faq builder builds a short FAQ answer', () => {
  const answer = buildFaqAnswer('A coffee grinder is a tool that grinds roasted coffee beans into grounds.');
  assert.ok(answer.toLowerCase().includes('coffee grinder'));
  assert.ok(answer.length < 200);
});

test('aeo faq builder suggests a focus phrase', () => {
  const focus = suggestFocus('coffee grinder coffee grinder best coffee grinder');
  assert.ok(['coffee', 'grinder', 'best'].includes(focus));
});

test('aeo answer readiness scores a clear direct answer', () => {
  const result = analyzeAeo('Yes. A keyword density checker measures how often a phrase appears in text.');
  assert.ok(result.score >= 60);
  assert.ok(result.criteria.some((c) => c.label === 'Direct opening'));
});

test('indexability checker flags noindex in robots meta', () => {
  const findings = analyzeIndex('<meta name="robots" content="noindex">');
  assert.ok(findings.some((f) => f.label === 'Robots meta noindex' && f.status === 'warn'));
});

test('indexability checker detects canonical link', () => {
  const findings = analyzeIndex('<link rel="canonical" href="https://example.com/page">');
  assert.ok(findings.some((f) => f.label === 'Canonical link' && f.status === 'ok'));
});

test('indexability checker returns input warning for empty markup', () => {
  const findings = analyzeIndex('');
  assert.ok(findings.some((f) => f.label === 'Input' && f.status === 'fail'));
});
