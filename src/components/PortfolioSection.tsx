import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteData';
import type { SiteConfig } from '../types/siteConfig';
import { filterProjectsByCategory } from '../utils/siteLogic';
import { PortfolioPreviewArt } from './PortfolioPreviewArt';
import { ScrollReveal } from './ScrollReveal';

interface PortfolioSectionProps {
  data: SiteConfig['portfolioSection'];
  onSelectProject: (project: ProjectItem) => void;
}

export function PortfolioSection({ data, onSelectProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const filteredProjects = filterProjectsByCategory(data.items, activeCategory);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-obsidian py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-12%] bottom-[10%] h-[500px] w-[500px] rounded-full bg-emerald-deep/40 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
            <div className="max-w-xl">
              <p className="text-sm font-medium tracking-[0.16em] text-emerald-brand">
                {data.eyebrow}
              </p>
              <h2 className="mt-3 text-balance font-display text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-white md:text-4xl lg:text-[2.65rem]">
                {data.headlinePrefix}{' '}
                <span className="text-emerald-gradient">{data.headlineHighlight}</span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter portfolio projects by category"
              className="flex flex-wrap items-center gap-1 rounded-sm border border-white/10 bg-pure-black/75 p-1 lg:flex-nowrap lg:shrink-0"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                const label = category === 'All' ? data.allCategoryLabel : category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-sm px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                      isSelected
                        ? 'bg-emerald-brand font-semibold text-pure-black'
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div
          className="mt-4 flex items-center justify-between border-b border-white/10 pb-5 text-xs text-white/50"
          data-testid="portfolio-count"
        >
          <span>
            Showing <span className="font-semibold text-emerald-light tabular-nums">{filteredProjects.length}</span>{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ' across all disciplines'}
          </span>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-sm border border-dashed border-white/15 bg-pure-black/50 px-6 py-14 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No projects in {activeCategory} yet
            </p>
            <p className="mt-2 text-sm text-white/60">
              Choose another category or view all published work.
            </p>
            {activeCategory !== 'All' && (
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-sm border border-emerald-brand/45 px-5 py-2 text-sm font-medium text-emerald-light transition-colors hover:bg-emerald-brand hover:text-pure-black"
              >
                Show All Projects
              </button>
            )}
          </div>
        ) : (
        <div
          className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
          data-testid="portfolio-grid"
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="emerald-border-card group flex h-full flex-col overflow-hidden rounded-sm"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10">
                <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                  <PortfolioPreviewArt variant={project.previewVariant} title={project.title} />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-white/55">
                    <span className="font-medium text-emerald-brand">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-emerald-light">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-white/68">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4">
                  <div className="text-xs">
                    {project.metrics[0] && (
                      <>
                        <span className="font-display font-semibold text-white tabular-nums">
                          {project.metrics[0].value}
                        </span>{' '}
                        <span className="text-white/50">{project.metrics[0].label}</span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View Project: ${project.title}`}
                    className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap text-sm font-semibold text-emerald-brand transition-colors hover:text-emerald-light"
                  >
                    {data.viewProjectLabel}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        )}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
    </section>
  );
}
