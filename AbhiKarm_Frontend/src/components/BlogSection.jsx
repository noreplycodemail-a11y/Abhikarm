import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Clock, X } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';

export default function BlogSection({ onModalToggle }) {
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    onModalToggle?.(Boolean(activePost));
    if (!activePost) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePost, onModalToggle]);

  return (
    <section id="blog" className="border-t border-[#E2DFD7] bg-white py-20 md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
              <span className="h-[1px] w-7 bg-[#B4834E]" />
              <span>From The Studio</span>
            </div>
            <h2 className="font-display text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[#0B0F17]">
              Latest Blogs &amp; Articles
            </h2>
          </div>

          <span className="font-mono text-xs tracking-[0.1em] uppercase text-[#5A606D]">
            Design · Vastu · Sustainability
          </span>
        </motion.div>

        {/* 4-Column Minimal Editorial Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BLOG_POSTS.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActivePost(post)}
              data-cursor="READ"
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E2DFD7] bg-[#F7F6F2]/60 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#B4834E]/60 hover:bg-white hover:shadow-lg cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#E8E5DC]">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#0B0F17]/75 px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] uppercase text-[#F0CFA4] backdrop-blur-sm">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1.5">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-[#5A606D]">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-[#B4834E]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="mt-2 line-clamp-2 text-base font-semibold leading-snug tracking-[-0.01em] text-[#0B0F17] transition-colors group-hover:text-[#8E6234]">
                    {post.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5A606D]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E2DFD7] pt-3 text-[11px] font-medium tracking-[0.06em] uppercase text-[#8E6234]">
                  <span>Read Article</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Centered Editorial Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#0B0F17]/75 p-4 backdrop-blur-sm md:p-8"
          >
            <motion.article
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-xl border border-[#E2DFD7] bg-[#F7F6F2] text-[#0B0F17] shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E2DFD7] bg-[#F7F6F2]/95 px-6 py-4 backdrop-blur-md">
                <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#8E6234]">
                  <span>{activePost.category}</span>
                  <span>·</span>
                  <span className="text-[#5A606D]">{activePost.readTime}</span>
                </div>
                <button
                  type="button"
                  aria-label="Close article"
                  onClick={() => setActivePost(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2DFD7] transition-colors hover:bg-[#0B0F17] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 md:p-9">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#ECEAE4]">
                  <img
                    src={activePost.image}
                    alt={activePost.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-5 text-xs text-[#5A606D]">
                  {activePost.date} · By {activePost.author}
                </div>

                <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.02em] md:text-3xl">
                  {activePost.title}
                </h2>

                <div className="mt-5 space-y-4 text-sm md:text-base leading-relaxed text-[#2E3440]">
                  {activePost.content.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {activePost.takeaways?.length > 0 && (
                  <div className="mt-7 rounded-xl border border-[#E2DFD7] bg-white p-5">
                    <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8E6234]">
                      Key Takeaways
                    </span>
                    <ul className="mt-3 space-y-2 text-sm text-[#2E3440]">
                      {activePost.takeaways.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4834E]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
