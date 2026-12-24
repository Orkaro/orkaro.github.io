// The newest published version, from the signed file that Orkaro itself reads, or null before the first one.
// With a version, the site gets its download page, and "Coming soon" gives way to it for self-host.
import { existsSync, readFileSync } from 'node:fs';

const safe = (s) => String(s).replace(/[&<>"'|%]/g, (c) => `&#${c.charCodeAt(0)};`);
const read = () => {
  if (!existsSync('updates/latest.json')) return null;
  const m = JSON.parse(JSON.parse(readFileSync('updates/latest.json', 'utf8')).signed);
  if (!/^\d+\.\d+\.\d+$/.test(m.version) || m.zip !== `release-${m.version}/orkaro-${m.version}.zip` || !/^[0-9a-f]{64}$/.test(m.sha256)) throw new Error('updates/latest.json is not a release');
  if (!existsSync(`updates/${m.zip}`)) throw new Error(`updates/${m.zip} is missing`);
  return {
    version: m.version, file: `orkaro-${m.version}.zip`, href: `/updates/${m.zip}`, sha256: m.sha256, mb: Math.round(m.size / 1e6),
    date: m.publishedAt.slice(0, 10), notes: m.notes.split('\n').map((l) => l.replace(/^[-*#\s]+/, '').trim()).filter(Boolean).map(safe),
  };
};
export const release = read();
