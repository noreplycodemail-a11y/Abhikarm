import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  UserCheck,
} from 'lucide-react';
import PageHero from '../../components/PageHero';
import { CurtainPlate, RevealBlock } from '../../components/ArchitecturalMotion';
import { BLOG_POSTS } from '../../data/blogData';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((item) => item.id === slug);

  if (!post) {
    return <Navigate to="/blogs" replace />;
  }

  const relatedPosts = BLOG_POSTS.filter((item) => item.id !== post.id).slice(0, 3);

  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <PageHero
        image={post.bannerImage || post.image}
        imageAlt={post.title}
        projectCredit={`${post.category} · ${post.date}`}
        backTo="/blogs"
        backLabel="Back to Journal"
        eyebrow={`${post.category} · ${post.readTime}`}
        title={post.title}
        description={post.excerpt}
      />

      {/* Split Feature Plate (Full View without Floating Button) */}
      <section className="mx-auto max-w-[1380px] px-5 pt-10 md:px-10 md:pt-12">
        <CurtainPlate>
          <div className="grid overflow-hidden border border-[#E2DFD7] bg-white lg:grid-cols-[1.55fr_0.45fr]">
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#E4E1D9] lg:h-full lg:min-h-[440px]">
            <img
              src={post.image}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>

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
        </CurtainPlate>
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
        <RevealBlock className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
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
        </RevealBlock>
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
            {relatedPosts.map((item, idx) => (
              <RevealBlock key={item.id} delay={idx * 0.07}>
                <Link
                  to={`/blogs/${item.id}`}
                  data-cursor="READ"
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2DFD7] bg-[#F7F6F2] transition-colors hover:border-[#B4834E]"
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
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
