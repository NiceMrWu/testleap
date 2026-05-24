import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { CATEGORIES, type CategorySlug } from './constants';

export interface PostFrontMatter {
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  cover: string | null;
  author?: string;
}

export interface Post {
  slug: string;
  category: CategorySlug;
  frontMatter: PostFrontMatter;
  readingTime: number;
  content: string;
}

function parsePostFile(filePath: string, category: CategorySlug, slug: string): Post | null {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(raw);
    const charCount = content.replace(/\s/g, '').length;

    return {
      slug,
      category,
      frontMatter: {
        title: data.title || '',
        date: data.date || '',
        excerpt: data.excerpt || '',
        tags: data.tags || [],
        cover: data.cover ?? null,
        author: data.author || '测跃',
      },
      readingTime: Math.max(1, Math.ceil(charCount / 300)),
      content,
    };
  } catch (e) {
    console.warn(`Skipping malformed file: ${filePath}`, e instanceof Error ? e.message : e);
    return null;
  }
}

function sortByDate(a: Post, b: Post): number {
  const dateA = new Date(a.frontMatter.date).getTime();
  const dateB = new Date(b.frontMatter.date).getTime();
  return (isNaN(dateB) ? 0 : dateB) - (isNaN(dateA) ? 0 : dateA);
}

let _cachedPosts: Post[] | null = null;

export function getAllPosts(): Post[] {
  if (_cachedPosts) return _cachedPosts;

  const posts: Post[] = [];

  for (const cat of Object.keys(CATEGORIES) as CategorySlug[]) {
    const dir = path.join(process.cwd(), 'content', cat);
    if (!fs.existsSync(dir)) continue;

    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
    for (const file of files) {
      const slug = file.replace(/\.md$/, '');
      const parsed = parsePostFile(path.join(dir, file), cat, slug);
      if (parsed) posts.push(parsed);
    }
  }

  _cachedPosts = posts.sort(sortByDate);
  return _cachedPosts;
}

export function getPostsByCategory(category: CategorySlug): Post[] {
  return getAllPosts().filter((p) => p.category === category);
}

export function getPostBySlug(category: CategorySlug, slug: string): Post | null {
  const filePath = path.join(process.cwd(), 'content', category, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  return parsePostFile(filePath, category, slug);
}

export function getRelatedPosts(post: Post, count: number = 3): Post[] {
  return getPostsByCategory(post.category)
    .filter((p) => p.slug !== post.slug)
    .slice(0, count);
}

export function getAllSlugs(): { category: CategorySlug; slug: string }[] {
  return getAllPosts().map((p) => ({ category: p.category, slug: p.slug }));
}
