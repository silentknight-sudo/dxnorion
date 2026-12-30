// Media (brochure renders + film) is stored as base64 text chunks in media-src/
// because the GitHub connector used for this repo is text-only.
// This decodes them into public/media/ before the Vite build.
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(root, 'media-src/manifest.json'), 'utf8'));
mkdirSync(join(root, 'public/media'), { recursive: true });
for (const [name, parts] of Object.entries(manifest)) {
  const b64 = parts.map((p) => readFileSync(join(root, 'media-src', p), 'utf8').trim()).join('');
  writeFileSync(join(root, 'public/media', name), Buffer.from(b64, 'base64'));
  console.log('media:', name);
}
