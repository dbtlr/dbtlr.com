import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../dist/', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const current = ['heimdall', 'handspike', 'odin', 'mimir', 'loomcli', 'hugi', 'muninn', 'norn', 'skald', 'modgud'];
const featuredSlugs = ['mimir', 'loomcli', 'heimdall'];
const pathFor = (slug) => `/projects/${slug}/`;
const search = JSON.parse(await read('search.json'));
const projects = search.filter((item) => item.type === 'project');
assert.deepEqual(projects.map((item) => item.href), current.map(pathFor),
  'Search must list only the current stories in shelf order');
assert.deepEqual(projects.map((item) => item.title),
  ['Heimdall', 'Handspike', 'Odin', 'Mimir', 'Loom', 'Hugi', 'Muninn', 'Norn', 'Skald', 'Modgud']);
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

function squareSize(tag) {
  const width = Number(tag.match(/\swidth="(\d+)"/)?.[1]);
  const height = Number(tag.match(/\sheight="(\d+)"/)?.[1]);
  return width > 0 && width === height ? width : undefined;
}

function checkIllustration(html, slug) {
  const image = html.match(/<img\b[^>]*>/g)?.find(tag => tag.includes(`src="/illustrations/${slug}.svg"`));
  assert.ok(image, `Missing illustration for ${slug}`);
  assert.match(image, /\balt=""/);
  assert.ok(squareSize(image), `${slug} must reserve a square before the image loads`);
}

async function checkIconMasters(slug) {
  const directory = new URL(`../icons/${slug}/`, import.meta.url);
  const svg = async name => (await readFile(new URL(name, directory), 'utf8')).match(/<svg\b[^>]*>/)?.[0];
  assert.match(await svg('app.svg'), /viewBox="0 0 160 160"/, `${slug} app tile`);
  for (const size of [16, 32]) {
    const tile = await svg(`favicon-${size}.svg`);
    assert.match(tile, /viewBox="0 0 16 16"/, `${slug} favicon grid`);
    assert.equal(squareSize(tile), size,
      `${slug} favicon must display at ${size}px without resizing`);
  }
}

for (const [page, expected] of [
  ['index.html', featuredSlugs],
  ['projects/index.html', current],
]) {
  const html = await read(page);
  assert.deepEqual(storyLinks(html), expected.map(pathFor), page);
  for (const slug of expected) {
    checkIllustration(html, slug);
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
  checkIllustration(story, slug);
  const card = `https://dbtlr.com/share/${slug}.png`;
  for (const key of ['og:image', 'twitter:image']) {
    assert.ok(story.includes(`"${key}" content="${card}"`), `${slug} needs an absolute ${key}`);
  }
  assert.match(story, /name="twitter:card" content="summary_large_image"/);
  assert.ok(story.includes(`property="og:url" content="https://dbtlr.com${pathFor(slug)}"`));
  const png = await readFile(new URL(`share/${slug}.png`, root));
  assert.equal(png.toString('hex', 0, 8), '89504e470d0a1a0a');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], card);
  const scene = `/scenes/${slug}.svg`;
  assert.ok(story.includes(`src="${scene}"`), `Missing scene for ${slug}`);
  assert.match(await read(scene.slice(1)), /<svg\b/);
  const related = storyLinks(story.match(/<article\b.*?<\/article>/s)[0]);
  assert.ok(related.some(href => href !== pathFor(slug)), `No related story for ${slug}`);
  for (const href of related) assert.ok(current.some(id => pathFor(id) === href), href);
  assert.match(await read(`illustrations/${slug}.svg`), /<svg\b[^>]*viewBox="0 0 160 160"/);
  await checkIconMasters(slug);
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
  heimdall: ['Machines', 'Fleet check', 'Agent runs'],
  handspike: ['Plan', 'Apply', 'Verify'],
  odin: ['Two projects', 'On my phone', 'Planned'],
  mimir: ['Project', 'Task', 'Evidence', 'Decision'],
  loomcli: ['Table', 'Record', 'Pipe'],
  hugi: ['Hosted jobs', 'Local run'],
  muninn: ['Gallery', 'Home', 'Story', 'Shelf'],
  norn: ['Count', 'Find', 'Preview'],
  skald: ['Staged diff', 'Suggestions', 'With context', 'Pull request'],
};

const imageCounts = { heimdall: 2, mimir: 2, muninn: 4 };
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
assert.doesNotMatch(loom, /jsonkit|textstat/, 'Loom tells its story without the old app demos');
assert.match(loom, /<input\b[^>]*type="checkbox"[^>]*checked/, 'Color starts enabled without JavaScript');
const loomText = loom.replace(/<[^>]+>/g, '').replaceAll('&#39;', "'");
assert.match(loomText, /✓\s+698 documents pass\s+⚠\s+71 warnings\s+✗\s+11 errors/);
assert.match(loomText, /AUR-25\s+▶ in_progress[\s\S]+mimir get AUR-25[\s\S]+jq -r '\.title'\s+Fix crash on cold start/);
assert.match(loom, /<blockquote\b[^>]*>.*Use Loom to create.*<\/blockquote>/s);
for (const flags of ['--col deps,tags', '--col deps --col tags']) {
  assert.ok(loom.includes(`<code>${flags}</code>`), `Missing copyable option example: ${flags}`);
}
assert.match(await read('projects/heimdall/index.html'), /model list prices/);

const hugi = await read('projects/hugi/index.html');
assert.match(hugi, /<table\b/, 'Hugi needs a text equivalent for the chart');
assert.equal((hugi.match(/<tr\b/g) ?? []).length, 11, 'Five attempts with two jobs each plus headings');
assert.equal((hugi.match(/<td[^>]*>Canceled<\/td>/g) ?? []).length, 3);
assert.match(hugi, /1522/, 'The longest wait must include all 25 minutes and 22 seconds');

const norn = await read('projects/norn/index.html');
const modgud = await read('projects/modgud/index.html');
for (const story of [norn, modgud]) assert.match(story, /Claude app on my phone/);
assert.ok(storyLinks(norn).includes(pathFor('modgud')));
assert.ok(storyLinks(modgud).includes(pathFor('norn')));
assert.match(norn, /articles\/night-trains\.md/);
assert.match(norn, /Nothing written/);

console.log('Verified About, Writing, 404 links, project navigation, scenes, sharing images, search, previews, Hugi timings and legacy links.');
