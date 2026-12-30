import {existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const [major, minor] = process.versions.node.split('.').map(Number);
const compatible = (major === 20 && minor >= 19) ||
  (major === 22 && minor >= 12) || major > 22;

if (compatible) {
  await import("../node_modules/vite/bin/vite.js");
} else {
  const node = ['/opt/homebrew', '/usr/local']
    .map(prefix => prefix + '/opt/node@22/bin/node').find(existsSync);
  if (!node) {
    console.error('Vite requires Node 20.19 or Node 22.12+. Please install Node 22.12 or later.');
    process.exit(1);
  }
  const cli = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));
  const result = spawnSync(node, [cli, ...process.argv.slice(2)], {stdio: 'inherit'});
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
}
