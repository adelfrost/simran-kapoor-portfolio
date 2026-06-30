import fs from 'fs';
import path from 'path';
import { ZaviSite } from './zaviTypes';

const SITES_DIR = path.join(process.cwd(), 'data', 'sites');

function ensureSitesDir() {
  if (!fs.existsSync(SITES_DIR)) {
    fs.mkdirSync(SITES_DIR, { recursive: true });
  }
}

export function listSites(): ZaviSite[] {
  ensureSitesDir();
  const dirs = fs.readdirSync(SITES_DIR);
  const sites: ZaviSite[] = [];
  for (const dir of dirs) {
    const sitePath = path.join(SITES_DIR, dir, 'site.json');
    if (fs.existsSync(sitePath)) {
      try {
        const raw = fs.readFileSync(sitePath, 'utf-8');
        sites.push(JSON.parse(raw) as ZaviSite);
      } catch {
        // skip malformed
      }
    }
  }
  return sites;
}

export function readSite(id: string): ZaviSite | null {
  ensureSitesDir();
  const sitePath = path.join(SITES_DIR, id, 'site.json');
  if (!fs.existsSync(sitePath)) return null;
  try {
    const raw = fs.readFileSync(sitePath, 'utf-8');
    return JSON.parse(raw) as ZaviSite;
  } catch {
    return null;
  }
}

export function writeSite(site: ZaviSite): void {
  ensureSitesDir();
  const siteDir = path.join(SITES_DIR, site.id);
  if (!fs.existsSync(siteDir)) {
    fs.mkdirSync(siteDir, { recursive: true });
  }
  fs.writeFileSync(
    path.join(siteDir, 'site.json'),
    JSON.stringify(site, null, 2),
    'utf-8'
  );
}

export function deleteSite(id: string): boolean {
  const siteDir = path.join(SITES_DIR, id);
  if (!fs.existsSync(siteDir)) return false;
  fs.rmSync(siteDir, { recursive: true, force: true });
  return true;
}
