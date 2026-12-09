import { useState } from 'react';
import { BLOG_POSTS } from '../data/blogData';

function BlogsPage({ onOpenContact }) {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
        <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-[1fr_0.6fr] md:items-end">
          <div>
            <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              Notes from the studio
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5vw,5rem)] leading-[0.98] tracking-[-0.045em]">
              Ideas for better
              <span className="block text-[#8E6234]">ways to live and build.</span>
            </h1>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-[#5A606D] md:justify-self-end md:text-lg">
            Thoughts on architecture, materials, climate, and the places we create together.
          </p>
        </div>

        {selectedPost ? (
          <article className="border-t border-[#D8D6D1] pt-8">
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              className="mb-8 font-mono text-[10px] tracking-[0.12em] text-[#8E6234] uppercase hover:text-[#0B0F17]"
            >
              <span aria-hidden="true">←</span> Back to journal
            </button>
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
              <div className="overflow-hidden bg-[#D8D6D1]">
                <img
                  src={selectedPost.image}
                  alt=""
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] tracking-[0.12em] text-[#8E6234] uppercase">
                  <span>{selectedPost.category}</span>
                  <span>{selectedPost.date}</span>
                  <span>{selectedPost.readTime}</span>
                </div>
                <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.03em] md:text-4xl">
                  {selectedPost.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#5A606D]">{selectedPost.excerpt}</p>
                <p className="mt-6 font-mono text-[10px] tracking-[0.1em] text-[#6A707A] uppercase">
                  By {selectedPost.author}
                </p>
              </div>
            </div>

            <div className="mx-auto mt-10 grid max-w-4xl gap-10 md:grid-cols-[1fr_0.65fr] md:mt-16">
              <div className="space-y-5 text-base leading-[1.85] text-[#424852]">
                {selectedPost.content.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <aside className="h-fit border-l-2 border-[#B4834E] bg-white p-6 md:p-7">
                <h3 className="font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                  Key takeaways
                </h3>
                <ul className="mt-5 space-y-4">
                  {selectedPost.takeaways.map((takeaway) => (
                    <li key={takeaway} className="flex gap-3 text-sm leading-relaxed text-[#424852]">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4834E]" />
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </article>
        ) : (
          <div className="grid gap-x-5 gap-y-10 border-t border-[#D8D6D1] pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => setSelectedPost(post)}
                className="group text-left"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#D8D6D1]">
                  <img
                    src={post.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] tracking-[0.12em] text-[#8E6234] uppercase">
                  <span>{post.category}</span>
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl leading-snug tracking-[-0.02em] transition-colors group-hover:text-[#8E6234]">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5A606D]">{post.excerpt}</p>
                <span className="mt-5 inline-block border-b border-[#B4834E] pb-1 text-sm text-[#0B0F17]">
                  Read article <span aria-hidden="true">→</span>
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-[#D8D6D1] pt-8">
          <p className="max-w-2xl text-sm leading-relaxed text-[#5A606D] md:text-base">
            Have a question about a project or design idea? We’re always happy to talk.
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="bg-[#0B0F17] px-5 py-3 font-mono text-xs tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#B4834E]"
          >
            Contact the studio
          </button>
        </div>
      </section>
    </main>
  );
}

export default BlogsPage;
