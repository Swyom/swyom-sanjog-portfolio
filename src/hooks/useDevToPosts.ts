import { type RefObject, useEffect, useState } from 'react';
import { STATIC_DEVTO_POSTS } from '../data/devtoPosts';
import { DEVTO_USERNAME } from '../data/portfolioData';
import type { BlogPost } from '../types';

interface DevToArticle {
  id: number;
  title: string;
  description: string | null;
  url: string;
  published_at: string;
  reading_time_minutes: number;
  tag_list: string[];
}

type PostsState = { status: 'loading' | 'error' } | { status: 'ready'; posts: BlogPost[] };

const formatDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const toPost = (article: DevToArticle): BlogPost => ({
  id: article.id,
  title: article.title,
  excerpt: article.description ?? '',
  date: formatDate.format(new Date(article.published_at)),
  readTime: `${article.reading_time_minutes} min read`,
  tags: article.tag_list.slice(0, 2),
  url: URL.canParse(article.url) ? article.url : null,
});

/**
 * Starts immediately with the verified DEV.to snapshot so prerendered HTML contains real
 * article links and avoids layout shift; refreshes silently once scrolled near.
 */
export const useDevToPosts = (ref: RefObject<HTMLElement | null>, limit: number): PostsState => {
  const [state, setState] = useState<PostsState>({
    status: 'ready',
    posts: STATIC_DEVTO_POSTS.slice(0, limit),
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const controller = new AbortController();

    const load = async () => {
      try {
        const res = await fetch(`https://dev.to/api/articles?username=${DEVTO_USERNAME}&per_page=${limit}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const articles: DevToArticle[] = await res.json();
        if (articles.length > 0) {
          setState({ status: 'ready', posts: articles.map(toPost) });
        }
      } catch {
        // Keep the prerendered snapshot visible if offline or rate-limited.
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void load();
      },
      { rootMargin: '800px 0px' }
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, [ref, limit]);

  return state;
};
