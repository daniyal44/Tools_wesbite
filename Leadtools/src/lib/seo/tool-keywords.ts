import { ToolDefinition } from '@/lib/tools/types';
import { categories } from '@/lib/tools/categories';

/**
 * Builds a deduplicated, intent-focused keyword list for one tool page.
 *
 * Used for metadata keywords, schema `keywords`/`about` and visible related
 * search terms. We intentionally keep phrases natural (no hidden text, no
 * keyword stuffing) and derive them only from the tool's own data.
 */
export function buildToolKeywords(tool: ToolDefinition): string[] {
  const category = categories[tool.category];
  const categoryName = category?.name ?? tool.category;
  const name = tool.name;
  const lower = name.toLowerCase();

  const candidates: string[] = [
    name,
    `${name} online`,
    `free ${name}`,
    `${name} free`,
    `${name} tool`,
    `${lower} online`,
    `${lower} free online`,
    `how to use ${name}`,
    `what is ${name}`,
    `${name} guide`,
    `${name} alternatives`,
    ...(tool.seo.keywords ?? []),
    ...tool.keywords,
    categoryName,
    `${categoryName} tools`,
    `${categoryName} online`,
  ];

  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of candidates) {
    const value = raw.trim();
    if (!value) continue;
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(value);
  }
  return result;
}

/** Visible related search terms shown on a tool page (kept short and natural). */
export function buildRelatedSearchTerms(tool: ToolDefinition, limit = 12): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  const source = [...(tool.seo.keywords ?? []), ...tool.keywords, tool.name, tool.slug.replace(/-/g, ' ')];
  for (const raw of source) {
    const value = raw.trim();
    if (!value) continue;
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(value);
    if (result.length >= limit) break;
  }
  return result;
}

/** Short plain-language definition used as the schema `description` fallback. */
export function buildToolSummary(tool: ToolDefinition): string {
  return tool.shortDescription || tool.longDescription || tool.name;
}
