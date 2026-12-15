import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogData';

function BlogsPage({ onOpenContact }) {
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

        <div className="grid gap-x-5 gap-y-10 border-t border-[#D8D6D1] pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.id}
              to={`/blogs/${post.id}`}
              className="group block text-left"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#D8D6D1]">
                <img
                  src={post.image}
                  alt={post.title}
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
            </Link>
          ))}
        </div>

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
