import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Clock,
  Copy,
  ListTree,
  Share2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import FinalCtaBanner from '../components/home/FinalCtaBanner';
import { getBlogBySlug, getRelatedBlogs } from '../data/blogs';
import { buildCanonicalUrl, getBlogPostingJsonLd, getBreadcrumbJsonLd } from '../utils/seo';
import NotFound from './NotFound';

export default function BlogDetails() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);
  const [readProgress, setReadProgress] = useState(0);
  const [tocOpenMobile, setTocOpenMobile] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setReadProgress(pct);
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, [slug]);

  if (!post) {
    return <NotFound />;
  }

  const related = getRelatedBlogs(post.slug, 3);
  const postUrl = `/blog/${post.slug}`;
  const fullUrl = buildCanonicalUrl(postUrl);

  const tocItems = post.sections.flatMap((sec) => [
    { id: sec.id, label: sec.heading, level: 2 },
    ...(sec.subsections || []).map((sub) => ({
      id: sub.id,
      label: sub.heading,
      level: 3,
    })),
  ]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Article link copied to clipboard.');
    } catch {
      toast.error('Unable to copy link automatically.');
    }
  };

  return (
    <>
      <SeoHead
        title={post.title}
        description={post.excerpt}
        path={postUrl}
        image={post.image}
        type="article"
        jsonLd={[
          getBlogPostingJsonLd(post),
          getBreadcrumbJsonLd([
            { label: 'Home', to: '/' },
            { label: 'Blog', to: '/blog' },
            { label: post.title, to: postUrl },
          ]),
        ]}
      />

      {/* Animated Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] h-1 bg-gradient-to-r from-[#073B78] via-[#005DB5] to-[#48A923] transition-[width] duration-75"
        style={{ width: `${readProgress}%` }}
      />

      {/* Article Header */}
      <article className="bg-white">
        <header className="border-b border-[#E2E8F0] bg-[#F7FAFC] py-10 sm:py-14">
          <div className="container-custom max-w-5xl">
            <Breadcrumbs
              items={[
                { label: 'Blog', to: '/blog' },
                { label: post.title, to: postUrl },
              ]}
            />

            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#64748B] sm:text-sm">
              <span className="rounded-lg bg-[#EAF7E3] px-3 py-1 font-semibold text-[#2A6F11]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#005DB5]" aria-hidden="true" />
                <time dateTime={post.isoDate}>{post.date}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#005DB5]" aria-hidden="true" />
                <span>{post.readTime}</span>
              </span>
            </div>

            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-[#073B78] sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#64748B] sm:text-lg">
              {post.excerpt}
            </p>
          </div>
        </header>

        {/* Featured Image */}
        <div className="container-custom max-w-5xl pt-8 sm:pt-10">
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-sm">
            <img
              src={post.image}
              alt={post.title}
              width="1200"
              height="669"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>

        {/* Body + Table of Contents */}
        <div className="container-custom max-w-5xl py-10 sm:py-14">
          {/* Mobile Collapsible TOC */}
          <div className="mb-8 rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] p-4 lg:hidden">
            <button
              type="button"
              aria-expanded={tocOpenMobile}
              onClick={() => setTocOpenMobile((o) => !o)}
              className="flex w-full items-center justify-between text-sm font-bold text-[#073B78]"
            >
              <span className="inline-flex items-center gap-2">
                <ListTree className="h-4 w-4 text-[#48A923]" aria-hidden="true" />
                <span>Table of Contents</span>
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  tocOpenMobile ? 'rotate-180' : ''
                }`}
              />
            </button>
            {tocOpenMobile && (
              <ul className="mt-3 space-y-2 border-t border-[#E2E8F0] pt-3 text-sm">
                {tocItems.map((item) => (
                  <li key={item.id} className={item.level === 3 ? 'pl-4' : ''}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setTocOpenMobile(false)}
                      className="text-[#64748B] hover:text-[#073B78]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Desktop Sticky TOC */}
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#073B78]">
                    <ListTree className="h-4 w-4 text-[#48A923]" aria-hidden="true" />
                    <span>Table of Contents</span>
                  </div>
                  <nav aria-label="Table of contents" className="mt-4">
                    <ul className="space-y-2.5 text-sm">
                      {tocItems.map((item) => (
                        <li key={item.id} className={item.level === 3 ? 'pl-3.5' : ''}>
                          <a
                            href={`#${item.id}`}
                            className="block leading-snug text-[#64748B] transition-colors hover:text-[#073B78]"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>

                {/* Inline Service CTA Card */}
                <div className="rounded-2xl border border-[#48A923]/30 bg-[#EAF7E3]/65 p-5">
                  <h2 className="font-heading text-base font-bold text-[#073B78]">
                    Need Professional Deep Cleaning?
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#142438]">
                    Book trained crews for apartments, villas, offices, or healthcare
                    facilities.
                  </p>
                  <Link
                    to="/enquiry"
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#073B78] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#005DB5]"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Article Prose */}
            <div className="space-y-8 lg:col-span-8">
              {post.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                  <h2 className="font-heading text-2xl font-bold text-[#073B78]">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((para, i) => (
                    <p
                      key={i}
                      className="text-base leading-relaxed text-[#142438]/90 sm:text-[17px]"
                    >
                      {para}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-2 rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] p-5 text-sm text-[#142438] sm:text-base">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#48A923]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.subsections?.map((sub) => (
                    <div key={sub.id} id={sub.id} className="scroll-mt-24 space-y-3 pt-2">
                      <h3 className="font-heading text-xl font-bold text-[#142438]">
                        {sub.heading}
                      </h3>
                      {sub.paragraphs.map((p, idx) => (
                        <p key={idx} className="text-base leading-relaxed text-[#64748B]">
                          {p}
                        </p>
                      ))}
                    </div>
                  ))}
                </section>
              ))}

              {/* Social Sharing */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#142438]">
                  <Share2 className="h-4 w-4 text-[#005DB5]" aria-hidden="true" />
                  <span>Share this article</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#073B78] hover:bg-[#EDF6FF]"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Link</span>
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`${post.title} - ${fullUrl}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center rounded-xl bg-[#EAF7E3] px-3.5 py-2 text-xs font-semibold text-[#2A6F11] hover:bg-[#48A923] hover:text-white"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(fullUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center rounded-xl bg-[#EDF6FF] px-3.5 py-2 text-xs font-semibold text-[#073B78] hover:bg-[#073B78] hover:text-white"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="border-t border-[#E2E8F0] bg-[#F7FAFC] py-14 sm:py-16">
          <div className="container-custom">
            <h2 className="font-heading text-2xl font-bold text-[#073B78] sm:text-3xl">
              Related Articles
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <article
                  key={item.slug}
                  className="premium-card flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs"
                >
                  <Link to={`/blog/${item.slug}`} className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      width="1200"
                      height="669"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-xs font-semibold text-[#48A923]">
                      {item.category}
                    </span>
                    <h3 className="mt-1.5 font-heading text-base font-bold text-[#142438]">
                      <Link to={`/blog/${item.slug}`} className="hover:text-[#073B78]">
                        {item.title}
                      </Link>
                    </h3>
                    <Link
                      to={`/blog/${item.slug}`}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#005DB5]"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCtaBanner />
    </>
  );
}
