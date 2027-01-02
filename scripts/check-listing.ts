/**
 * Fails when marketplace.json lists an npm package or version that npm does not have.
 *
 * @req FR:devops-build/ci.@cli
 */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

interface Listing {
  plugins: { name: string; source: unknown }[];
}

type Fetch = (url: string) => Promise<Response>;

// Ranges and tags are not judged.
const EXACT_VERSION = /^\d+\.\d+\.\d+([-+][\w.+-]+)?$/;

/**
 * Returns one message per listing that cannot install.
 *
 * @req FR:devops-build/ci.listing
 * @req FR:devops-build/ci.listing.version
 * @req FR:devops-build/ci.listing.report
 * @req FR:devops-build/ci.listing.unreachable
 */
export async function checkListing(listing: Listing, get: Fetch = fetch): Promise<string[]> {
  const failures: string[] = [];
  for (const { name, source } of listing.plugins) {
    const npm = source as { source?: string; package?: string; version?: string };
    if (npm?.source !== 'npm') continue;
    const label = `${name}: ${npm.package}`;
    try {
      const response = await get(`https://registry.npmjs.org/${npm.package}`);
      if (response.status === 404) {
        failures.push(`${label} is not on npm`);
        continue;
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const { versions } = (await response.json()) as { versions: Record<string, unknown> };
      if (npm.version && EXACT_VERSION.test(npm.version) && !(npm.version in versions)) {
        failures.push(`${label}@${npm.version} is not on npm`);
      }
    } catch (error) {
      failures.push(`${label} could not be checked: ${(error as Error).message}`);
    }
  }
  return failures;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const listing = JSON.parse(readFileSync('.claude-plugin/marketplace.json', 'utf8')) as Listing;
  const failures = await checkListing(listing);
  for (const failure of failures) console.error(`::error::${failure}`);
  if (failures.length) process.exit(1);
  console.log('Every npm listing is published.');
}
