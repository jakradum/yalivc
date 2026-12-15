// Closed-system lint. In migrated directories (kit.config.json) a page may use ONLY components from the kit:
//   no host elements (div, span, button...), no className/style/dangerouslySetInnerHTML, no CSS imports,
//   imports only from the kit, react, next, and server-side libs. Also verifies the kit lock.
// usage: node scripts/kit-lint.mjs [file ...]   (no files: whole repo; with files: only those that are in migrated dirs)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { verifyKit } from './kit-lock.mjs';
const require = createRequire(import.meta.url);
const { parse } = require('@babel/parser');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const cfg = JSON.parse(readFileSync(join(ROOT, 'kit.config.json'), 'utf8'));
const rel = (f) => relative(ROOT, resolve(f)).split('\\').join('/');
const inMigrated = (r) => cfg.migrated.some((d) => r.startsWith(d.endsWith('/') ? d : d + '/')) && !cfg.exempt.includes(r);
const ALLOWED_IMPORT = [/^@\/kit(\/|$)/, /^react($|\/)/, /^next($|\/)/, /^@\/lib\//, /^@\/sanity\/client/, /^@\/decks\/auth/, /^server-only$/, /^\.\.?\//];
const FORBIDDEN_ATTR = new Set(['className', 'style', 'dangerouslySetInnerHTML']);

function walk(d) { return readdirSync(d, { withFileTypes: true }).flatMap((e) => e.name === 'node_modules' || e.name.startsWith('.') ? [] : e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]); }

export function lintFile(file) {
  const r = rel(file); const errs = [];
  if (/\.(css)$/.test(file)) { errs.push(`${r}: stylesheet in a migrated directory (styles live only in the kit)`); return errs; }
  if (!/\.(js|jsx)$/.test(file)) return errs;
  let ast;
  try { ast = parse(readFileSync(file, 'utf8'), { sourceType: 'module', plugins: ['jsx'], errorRecovery: true }); } catch (e) { return [`${r}: cannot parse (${e.message})`]; }
  const visit = (n) => {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'ImportDeclaration') {
      const s = n.source.value;
      if (/\.css$/.test(s)) errs.push(`${r}:${n.loc.start.line} CSS import "${s}" is not allowed; use kit components`);
      else if (!ALLOWED_IMPORT.some((re) => re.test(s))) errs.push(`${r}:${n.loc.start.line} import "${s}" is outside the kit; use "@/kit" or ask Pranav to extend it`);
    }
    if (n.type === 'JSXOpeningElement') {
      const t = n.name;
      if (t.type === 'JSXIdentifier' && /^[a-z]/.test(t.name)) errs.push(`${r}:${n.loc.start.line} raw <${t.name}> element; use a kit component or layout primitive`);
      for (const a of n.attributes) if (a.type === 'JSXAttribute' && FORBIDDEN_ATTR.has(a.name.name)) errs.push(`${r}:${n.loc.start.line} "${a.name.name}" prop is not allowed; props come from the kit's documented list`);
    }
    for (const k of Object.keys(n)) { const v = n[k]; if (Array.isArray(v)) v.forEach(visit); else if (v && typeof v === 'object') visit(v); }
  };
  visit(ast.program);
  return errs;
}

const args = process.argv.slice(2);
let errors = verifyKit();
const files = (args.length ? args : walk(join(ROOT, 'src'))).filter((f) => !f.includes('/src/kit/'));
for (const f of files) { if (inMigrated(rel(f))) errors.push(...lintFile(f)); }
if (errors.length) { console.error('kit-lint failed:\n' + errors.join('\n')); process.exit(args.length ? 2 : 1); }
console.log(`kit-lint ok (${cfg.migrated.length} migrated dir(s))`);
