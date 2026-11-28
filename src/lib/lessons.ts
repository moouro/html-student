import { getCollection, render } from 'astro:content';
import type { SearchItem } from '../components/layout/SearchDialog.astro';

export async function getOrderedLessons() {
  const entries = await getCollection('lessons');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function buildSearchItems(): Promise<SearchItem[]> {
  const lessons = await getOrderedLessons();
  const items: SearchItem[] = [];

  for (const lesson of lessons) {
    const { headings } = await render(lesson);
    items.push({
      slug: lesson.id,
      order: lesson.data.order,
      title: lesson.data.title,
      description: lesson.data.description,
      tags: lesson.data.tags,
      keywords: lesson.data.keywords,
      headings: headings.map((h) => h.text),
    });
  }

  return items;
}
