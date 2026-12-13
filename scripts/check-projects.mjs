import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../dist/', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const current = ['heimdall', 'handspike', 'odin', 'mimir', 'loomcli', 'hugi', 'muninn', 'norn', 'skald'];
const featuredSlugs = ['mimir', 'loomcli', 'heimdall'];
const pathFor = (slug) => `/projects/${slug}/`;
const search = JSON.parse(await read('search.json'));
const projects = search.filter((item) => item.type === 'project');
assert.deepEqual(projects.map((item) => item.href), current.map(pathFor),
  'Search must list only the current stories in shelf order');
assert.deepEqual(projects.map((item) => item.title),
  ['Heimdall', 'Handspike', 'Odin', 'Mimir', 'Loom', 'Hugi', 'Muninn', 'Norn', 'Skald']);
assert.deepEqual(projects.map((item) => item.icon), current.map((slug) => `/illustrations/${slug}.svg`),
  'Search should show the same illustrations as the tool shelf');
for (const project of projects) {
  assert.ok(project.sub.endsWith(' · ' + project.short),
    `${project.title} needs its full searchable subtitle and a short display label`);
}
assert.ok(search.some((item) => item.type === 'page' && item.href === '/writing/'),
  'Writing must be findable even before the first post');
const writing = await read('writing/index.html');
const posts = search.filter((item) => item.type === 'post');
if (!posts.length) assert.match(writing, /No posts yet/);
for (const post of posts) {
  assert.ok(writing.includes(`href="${post.href}"`), `Missing writing link for ${post.href}`);
  assert.ok((await read(post.href.slice(1) + 'index.html')).includes('href="/writing/"'));
}
const missing = await read('404.html');
assert.match(missing, /href="\/"[^>]*>\s*Back home/);
assert.match(missing, /Search the site/);
assert.match(missing, /href="\/writing\/"/);

const saga = await read('projects/saga/index.html');
assert.match(saga, /Retired/);
assert.match(saga, /no longer under development/);
assert.ok(!saga.includes('code-file'), 'The retirement page must not offer a terminal demo');

function storyLinks(html) {
  return [...html.matchAll(/<a\b[^>]*\bhref="(\/projects\/[^/"]+\/)"/g)].map((match) => match[1]);
}

for (const [page, expected] of [
  ['index.html', featuredSlugs],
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
const about = await read('about/index.html');
assert.ok(!about.includes(pathFor('saga')));
assert.deepEqual(storyLinks(about), [pathFor('mimir')]);
for (const destination of ['mailto:hi@dbtlr.com', 'https://github.com/dbtlr', 'https://linkedin.com/in/drewbutler']) {
  assert.ok(about.includes(`href="${destination}"`), `Missing About contact ${destination}`);
}
assert.match(about, /src="\/portrait.jpg"/);
assert.match(about, /src="\/illustrations\/brooklyn.svg"/);
assert.match(about, /aria-label="Search"/);
assert.match(await read('projects/artifacts/index.html'), /url=\/projects\/muninn\//i);

const home = await read('index.html');
assert.match(home, /<h2\b[^>]*>Tools I built<\/h2>/);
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
const steps = {
  heimdall: ['Machines', 'Agent spend'],
  handspike: ['Plan', 'Apply', 'Verify'],
  odin: ['Deploy', 'Investigate', 'Plan'],
  mimir: ['Project', 'Task', 'Evidence'],
  loomcli: ['Table', 'Help', 'Mimir', 'Pipe'],
  hugi: ['Hosted jobs', 'Local run'],
  muninn: ['Gallery', 'Home', 'Story', 'Shelf'],
  norn: ['All notes', 'Articles'],
  skald: ['Staged diff', 'Suggestions', 'With context'],
};

const imageCounts = { heimdall: 2, mimir: 1, muninn: 4 };
for (const [slug, labels] of Object.entries(steps)) {
  const story = await read(`projects/${slug}/index.html`);
  const controls = [...story.matchAll(/<button\b[^>]*\bdata-step\b[^>]*>([^<]+)<\/button>/g)];
  assert.deepEqual(controls.map(([, label]) => label), labels, `${slug} needs its preview controls`);
  const targets = controls.map(([button]) => button.match(/aria-controls="([^"]+)"/)?.[1]);
  assert.equal(new Set(targets).size, labels.length);
  for (const id of targets) {
    assert.ok(id && story.includes(`id="${id}"`), `${slug} missing preview panel ${id}`);
  }
  const selected = controls.filter(([button]) => button.includes('aria-pressed="true"'));
  assert.equal(selected.length, 1, `${slug} needs one initial example`);
  const images = [...story.matchAll(/<img\b[^>]*\bsrc="(\/previews\/[^"]+)"/g)];
  assert.equal(images.length, imageCounts[slug] ?? 0, slug);
  for (const [, src] of images) {
    const bytes = await readFile(new URL(src.slice(1), root));
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', src);
  }
}

const loom = await read('projects/loomcli/index.html');
assert.match(loom, /mimir overview -s AUR \| jq/);
assert.match(loom, /textstat --help/);
assert.match(loom, /<span[^>]*class="[^"]*highlight[^"]*"[^>]*>total<\/span>/, 'Loom highlights its total');
assert.match(loom, /<span[^>]*class="[^"]*italic[^"]*"[^>]*>\[options\]<\/span>/);
assert.match(loom, /AUR-11\s+AUR-28/, 'The pipe returns only the ready IDs');
assert.match(loom, /▶ in_progress/, 'The terminal displays the real status glyph');
assert.match(await read('projects/heimdall/index.html'), /model list prices/);

const hugi = await read('projects/hugi/index.html');
assert.match(hugi, /<table\b/, 'Hugi needs a text equivalent for the chart');
assert.equal((hugi.match(/<tr\b/g) ?? []).length, 11, 'Five attempts with two jobs each plus headings');
assert.equal((hugi.match(/<td[^>]*>Canceled<\/td>/g) ?? []).length, 3);
assert.match(hugi, /1522/, 'The longest wait must include all 25 minutes and 22 seconds');

console.log('Verified About, Writing, 404 links, project navigation, search, previews, Hugi timings and legacy links.');
