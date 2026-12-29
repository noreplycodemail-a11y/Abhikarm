import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';

export default function BlogSection() {
  return (
    <section id="blog" className="border-t border-[#E2DFD7] bg-[#F7F6F2] py-20 md:py-28">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
              <span className="h-[1px] w-7 bg-[#B4834E]" />
              <span>From The Studio</span>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#0B0F17]">
              Ideas &amp; Inspiration
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#5A606D]">
            Explore our latest articles, design insights, and creative ideas covering climate-responsive architecture, Vastu, and modern living.
          </p>
        </motion.div>

        {/* 3-Column Clean Editorial Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {BLOG_POSTS.slice(0, 3).map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={`/blogs/${post.id}`}
                data-cursor="READ"
                className="group flex h-full flex-col overflow-hidden border border-[#E2DFD7] bg-white shadow-[0_8px_30px_rgba(11,15,23,0.04)] transition-all duration-400 hover:-translate-y-1.5 hover:border-[#B4834E]/60 hover:shadow-[0_20px_48px_rgba(11,15,23,0.09)] cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8E5DC]">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-4 right-4 bg-[#0B0F17]/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                    {post.readTime}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                  <div>
                    <span className="block text-xs font-medium text-[#5A606D]">
                      {post.category}
                    </span>

                    <h3 className="mt-2.5 line-clamp-2 font-display text-xl font-medium leading-[1.3] tracking-[-0.015em] text-[#0B0F17] transition-colors duration-300 group-hover:text-[#8E6234] md:text-[1.35rem]">
                      {post.title}
                    </h3>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#E2DFD7]/80 pt-4 text-sm font-medium text-[#0B0F17] transition-colors duration-300 group-hover:text-[#8E6234]">
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
