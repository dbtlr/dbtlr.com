import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { currentProjects } from '../lib/projects';

// Build-time search index for the ⌘K palette (fetched by src/scripts/search.js).
// Order matters: the palette groups rows under Writing / Tool shelf / Pages headers
// by type transitions.
export const GET: APIRoute = async () => {
  const projects = await currentProjects();
  const posts = (await getCollection('writing')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const items = [
    ...posts.map((p) => ({
      type: 'post',
      title: p.data.title,
      sub: `${p.data.tag} · ${p.data.blurb}`,
      href: `/writing/${p.id}/`,
    })),
    ...projects.map((p) => ({
      type: 'project',
      title: p.data.name,
      sub: `${p.data.lang} · ${p.data.short}`,
      short: p.data.short,
      icon: p.data.icon,
      href: `/projects/${p.id}/`,
    })),
    { type: 'page', title: 'Home', sub: 'Drew Butler', href: '/' },
    { type: 'page', title: 'Tool shelf', sub: 'All projects', href: '/projects/' },
    { type: 'page', title: 'Writing', sub: 'Notes on software', href: '/writing/' },
    { type: 'page', title: 'About', sub: 'About Drew', href: '/about/' },
  ];

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json' },
  });
};
