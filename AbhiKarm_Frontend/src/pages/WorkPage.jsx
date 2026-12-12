import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FEATURED_PROJECTS } from '../data/studioData';

const PROJECT_CATEGORIES = ['All', ...new Set(FEATURED_PROJECTS.map((project) => project.category))];

function WorkPage({ onOpenContact, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const projects =
    activeCategory === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              Selected work
            </p>
            <h1 className="max-w-3xl font-display text-[clamp(2.5rem,5vw,5rem)] leading-[0.98] tracking-[-0.045em]">
              Places made to
              <span className="block text-[#8E6234]">stand the test of time.</span>
            </h1>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-[#5A606D] md:text-lg">
            A selection of homes, workplaces, hospitality projects, and civic spaces shaped by their
            context.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`border px-4 py-2 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${
                activeCategory === category
                  ? 'border-[#B4834E] bg-[#B4834E] text-white'
                  : 'border-[#D8D6D1] text-[#5A606D] hover:border-[#0B0F17] hover:text-[#0B0F17]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const cardInner = (
              <>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E4E1D9]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A10]/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <span className="absolute bottom-5 left-5 font-mono text-[10px] tracking-[0.16em] text-white uppercase">
                    View project <span aria-hidden="true">↗</span>
                  </span>
                </div>
                <p className="mt-5 font-mono text-[10px] tracking-[0.15em] text-[#8E6234] uppercase">
                  {project.index}
                </p>
                <h2 className="mt-2 font-display text-2xl tracking-[-0.02em] transition-colors group-hover:text-[#8E6234]">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-[#6A707A]">{project.location}</p>
              </>
            );

            return project.detailRoute ? (
              <Link
                key={project.id}
                to={project.detailRoute}
                className="group block text-left"
              >
                {cardInner}
              </Link>
            ) : (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group text-left"
              >
                {cardInner}
              </button>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-[#D8D6D1] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-[#5A606D] md:text-base">
            Every project starts with a conversation about the people, place, and possibilities.
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="w-fit bg-[#0B0F17] px-5 py-3 font-mono text-xs tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#B4834E]"
          >
            Discuss your project
          </button>
        </div>
      </section>
    </main>
  );
}

export default WorkPage;
