import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, PlayCircle, Search } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import FinalCtaBanner from '../components/home/FinalCtaBanner';
import { BLOG_CATEGORIES, BLOGS } from '../data/blogs';
import { getBreadcrumbJsonLd } from '../utils/seo';

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  const featuredBlog = BLOGS.find((b) => b.featured) || BLOGS[0];

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOGS.filter((post) => {
      const matchesCat =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const showFeaturedBanner =
    selectedCategory === 'All' && !searchQuery.trim() && featuredBlog;

  const gridPosts = (
    showFeaturedBanner
      ? filteredBlogs.filter((p) => p.slug !== featuredBlog.slug)
      : filteredBlogs
  ).slice(0, visibleCount);

  const hasMore =
    (showFeaturedBanner
      ? filteredBlogs.filter((p) => p.slug !== featuredBlog.slug).length
      : filteredBlogs.length) > visibleCount;

  return (
    <>
      <SeoHead
        title="Our Blog"
        description="Cleaning tips, expert advice, before-and-after stories, and helpful guides for cleaner and healthier spaces."
        path="/blog"
        jsonLd={getBreadcrumbJsonLd([
          { label: 'Home', to: '/' },
          { label: 'Blog', to: '/blog' },
        ])}
      />

      {/* Blog Hero */}
      <section className="bg-gradient-to-br from-[#082544] via-[#073B78] to-[#005DB5] py-14 text-white sm:py-16 lg:py-20">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Blog', to: '/blog' }]} light />
          <div className="max-w-3xl">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Our Blog
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
              Cleaning tips, expert advice, before-and-after stories and helpful guides for
              cleaner and healthier spaces.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Categories */}
      <section className="border-b border-[#E2E8F0] bg-[#F7FAFC] py-6">
        <div className="container-custom flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Blog categories">
            {BLOG_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setVisibleCount(6);
                  }}
                  className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#073B78] text-white'
                      : 'border border-[#E2E8F0] bg-white text-[#142438] hover:border-[#005DB5] hover:text-[#005DB5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cleaning guides..."
              aria-label="Search blog articles"
              className="min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white pl-10 pr-4 text-sm text-[#142438] placeholder:text-[#94A3B8] focus:border-[#005DB5] focus:outline-none focus:ring-2 focus:ring-[#005DB5]/15"
            />
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container-custom space-y-12">
          {/* Featured Article */}
          {showFeaturedBanner && (
            <article className="group overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F7FAFC] shadow-xs transition-shadow hover:shadow-md">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <Link
                  to={`/blog/${featuredBlog.slug}`}
                  data-cursor="Read"
                  className="relative aspect-[16/10] overflow-hidden lg:col-span-6 lg:aspect-auto"
                >
                  <img
                    src={featuredBlog.image}
                    alt={featuredBlog.title}
                    width="1200"
                    height="669"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-lg bg-[#48A923] px-3 py-1 text-xs font-bold text-white">
                    Featured Guide
                  </span>
                </Link>

                <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#64748B]">
                    <span className="rounded-lg bg-[#EDF6FF] px-2.5 py-1 font-semibold text-[#005DB5]">
                      {featuredBlog.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {featuredBlog.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {featuredBlog.readTime}
                    </span>
                  </div>

                  <h2 className="mt-4 font-heading text-2xl font-bold text-[#073B78] sm:text-3xl">
                    <Link
                      to={`/blog/${featuredBlog.slug}`}
                      className="hover:text-[#005DB5]"
                    >
                      {featuredBlog.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                    {featuredBlog.excerpt}
                  </p>

                  <div className="mt-6">
                    <Link
                      to={`/blog/${featuredBlog.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#073B78] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005DB5]"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Articles Grid */}
          {gridPosts.length === 0 ? (
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] p-10 text-center">
              <p className="font-heading text-lg font-bold text-[#142438]">
                No articles matched your filter
              </p>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Try clearing your search or choosing another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-xl bg-[#073B78] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gridPosts.map((post) => (
                <article
                  key={post.slug}
                  className="premium-card group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs"
                >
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
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#073B78] shadow-xs">
                      {post.category}
                    </span>
                    {post.hasVideo && (
                      <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#073B78]/90 text-white">
                        <PlayCircle className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <time dateTime={post.isoDate}>{post.date}</time>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="mt-2.5 font-heading text-lg font-bold text-[#142438] transition-colors group-hover:text-[#073B78]">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">
                      {post.excerpt}
                    </p>

                    <Link
                      to={`/blog/${post.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#005DB5] group-hover:text-[#073B78]"
                    >
                      <span>Read More</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {hasMore && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 6)}
                className="min-h-[46px] rounded-xl border border-[#073B78] bg-white px-6 py-2.5 text-sm font-semibold text-[#073B78] transition-colors hover:bg-[#EDF6FF]"
              >
                Load More Articles
              </button>
            </div>
          )}
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
