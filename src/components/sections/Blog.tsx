import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DEVTO_URL } from '../../data/portfolioData';
import { useDevToPosts } from '../../hooks/useDevToPosts';
import type { BlogPost } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';

const POST_LIMIT = 6;

const PostRow = ({ post }: { post: BlogPost }) => {
  const content = (
    <>
      <span className="text-sm text-mute md:pt-1.5">
        {post.date}, {post.readTime}
      </span>
      <span>
        <span className="block text-lg leading-snug font-semibold text-balance transition-colors duration-300 group-hover:text-brand sm:text-xl">
          {post.title}
        </span>
        <span className="mt-1.5 line-clamp-2 text-mute">{post.excerpt}</span>
        {post.tags.length > 0 && <span className="mt-2 block text-sm">{post.tags.map((tag) => `#${tag}`).join('  ')}</span>}
      </span>
      {post.url && (
        <ArrowUpRight
          className="absolute top-6 right-0 size-5 text-mute transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (!post.url) return <div className="post-row">{content}</div>;
  return (
    <a href={post.url} target="_blank" rel="noopener noreferrer" className="post-row group">
      {content}
    </a>
  );
};

export const Blog = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const state = useDevToPosts(sectionRef, POST_LIMIT);

  return (
    <section id="blog" ref={sectionRef} className="section">
      <div className="container-page">
        <SectionHeading
          title="Latest articles"
          aside={
            <a className="link group" href={DEVTO_URL} target="_blank" rel="noopener noreferrer">
              View more on DEV.to
              <ArrowUpRight className="link-arrow" aria-hidden="true" />
            </a>
          }
        >
          Notes on React Native and web development, published on DEV.to.
        </SectionHeading>

        <div className="reveal">
          {state.status === 'loading' && (
            <>
              <div role="status" className="border-b border-line">
                <span className="sr-only">Loading articles</span>
                {Array.from({ length: POST_LIMIT }, (_, index) => (
                  <div key={index} className="post-row" aria-hidden="true">
                    <div className="h-5 w-32 rounded bg-graphite" />
                    <div className="h-6 w-4/5 rounded bg-graphite" />
                  </div>
                ))}
              </div>
              <noscript>
                <p className="border-b border-line py-6 text-mute">
                  JavaScript is disabled. Read P. Swyom Sanjog’s latest React Native and web development articles directly on{' '}
                  <a className="text-brand underline underline-offset-4" href={DEVTO_URL} target="_blank" rel="noopener noreferrer">
                    DEV.to
                  </a>
                  .
                </p>
              </noscript>
            </>
          )}

          {state.status === 'error' && (
            <p role="status" className="border-y border-line py-10 text-mute">
              Articles couldn’t be loaded right now. You can{' '}
              <a className="text-brand underline underline-offset-4" href={DEVTO_URL} target="_blank" rel="noopener noreferrer">
                read them on DEV.to
              </a>
              .
            </p>
          )}

          {state.status === 'ready' && state.posts.length === 0 && (
            <p className="border-y border-line py-10 text-mute">No articles published yet.</p>
          )}

          {state.status === 'ready' && state.posts.length > 0 && (
            <ul className="border-b border-line">
              {state.posts.map((post) => (
                <li key={post.id}>
                  <PostRow post={post} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};
