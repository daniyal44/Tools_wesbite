#!/usr/bin/env node
/**
 * scripts/generate-codebase-graph.mjs
 * -------------------------------------------------------------
 * Automated Codebase Graph & Statistics Generator for Leadtools (Tools Website).
 *
 * Scans `Leadtools/src/tools` for all tool definitions, tallies category counts,
 * constructs an updated Mermaid architecture graph, and updates:
 *   - ARCHITECTURE.md (at root)
 *   - README.md (at root)
 *
 * Run manually:
 *   node scripts/generate-codebase-graph.mjs
 * Or automatically via:
 *   github.bat  /  GitHub Actions CI workflow
 * -------------------------------------------------------------
 */

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const Leadtools_ROOT = join(ROOT, 'Leadtools');
const TOOLS_DIR = join(Leadtools_ROOT, 'src', 'tools');
const ARCHITECTURE_PATH = join(ROOT, 'ARCHITECTURE.md');
const README_PATH = join(ROOT, 'README.md');
const COMMIT_GRAPH_PATH = join(ROOT, 'docs', 'commit-activity-graph.svg');

function localDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// Scan real git history and draw a commit-per-day bar chart SVG (last 30 days).
function generateCommitActivityGraph() {
  let dates = [];
  try {
    const out = execSync('git log -n 3000 --date=short --pretty=format:%ad', {
      cwd: ROOT,
      encoding: 'utf8',
    });
    dates = out.split(/\r?\n/).filter(Boolean);
  } catch {
    return null;
  }

  const counts = new Map();
  for (const d of dates) counts.set(d, (counts.get(d) ?? 0) + 1);

  const DAYS = 30;
  const today = new Date();
  const days = [];
  for (let i = DAYS - 1; i >= 0; i -= 1) {
    const dt = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
    const key = localDate(dt);
    days.push({ date: key, count: counts.get(key) ?? 0 });
  }

  const total = days.reduce((sum, d) => sum + d.count, 0);
  const max = Math.max(1, ...days.map((d) => d.count));

  const W = 720;
  const H = 200;
  const left = 36;
  const right = 16;
  const top = 34;
  const bottom = 30;
  const chartW = W - left - right;
  const chartH = H - top - bottom;
  const step = chartW / DAYS;
  const barW = Math.max(4, step * 0.62);

  const bars = days
    .map((d, i) => {
      const h = d.count === 0 ? 0 : Math.max(3, (d.count / max) * chartH);
      const x = left + i * step + (step - barW) / 2;
      const y = top + chartH - h;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${d.count ? '#10b981' : '#e5e7eb'}"><title>${d.date}: ${d.count} commit${d.count === 1 ? '' : 's'}</title></rect>`;
    })
    .join('');

  const labels = days
    .map((d, i) => {
      if (i % 5 !== 0 && i !== DAYS - 1) return '';
      const x = left + i * step + step / 2;
      return `<text class="s" x="${x.toFixed(1)}" y="${H - 10}" font-size="10" text-anchor="middle" font-family="ui-monospace, monospace">${d.date.slice(5)}</text>`;
    })
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Commit activity for the last ${DAYS} days">
  <style>
    .t { fill: #334155; }
    .s { fill: #64748b; }
    .a { fill: #64748b; }
    .l { stroke: #cbd5e1; }
    @media (prefers-color-scheme: dark) {
      .t { fill: #e2e8f0; }
      .s, .a { fill: #94a3b8; }
      .l { stroke: #334155; }
    }
  </style>
  <text class="t" x="${left}" y="18" font-size="12" font-weight="700" font-family="system-ui, sans-serif">Commits per day — last ${DAYS} days</text>
  <text class="a" x="${W - right}" y="18" font-size="11" text-anchor="end" font-family="system-ui, sans-serif">${total} commits · updated ${localDate(today)}</text>
  <line class="l" x1="${left}" y1="${top + chartH}" x2="${W - right}" y2="${top + chartH}" stroke-width="1"/>
  ${bars}
  ${labels}
</svg>`;

  mkdirSync(dirname(COMMIT_GRAPH_PATH), { recursive: true });
  writeFileSync(COMMIT_GRAPH_PATH, svg, 'utf8');
  console.log(`[OK] Updated docs/commit-activity-graph.svg (${total} commits in last ${DAYS} days).`);
  return { total, days: DAYS };
}

// 1. Recursive scan for all *.definition.ts
function findDefinitions(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      out.push(...findDefinitions(full));
    } else if (entry.endsWith('.definition.ts')) {
      out.push(full);
    }
  }
  return out;
}

// 2. Parse basic fields from definition files
function parseDefinition(filePath) {
  const content = readFileSync(filePath, 'utf8');
  const getField = (pattern) => {
    const m = content.match(pattern);
    return m ? m[1].replace(/\\'/g, "'").trim() : '';
  };

  const id = getField(/id:\s*'([^']+)'/);
  const slug = getField(/slug:\s*'([^']+)'/);
  const name = getField(/name:\s*'([^']+)'/);
  const category = getField(/category:\s*'([^']+)'/) || 'other';

  return { id, slug, name, category, filePath };
}

// 3. Main execution
function main() {
  const defFiles = findDefinitions(TOOLS_DIR);
  const tools = defFiles.map(parseDefinition);
  const totalTools = tools.length;

  // Group by category
  const categories = {};
  for (const t of tools) {
    if (!categories[t.category]) {
      categories[t.category] = [];
    }
    categories[t.category].push(t);
  }

  const sortedCategories = Object.keys(categories).sort((a, b) => categories[b].length - categories[a].length);

  // Generate Mermaid Diagram
  const now = new Date().toISOString().split('T')[0];
  const mermaidGraph = `\`\`\`mermaid
%% Dynamic Codebase Graph — Generated on ${now} (${totalTools} tools across ${sortedCategories.length} categories)
flowchart TB
    subgraph ClientLayer["Client-Side Browser Execution (Zero-Upload Privacy Sandbox)"]
        UserBrowser["🌐 User Web Browser"]
    end

    subgraph AppRouter["Next.js 16 App Router (Leadtools/src/app)"]
        Landing["/ — Main Catalog & Hub"]
        CategoryPage["/[category] — Category Portals"]
        ToolDynamicRoute["/tool/[slug] — Universal Dynamic Tool Engine"]
        AIPage["/ai-tools — AI Frontier Directory (A-to-Z)"]
    end

    subgraph CoreComponents["Core UI & Layout Architecture (Leadtools/src/components)"]
        Header["Header & Theme Provider"]
        SearchFilter["Global Live Search & Filter Bar"]
        CategoryGrid["Categorized Tool Grid & Badges"]
        ToolWrapper["Tool Playground Shell (Fullscreen, Reset, Export)"]
    end

    subgraph ToolRegistry["Tool Registry & Dynamic Loader (Leadtools/src/lib/tools)"]
        ComponentMap["component-map.tsx (Lazy Dynamic Imports)"]
        DefinitionRegistry["*.definition.ts (Metadata, SEO, FAQ, Inputs)"]
    end

    subgraph ToolCategories["Active Tool Suites (${totalTools} In-Browser Tools)"]
        CAT_Image["🖼️ Image Suite (${categories['image']?.length || 0} tools)"]
        CAT_Dev["💻 Developer Suite (${categories['developer']?.length || 0} tools)"]
        CAT_Calc["🧮 Calculator Suite (${categories['calculators']?.length || 0} tools)"]
        CAT_Text["📝 Text & Markdown Suite (${categories['text']?.length || 0} tools)"]
        CAT_Video["🎥 Video & GIF Suite (${categories['video']?.length || 0} tools)"]
        CAT_AI["🤖 AI Utility Suite (${categories['ai']?.length || 0} tools)"]
        CAT_Convert["🔄 Converters Suite (${categories['converters']?.length || 0} tools)"]
        CAT_SEO["📈 SEO & Web Suite (${categories['seo']?.length || 0} tools)"]
        CAT_PDF["📄 PDF Document Suite (${categories['pdf']?.length || 0} tools)"]
        CAT_Audio["🎵 Audio Suite (${categories['audio']?.length || 0} tools)"]
        CAT_Prod["⚡ Productivity Suite (${categories['productivity']?.length || 0} tools)"]
        CAT_Gen["🎲 Generators Suite (${categories['generators']?.length || 0} tools)"]
        CAT_Color["🎨 Color Suite (${categories['color']?.length || 0} tools)"]
        CAT_Other["🛠️ Date, Math, Security, Marketing (${(categories['date-time']?.length || 0) + (categories['marketing']?.length || 0) + (categories['education']?.length || 0) + (categories['security']?.length || 0) + (categories['business']?.length || 0) + (categories['translation']?.length || 0)} tools)"]
    end

    subgraph ProcessingEngines["Browser Processing Engines (No Cloud Server Needed)"]
        WASM["⚙️ FFmpeg WebAssembly (Video/Audio Decoding/Encoding)"]
        CanvasAPI["🎨 HTML5 Canvas 2D Engine (Image Resizing, Filters, Icons)"]
        PDFLib["📑 PDF-Lib / PDFJS (Client-side Merging, Splitting, Watermarking)"]
        WebCrypto["🔐 Web Crypto API (Hashes, HMAC, Password Generator)"]
        ClientStorage["💾 IndexedDB / LocalStorage (Offline State & Favorites)"]
    end

    UserBrowser --> AppRouter
    AppRouter --> CoreComponents
    CoreComponents --> ToolWrapper
    ToolWrapper --> ToolRegistry
    ToolRegistry --> ToolCategories
    ToolCategories --> ProcessingEngines

    classDef modern fill:#1e293b,stroke:#3b82f6,stroke-width:2px,color:#f8fafc;
    classDef engine fill:#0f172a,stroke:#10b981,stroke-width:2px,color:#f8fafc;
    classDef client fill:#0369a1,stroke:#38bdf8,stroke-width:2px,color:#ffffff;
    class UserBrowser client;
    class WASM,CanvasAPI,PDFLib,WebCrypto,ClientStorage engine;
    class Landing,CategoryPage,ToolDynamicRoute,AIPage,ComponentMap,DefinitionRegistry modern;
\`\`\``;

  // Category summary markdown table
  let categoryTable = '| Category | Tool Count | Sample Tools | Directory |\n';
  categoryTable += '|:---|:---:|:---|:---|\n';
  for (const cat of sortedCategories) {
    const list = categories[cat];
    const samples = list.slice(0, 3).map(t => `\`${t.slug}\``).join(', ');
    categoryTable += `| **${cat.toUpperCase()}** | ${list.length} | ${samples}... | [\`Leadtools/src/tools/${cat}\`](Leadtools/src/tools/${cat}) |\n`;
  }
  categoryTable += `| **TOTAL** | **${totalTools}** | *Fully client-side & in-browser* | ${sortedCategories.length} Active Suites |\n`;

  console.log(`[OK] Scanned ${totalTools} tool definitions across ${sortedCategories.length} categories.`);

  // Update ARCHITECTURE.md if present
  if (existsSync(ARCHITECTURE_PATH)) {
    let archContent = readFileSync(ARCHITECTURE_PATH, 'utf8');
    const graphMarkerStart = '<!-- BEGIN_DYNAMIC_CODEBASE_GRAPH -->';
    const graphMarkerEnd = '<!-- END_DYNAMIC_CODEBASE_GRAPH -->';
    const tableMarkerStart = '<!-- BEGIN_CATEGORY_TABLE -->';
    const tableMarkerEnd = '<!-- END_CATEGORY_TABLE -->';

    if (archContent.includes(graphMarkerStart) && archContent.includes(graphMarkerEnd)) {
      const regex = new RegExp(`${graphMarkerStart}[\\s\\S]*?${graphMarkerEnd}`);
      archContent = archContent.replace(regex, `${graphMarkerStart}\n${mermaidGraph}\n${graphMarkerEnd}`);
    }

    if (archContent.includes(tableMarkerStart) && archContent.includes(tableMarkerEnd)) {
      const regex = new RegExp(`${tableMarkerStart}[\\s\\S]*?${tableMarkerEnd}`);
      archContent = archContent.replace(regex, `${tableMarkerStart}\n${categoryTable}\n${tableMarkerEnd}`);
    }

    writeFileSync(ARCHITECTURE_PATH, archContent, 'utf8');
    console.log('[OK] Updated ARCHITECTURE.md with latest codebase graph and category table.');
  }

  // Real-time commit activity graph from local git history
  const commitGraph = generateCommitActivityGraph();

  // Update README.md if present
  if (existsSync(README_PATH)) {
    let readmeContent = readFileSync(README_PATH, 'utf8');
    const graphMarkerStart = '<!-- BEGIN_DYNAMIC_CODEBASE_GRAPH -->';
    const graphMarkerEnd = '<!-- END_DYNAMIC_CODEBASE_GRAPH -->';
    const tableMarkerStart = '<!-- BEGIN_CATEGORY_TABLE -->';
    const tableMarkerEnd = '<!-- END_CATEGORY_TABLE -->';
    const commitMarkerStart = '<!-- BEGIN_COMMIT_ACTIVITY_GRAPH -->';
    const commitMarkerEnd = '<!-- END_COMMIT_ACTIVITY_GRAPH -->';

    if (readmeContent.includes(graphMarkerStart) && readmeContent.includes(graphMarkerEnd)) {
      const regex = new RegExp(`${graphMarkerStart}[\\s\\S]*?${graphMarkerEnd}`);
      readmeContent = readmeContent.replace(regex, `${graphMarkerStart}\n${mermaidGraph}\n${graphMarkerEnd}`);
    }

    if (readmeContent.includes(tableMarkerStart) && readmeContent.includes(tableMarkerEnd)) {
      const regex = new RegExp(`${tableMarkerStart}[\\s\\S]*?${tableMarkerEnd}`);
      readmeContent = readmeContent.replace(regex, `${tableMarkerStart}\n${categoryTable}\n${tableMarkerEnd}`);
    }

    if (readmeContent.includes(commitMarkerStart) && readmeContent.includes(commitMarkerEnd)) {
      const regex = new RegExp(`${commitMarkerStart}[\\s\\S]*?${commitMarkerEnd}`);
      const summary = commitGraph
        ? `${commitGraph.total} commits in the last ${commitGraph.days} days.`
        : 'Commit history is not available.';
      const block = `${commitMarkerStart}\n![Real-time commit activity](docs/commit-activity-graph.svg)\n\n${summary} The chart is redrawn from the repository git history on every push.\n${commitMarkerEnd}`;
      readmeContent = readmeContent.replace(regex, block);
    }

    writeFileSync(README_PATH, readmeContent, 'utf8');
    console.log('[OK] Updated README.md with latest codebase graph and category table.');
  }

  return { totalTools, sortedCategories, mermaidGraph, categoryTable };
}

main();
