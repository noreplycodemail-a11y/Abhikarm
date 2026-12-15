import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Expand,
  UserCheck,
  X,
} from 'lucide-react';
import { BLOG_POSTS } from '../../data/blogData';

export default function BlogDetailPage({ onOpenContact }) {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((item) => item.id === slug);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setLightboxOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  if (!post) {
    return <Navigate to="/blogs" replace />;
  }

  const relatedPosts = BLOG_POSTS.filter((item) => item.id !== post.id).slice(0, 3);

  return (
    <main className="bg-[#F7F6F2] pb-20 text-[#0B0F17] md:pb-28">
      {/* Header */}
      <section className="border-b border-[#E2DFD7] pt-28 md:pt-32">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#5A606D] uppercase transition-colors hover:text-[#8E6234]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to journal
            </Link>
            <Link
              to="/#blog"
              className="font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase hover:underline"
            >
              Ideas &amp; Inspiration
            </Link>
          </div>

          <div className="grid items-end gap-8 pb-10 lg:grid-cols-[1.35fr_0.65fr] md:pb-14">
            <div>
              <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
                {post.category} · {post.date}
              </p>
              <h1 className="max-w-5xl font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.04em]">
                {post.title}
              </h1>
            </div>
            <p className="text-base leading-relaxed text-[#5A606D] md:text-lg lg:text-right">
              {post.excerpt}
            </p>
          </div>
        </div>
      </section>

      {/* Hero Split Plate */}
      <section className="mx-auto max-w-[1380px] px-5 pt-7 md:px-10 md:pt-10">
        <div className="grid overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white lg:grid-cols-[1.55fr_0.45fr]">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="group relative aspect-[16/10] w-full overflow-hidden bg-[#E4E1D9] text-left cursor-pointer lg:h-full lg:min-h-[440px]"
          >
            <img
              src={post.image}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0B0F17]/80 px-4 py-2 font-mono text-[10px] tracking-[0.14em] text-white uppercase backdrop-blur-sm transition-colors group-hover:bg-[#B4834E]">
              <Expand className="h-3.5 w-3.5" />
              View Full Plate
            </span>
          </button>

          <div className="grid grid-cols-2 border-t border-[#E2DFD7] lg:grid-cols-1 lg:grid-rows-4 lg:border-t-0 lg:border-l">
            {[
              ['Discipline', post.category],
              ['Published', post.date],
              ['Reading Time', post.readTime],
              ['Author', post.author],
            ].map(([label, value], idx) => (
              <div
                key={label}
                className={`flex flex-col justify-center border-[#E2DFD7] p-5 md:p-7 ${
                  idx < 2 ? 'border-b' : 'lg:border-b'
                } ${idx % 2 === 0 ? 'border-r lg:border-r-0' : ''} ${
                  idx === 3 ? 'lg:border-b-0' : ''
                }`}
              >
                <p className="font-mono text-[9px] tracking-[0.14em] text-[#8E6234] uppercase">
                  {label}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug md:text-base">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Metadata Strip */}
      <section className="mt-10 border-y border-[#E2DFD7] bg-white md:mt-14">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 divide-y divide-[#E2DFD7] px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x md:px-10">
          {[
            [BookOpen, post.category, 'Practice Focus'],
            [Calendar, post.date, 'Studio Journal'],
            [Clock, post.readTime, 'Editorial Length'],
            [UserCheck, post.author, 'Written By'],
          ].map(([Icon, value, label], idx) => (
            <div
              key={label}
              className={`flex items-center gap-4 py-6 sm:px-6 lg:py-7 lg:px-7 lg:first:pl-0 lg:last:pr-0 ${
                idx < 2 ? 'sm:border-b sm:border-[#E2DFD7] lg:border-b-0' : ''
              } ${idx % 2 === 0 ? 'sm:border-r sm:border-[#E2DFD7] lg:border-r-0 sm:pl-0' : 'sm:pr-0'}`}
            >
              <Icon className="h-5 w-5 shrink-0 text-[#8E6234]" />
              <div>
                <p className="font-display text-lg md:text-xl">{value}</p>
                <p className="mt-1 font-mono text-[9px] tracking-[0.12em] text-[#5A606D] uppercase">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Essay & Key Takeaways */}
      <section className="mx-auto max-w-[1380px] px-5 py-14 md:px-10 md:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <article className="rounded-2xl border border-[#E2DFD7] bg-white p-6 md:p-10 lg:col-span-8">
            <div className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              <span className="h-[1px] w-7 bg-[#B4834E]" />
              <span>Architectural Essay</span>
            </div>

            <div className="space-y-6 text-base leading-[1.85] text-[#2E3440] md:text-[1.08rem]">
              {post.content.map((para, idx) => (
                <p
                  key={para}
                  className={
                    idx === 0
                      ? 'font-display text-xl leading-[1.55] text-[#0B0F17] md:text-2xl'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>
          </article>

          {post.takeaways?.length > 0 && (
            <aside className="rounded-2xl border border-[#E2DFD7] bg-white p-6 md:p-8 lg:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">
                Studio Principles
              </p>
              <h2 className="mt-2 font-display text-2xl text-[#0B0F17] md:text-3xl">
                Key Takeaways
              </h2>

              <div className="mt-6 divide-y divide-[#E2DFD7] border-t border-[#E2DFD7]">
                {post.takeaways.map((item, idx) => (
                  <div key={item} className="flex gap-4 py-4 last:pb-0">
                    <span className="font-mono text-[11px] font-medium text-[#8E6234]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm leading-relaxed text-[#424852]">{item}</p>
                  </div>
                ))}
              </div>
            </aside>
          )}
        </div>
      </section>

      {/* More Journal Articles */}
      <section className="border-t border-[#E2DFD7] bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#E2DFD7] pb-5">
            <div>
              <p className="mb-2 font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">
                Continue Reading
              </p>
              <h2 className="font-display text-2xl md:text-4xl">More Ideas &amp; Inspiration</h2>
            </div>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#0B0F17] uppercase hover:text-[#8E6234]"
            >
              All Journal Notes <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((item) => (
              <Link
                key={item.id}
                to={`/blogs/${item.id}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E2DFD7] bg-[#F7F6F2] transition-colors hover:border-[#B4834E]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E4E1D9]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 bg-[#0B0F17]/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                    {item.readTime}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                      {item.category} · {item.date}
                    </p>
                    <h3 className="mt-2 line-clamp-2 font-display text-xl text-[#0B0F17] transition-colors group-hover:text-[#8E6234]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#0B0F17] uppercase group-hover:text-[#8E6234]">
                    Read Article <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Commission CTA */}
      <section className="mx-auto max-w-[1380px] px-5 pt-14 md:px-10 md:pt-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#B4834E] p-7 text-white md:flex-row md:items-center md:p-10">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/75">
              Abhikarm Design Journal
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl md:text-5xl">
              Have a site, home, or campus idea you’d like to explore?
            </h2>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3.5 font-mono text-xs tracking-[0.12em] uppercase text-white transition-colors hover:bg-white hover:text-[#0B0F17]"
            >
              Explore Work
            </Link>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B0F17] px-6 py-3.5 font-mono text-xs tracking-[0.12em] uppercase text-white transition-colors hover:bg-white hover:text-[#0B0F17] cursor-pointer"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Image Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#070A10]/92 p-4 backdrop-blur-sm md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={post.title}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-6xl border border-white/15 bg-[#0B0F17] p-3 md:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                <p className="font-mono text-[11px] tracking-[0.14em] text-white/90 uppercase">
                  {post.title}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center border border-white/20 text-white transition-colors hover:bg-[#B4834E] cursor-pointer"
                  aria-label="Close image preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex max-h-[76vh] items-center justify-center overflow-auto bg-[#070A10]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="max-h-[74vh] w-auto object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
