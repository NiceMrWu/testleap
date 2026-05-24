import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { CATEGORIES, type CategorySlug } from './constants';

export interface PostFrontMatter {
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  cover?: string;
  author?: string;
}

export interface Post {
  slug: string;
  category: CategorySlug;
  frontMatter: PostFrontMatter;
  readingTime: number;
  content: string;
}

export function getAllPosts(): Post[] {
  const posts: Post[] = [];

  for (const cat of Object.keys(CATEGORIES) as CategorySlug[]) {
    const dir = path.join(process.cwd(), 'content', cat);
    if (!fs.existsSync(dir)) continue;

    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
    for (const file of files) {
      const raw = fs.readFileSync(path.join(dir, file), 'utf-8');
      const { data, content } = matter(raw);
      const charCount = content.replace(/\s/g, '').length;
      posts.push({
        slug: file.replace(/\.md$/, ''),
        category: cat,
        frontMatter: {
          title: data.title || '',
          date: data.date || '',
          excerpt: data.excerpt || '',
          tags: data.tags || [],
          cover: data.cover,
          author: data.author || '测跃',
        },
        readingTime: Math.max(1, Math.ceil(charCount / 300)),
        content,
      });
    }
  }

  return posts.sort(
    (a, b) => new Date(b.frontMatter.date).getTime() - new Date(a.frontMatter.date).getTime()
  );
}

export function getPostsByCategory(category: CategorySlug): Post[] {
  return getAllPosts().filter((p) => p.category === category);
}

export function getPostBySlug(category: CategorySlug, slug: string): Post | null {
  const filePath = path.join(process.cwd(), 'content', category, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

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
      cover: data.cover,
      author: data.author || '测跃',
    },
    readingTime: Math.max(1, Math.ceil(charCount / 300)),
    content,
  };
}

export function getRelatedPosts(post: Post, count: number = 3): Post[] {
  return getPostsByCategory(post.category)
    .filter((p) => p.slug !== post.slug)
    .slice(0, count);
}

export function getAllSlugs(): { category: CategorySlug; slug: string }[] {
  const slugs: { category: CategorySlug; slug: string }[] = [];
  for (const cat of Object.keys(CATEGORIES) as CategorySlug[]) {
    const posts = getPostsByCategory(cat);
    for (const post of posts) {
      slugs.push({ category: cat, slug: post.slug });
    }
  }
  return slugs;
}
