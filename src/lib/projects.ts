import { getCollection } from 'astro:content';

export async function currentProjects() {
  const projects = await getCollection('projects', ({ data }) => data.status !== 'retired');
  return projects.sort((a, b) => a.data.order - b.data.order);
}
