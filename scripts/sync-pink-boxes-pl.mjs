#!/usr/bin/env node
/**
 * Syncs public Różowa Skrzyneczka & Akcja Menstruacja KML map points in Poland
 * into a compact, privacy-first offline JSON dataset (`public/data/pink-boxes-pl.json`).
 *
 * Usage: npm run sync:pinkboxes
 * Attribution: Data maintained by Fundacja Różowa Skrzyneczka (rozowaskrzyneczka.pl)
 * and Fundacja Akcja Menstruacja (akcjamenstruacja.pl).
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MID = '1YBobrbTW1jNXe-bzCXe7n0FiQpK88stg';
const KML_URL = `https://www.google.com/maps/d/kml?mid=${MID}&forcekml=1`;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_PATH = path.resolve(__dirname, '../public/data/pink-boxes-pl.json');

function decodeXmlEntities(str = '') {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function cleanDescriptionHint(rawDesc = '') {
  const decoded = decodeXmlEntities(rawDesc);
  const withoutTags = decoded
    .replace(/<br\s*\/?>/gi, ' | ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/www\.\S+/gi, ' ')
    .replace(/\S+@\S+\.\S+/g, ' ')
    .replace(/[|_—–-]{2,}/g, ' ')
    .replace(/\s*\|\s*/g, ' • ')
    .replace(/^(?:\s*•\s*)+|(?:\s*•\s*)+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!withoutTags || withoutTags.length < 3) return '';
  return withoutTags.slice(0, 160);
}

function parsePlacemarksFromBlock(blockXml, folderType) {
  const items = [];
  const placemarkRegex = /<Placemark>([\s\S]*?)<\/Placemark>/g;
  let match;

  while ((match = placemarkRegex.exec(blockXml)) !== null) {
    const body = match[1];
    const nameMatch = body.match(/<name>([\s\S]*?)<\/name>/);
    const coordMatch = body.match(/<coordinates>([\s\S]*?)<\/coordinates>/);
    if (!nameMatch || !coordMatch) continue;

    const cleanName = decodeXmlEntities(nameMatch[1]).replace(/\s+/g, ' ').trim();
    if (!cleanName) continue;

    const parts = coordMatch[1].trim().split(',');
    const lng = Number.parseFloat(parts[0]);
    const lat = Number.parseFloat(parts[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;

    // Rough bounding check around Poland & border areas to drop malformed 0,0 coordinates
    if (lat < 48.5 || lat > 55.5 || lng < 13.5 || lng > 25.0) continue;

    const descMatch = body.match(/<description>([\s\S]*?)<\/description>/);
    const hint = descMatch ? cleanDescriptionHint(descMatch[1]) : '';

    const roundedLat = Math.round(lat * 100000) / 100000;
    const roundedLng = Math.round(lng * 100000) / 100000;

    if (hint && hint.toLowerCase() !== cleanName.toLowerCase()) {
      items.push([roundedLat, roundedLng, cleanName, folderType, hint]);
    } else {
      items.push([roundedLat, roundedLng, cleanName, folderType]);
    }
  }

  return items;
}

async function main() {
  console.log(`Fetching KML from ${KML_URL} ...`);
  const res = await fetch(KML_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch KML: HTTP ${res.status}`);
  }
  const xml = await res.text();

  const items = [];
  const folderRegex = /<Folder>([\s\S]*?)<\/Folder>/g;
  let fMatch;

  while ((fMatch = folderRegex.exec(xml)) !== null) {
    const folderContent = fMatch[1];
    const folderNameMatch = folderContent.match(/<name>([\s\S]*?)<\/name>/);
    const folderName = folderNameMatch ? decodeXmlEntities(folderNameMatch[1]).trim() : '';

    // 0 = Różowa Skrzyneczka, 1 = Punkt Pomocy Okresowej (Akcja Menstruacja)
    const folderType = /akcji\s+menstruacji|ppo/i.test(folderName) ? 1 : 0;
    const parsed = parsePlacemarksFromBlock(folderContent, folderType);
    items.push(...parsed);
  }

  if (items.length === 0) {
    items.push(...parsePlacemarksFromBlock(xml, 0));
  }

  const payload = {
    updatedAt: new Date().toISOString().slice(0, 10),
    mid: MID,
    mapViewerUrl: `https://www.google.com/maps/d/viewer?mid=${MID}`,
    mapEmbedUrl: `https://www.google.com/maps/d/embed?mid=${MID}`,
    sources: [
      { name: 'Fundacja Różowa Skrzyneczka', url: 'https://rozowaskrzyneczka.pl' },
      { name: 'Fundacja Akcja Menstruacja', url: 'https://akcjamenstruacja.pl' }
    ],
    schema: '[lat, lng, name, type (0=Różowa Skrzyneczka, 1=PPO Akcja Menstruacja), hint?]',
    count: items.length,
    items
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  const jsonStr = JSON.stringify(payload);
  await fs.writeFile(OUTPUT_PATH, jsonStr, 'utf8');

  const sizeKb = (Buffer.byteLength(jsonStr, 'utf8') / 1024).toFixed(1);
  console.log(`✅ Saved ${items.length} locations to ${OUTPUT_PATH} (${sizeKb} KB raw JSON)`);
}

main().catch((err) => {
  console.error('Sync failed:', err);
  process.exit(1);
});
