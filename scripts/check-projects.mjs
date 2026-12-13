import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../dist/', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const current = ['mimir', 'loomcli', 'heimdall', 'handspike', 'hugi', 'muninn', 'norn', 'skald'];
const featuredSlugs = new Set(['mimir', 'loomcli', 'heimdall']);
const pathFor = (slug) => `/projects/${slug}/`;
const search = JSON.parse(await read('search.json'));
const projects = search.filter((item) => item.type === 'project');
assert.deepEqual(projects.map((item) => item.href), current.map(pathFor),
  'Search must list only the eight current stories in shelf order');
assert.deepEqual(projects.map((item) => item.title),
  ['Mimir', 'Loom', 'Heimdall', 'Handspike', 'Hugi', 'Muninn', 'Norn', 'Skald']);

const saga = await read('projects/saga/index.html');
assert.match(saga, /Retired/);
assert.match(saga, /no longer under development/);
assert.ok(!saga.includes('code-file'), 'The retirement page must not offer a terminal demo');

function storyLinks(html) {
  return [...html.matchAll(/<a\b[^>]*\bhref="(\/projects\/[^/"]+\/)"/g)].map((match) => match[1]);
}

for (const [page, expected] of [
  ['index.html', current.filter((slug) => featuredSlugs.has(slug))],
  ['projects/index.html', current],
]) {
  const html = await read(page);
  assert.deepEqual(storyLinks(html), expected.map(pathFor), page);
  for (const slug of expected) {
    const icon = `illustrations/${slug}.svg`;
    assert.ok(html.includes(`src="/${icon}"`), `${page} needs the ${slug} illustration`);
    assert.match(await read(icon), /<svg\b/);
  }
}
assert.ok(!(await read('about/index.html')).includes(pathFor('saga')));
assert.match(await read('projects/artifacts/index.html'), /url=\/projects\/muninn\//i);

const home = await read('index.html');
assert.match(home, /Tools I use most/);
assert.match(home, /src="\/illustrations\/brooklyn.svg"/);
assert.match(await read('illustrations/brooklyn.svg'), /<svg\b/);
assert.match(await read('projects/index.html'), /My tool shelf/);
for (const page of [home, await read('projects/index.html')]) {
  assert.ok(page.includes('mailto:hi@dbtlr.com'));
  assert.ok(page.includes('aria-label="Search"'));
}

for (const [index, slug] of current.entries()) {
  const story = await read(`projects/${slug}/index.html`);
  const footer = story.match(/<footer\b.*?<\/footer>/gs)?.at(-1);
  assert.ok(footer, `${slug} must have a story footer`);
  assert.deepEqual(storyLinks(footer), [pathFor(current[(index + 1) % current.length])],
    `${slug} must lead to the next story, wrapping after the last`);
  assert.ok(story.includes(`src="/illustrations/${slug}.svg"`));
  assert.ok(!/\bv\d+\.\d+/.test(story), `${slug} must not publish a fixed version badge`);
  if (slug === 'handspike') {
    assert.doesNotMatch(story, /github\.com\/dbtlr\/handspike/i);
  } else {
    const repo = slug === 'norn' ? 'norn-next' : slug;
    assert.ok(story.includes(`href="https://github.com/dbtlr/${repo}"`), slug);
  }
}
assert.match(await read('projects/mimir/index.html'), /progressive disclosure/i);
assert.match(await read('projects/loomcli/index.html'), /mimir overview \| jq/);
assert.match(await read('projects/heimdall/index.html'), /model list prices/);

const hugi = await read('projects/hugi/index.html');
assert.match(hugi, /<table\b/, 'Hugi needs a text equivalent for the chart');
assert.equal((hugi.match(/<tr\b/g) ?? []).length, 11, 'Five attempts with two jobs each plus headings');
assert.equal((hugi.match(/<td[^>]*>Canceled<\/td>/g) ?? []).length, 3);
assert.match(hugi, /1522/, 'The longest wait must include all 25 minutes and 22 seconds');

console.log('Verified the homepage, shelf, search, story loop, Hugi timings and legacy links.');
