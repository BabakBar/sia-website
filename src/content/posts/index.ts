import type { Post } from '@/types';

const publishedPosts: Post[] = [
  {
    slug: 'how-i-run-this-website',
    title: 'How I run this website',
    description: 'How I host and deploy this personal site as static HTML on my own Hetzner VPS with Coolify, Cloudflare, and nginx.',
    publishedAt: '2026-12-05',
    readTime: '1 min read',
    component: () => import('./how-i-run-this-website.mdx'),
  },
];

// A fresh checkout can build without the Git-ignored preview registry.
const previewPosts = import.meta.env?.DEV && import.meta.env.MODE === 'blog-preview'
  ? import.meta.glob<Post[]>('./preview.local/posts.ts', { eager: true, import: 'default' })[
      './preview.local/posts.ts'
    ] ?? []
  : [];

export const posts: Post[] = [...publishedPosts, ...previewPosts];
