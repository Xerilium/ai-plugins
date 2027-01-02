import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { checkListing } from '../scripts/check-listing.ts';

const plugin = (name: string, source: unknown) => ({ name, source });
const npm = (name: string, pkg: string, version?: string) =>
  plugin(name, { source: 'npm', package: pkg, ...(version ? { version } : {}) });
const registry = (published: Record<string, string[]>) => async (url: string) => {
  const name = decodeURIComponent(url.split('registry.npmjs.org/')[1]);
  const versions = published[name];
  return versions
    ? new Response(JSON.stringify({ versions: Object.fromEntries(versions.map((v) => [v, {}])) }))
    : new Response('{}', { status: 404 });
};
const workflow = () => readFileSync('.github/workflows/pr-build.yml', 'utf8');

/**
 * @req FR:devops-build/ci
 * @req FR:devops-build/ci.listing
 */
test('fails a package that is not on npm and passes one that is', async () => {
  const found = await checkListing(
    { plugins: [npm('a', '@x/here'), npm('b', '@x/missing'), plugin('c', './c')] },
    registry({ '@x/here': ['1.0.0'] }),
  );
  assert.equal(found.length, 1);
});

/** @req FR:devops-build/ci.listing.report */
test('names the failing plugin and package', async () => {
  const [message] = await checkListing({ plugins: [npm('b', '@x/missing')] }, registry({}));
  assert.match(message, /\bb\b.*@x\/missing/);
});

/** @req FR:devops-build/ci.listing.version */
test('fails an exact version pin that npm does not have', async () => {
  const fetch = registry({ '@x/here': ['1.0.0'] });
  assert.equal((await checkListing({ plugins: [npm('a', '@x/here', '2.0.0')] }, fetch)).length, 1);
  assert.equal((await checkListing({ plugins: [npm('a', '@x/here', '1.0.0')] }, fetch)).length, 0);
  assert.equal((await checkListing({ plugins: [npm('a', '@x/here', '^1.0.0')] }, fetch)).length, 0);
});

/** @req FR:devops-build/ci.listing.unreachable */
test('fails when npm gives no answer', async () => {
  const listing = { plugins: [npm('a', '@x/here')] };
  const down = async () => new Response('', { status: 503 });
  const offline = async () => {
    throw new Error('offline');
  };
  assert.equal((await checkListing(listing, down)).length, 1);
  assert.equal((await checkListing(listing, offline)).length, 1);
});

/**
 * @req FR:devops-build/ci.@gh-action
 * @req FR:devops-build/ci.@cli
 * @req FR:devops-build/ci.triggers
 */
test('workflow runs the check on pull requests and pushes to main', () => {
  assert.match(workflow(), /^ {2}pull_request:$/m);
  assert.match(workflow(), /^ {2}push:\n {4}branches: \[main\]$/m);
  assert.match(workflow(), /run: npm run check:listing$/m);
  assert.match(readFileSync('package.json', 'utf8'), /scripts\/check-listing\.ts/);
});

/** @req FR:devops-build/ci.test */
test('workflow reports tests and the listing check as one Test check', () => {
  assert.match(workflow(), /^ {4}name: Test$/m);
  assert.match(workflow(), /run: npm test$/m);
  assert.equal(workflow().match(/^ {4}runs-on:/gm)?.length, 1);
});

/** @req FR:devops-build/ci.least-privilege */
test('workflow holds a read-only token', () => {
  assert.match(workflow(), /^permissions:\n {2}contents: read$/m);
  assert.doesNotMatch(workflow(), /: write$/m);
});

/** @req FR:devops-build/ci.pinned-tools */
test('workflow names each action by full commit SHA', () => {
  const uses = [...workflow().matchAll(/uses: (\S+)/g)].map((m) => m[1]);
  assert.ok(uses.length > 0);
  for (const use of uses) assert.match(use, /@[0-9a-f]{40}$/);
});
