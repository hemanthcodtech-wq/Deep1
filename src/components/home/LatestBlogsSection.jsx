import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { BLOGS } from '../../data/blogs';
import Reveal from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

export default function LatestBlogsSection() {
  const recentPosts = BLOGS.slice(0, 3);

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-custom">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-lg bg-[#EDF6FF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#005DB5]">
              Guides &amp; Insights
            </span>
            <h2 className="section-heading mt-3 text-[#073B78]">Latest from Our Blog</h2>
            <p className="mt-2.5 text-base text-[#64748B]">
              Practical cleaning tips, step-by-step guides, and before-and-after stories.
            </p>
          </div>
          <Link
            to="/blog"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#073B78] transition-colors hover:border-[#005DB5] hover:bg-[#EDF6FF]"
          >
            <span>View All Blogs</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {recentPosts.map((post) => (
            <StaggerItem key={post.slug}>
              <article className="premium-card group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
                <Link
                  to={`/blog/${post.slug}`}
                  data-cursor="Read"
                  className="relative aspect-[16/10] overflow-hidden bg-[#F7FAFC]"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    width="1200"
                    height="669"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#073B78] shadow-xs">
                    {post.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs text-[#64748B]">
                    <Calendar className="h-3.5 w-3.5 text-[#48A923]" aria-hidden="true" />
                    <time dateTime={post.isoDate}>{post.date}</time>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-[#142438] transition-colors group-hover:text-[#073B78]">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {post.excerpt}
                  </p>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#005DB5] transition-colors group-hover:text-[#073B78]"
                  >
                    <span>Read More</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
