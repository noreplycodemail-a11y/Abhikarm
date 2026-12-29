import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import { RevealBlock } from '../components/ArchitecturalMotion';
import { BLOG_POSTS } from '../data/blogData';
import blogsHeroImg from '../assets/Hospitality/GUEST HOUSE VIEW 1.webp';

function BlogsPage({ onOpenContact }) {
  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <PageHero
        image={blogsHeroImg}
        imageAlt="Arched sandstone and jaali pavilion designed by Abhikarm at Ayodhya"
        projectCredit="Ayodhya Civic Guest House · Uttar Pradesh"
        breadcrumb="Journal & Blogs"
        eyebrow="Notes From The Studio"
        title="Ideas for better"
        accentTitle="ways to live and build."
        description="Architectural notes on climate intelligence, Vastu orientation, natural materials, and thoughtful spaces."
      />

      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-12 md:px-10 md:pb-28 md:pt-16">
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={`/blogs/${post.id}`}
                data-cursor="READ"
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
            </motion.div>
          ))}
        </div>

        <RevealBlock className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-[#D8D6D1] pt-8">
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
        </RevealBlock>
      </section>
    </main>
  );
}

export default BlogsPage;
