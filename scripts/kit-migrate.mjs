// Marks a directory as migrated: from then on kit-lint treats it as a closed system (hard errors).
// This is the only sanctioned way to touch kit.config.json. It can only ADD to "migrated".
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const dir = process.argv[2];
if (!dir || !existsSync(dir)) { console.error('usage: node scripts/kit-migrate.mjs <existing directory>'); process.exit(2); }
const c = JSON.parse(readFileSync('kit.config.json', 'utf8'));
const d = dir.replace(/\/$/, '');
if (!c.migrated.includes(d)) c.migrated.push(d);
writeFileSync('kit.config.json', JSON.stringify(c, null, 2) + '\n');
console.log('migrated:', c.migrated.join(', '));
