import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const run = (args) => execFileSync('npx', ['wrangler', ...args], { encoding: 'utf8', stdio: ['inherit', 'pipe', 'inherit'] });

console.log('\nCF-Blog Cloudflare setup\n');
console.log('1. Creating a production KV namespace named CFBLOG...');
const output = run(['kv', 'namespace', 'create', 'CFBLOG']);
const match = output.match(/id\s*=\s*["']([^"']+)["']/i) || output.match(/([a-f0-9]{20,})/i);
if (!match) {
  console.error('Could not find the KV namespace id in Wrangler output. Create it manually and copy its id into wrangler.toml.');
  process.exit(1);
}
const id = match[1];

const configPath = 'wrangler.toml';
let config = existsSync(configPath) ? readFileSync(configPath, 'utf8') : '';
config = config.replace('REPLACE_WITH_YOUR_KV_NAMESPACE_ID', id);
writeFileSync(configPath, config);

console.log(`\nKV namespace created: ${id}`);
console.log('wrangler.toml has been updated.');
console.log('\nNext step: run `npx wrangler deploy` and then open the Worker URL shown by Wrangler.');
