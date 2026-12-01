import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2, Mail, Phone, ShieldCheck } from 'lucide-react';
import Breadcrumbs from './Breadcrumbs';
import Reveal from '../animations/Reveal';
import { BUSINESS_CONFIG } from '../../config/business';

export default function LegalDocumentLayout({
  title,
  subtitle,
  badgeText,
  breadcrumbLabel,
  breadcrumbPath,
  noticeTitle,
  noticeBody,
  highlights = [],
  sections = [],
  icon: HeaderIcon = ShieldCheck,
}) {
  return (
    <>
      {/* Premium Legal Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#082544] via-[#073B78] to-[#005DB5] py-14 text-white sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#48A923]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-white/10 blur-3xl"
        />

        <div className="container-custom relative z-10 max-w-6xl">
          <Breadcrumbs items={[{ label: breadcrumbLabel, to: breadcrumbPath }]} light />

          <div className="mt-2 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#EAF7E3] backdrop-blur-xs">
                <HeaderIcon className="h-4 w-4 text-[#48A923]" aria-hidden="true" />
                <span>{badgeText}</span>
              </span>
              <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                {subtitle}
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-3.5 text-xs text-white/90 backdrop-blur-xs">
              <p className="font-semibold text-white">Document Status</p>
              <p className="mt-0.5 text-white/80">Draft Template • Pending Client Review</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#F7FAFC] py-12 sm:py-16 lg:py-20">
        <div className="container-custom max-w-6xl">
          {/* Client Review Alert Banner */}
          <Reveal variant="up">
            <div className="mb-8 flex items-start gap-3.5 rounded-2xl border border-amber-200 border-l-4 border-l-amber-500 bg-white p-4 shadow-xs sm:p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="text-xs leading-relaxed text-amber-950 sm:text-sm">
                <strong className="font-bold">{noticeTitle}:</strong> {noticeBody}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Sticky Navigation & Commitments */}
            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-24">
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
                  <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[#073B78]">
                    Quick Section Index
                  </h2>
                  <nav aria-label={`${title} sections`} className="mt-4">
                    <ul className="space-y-1.5">
                      {sections.map((sec, idx) => (
                        <li key={sec.id}>
                          <a
                            href={`#${sec.id}`}
                            className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[#64748B] transition-colors hover:bg-[#EDF6FF] hover:text-[#073B78]"
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#F7FAFC] text-[11px] font-bold text-[#073B78] group-hover:bg-[#073B78] group-hover:text-white">
                              0{idx + 1}
                            </span>
                            <span className="line-clamp-1">{sec.shortTitle || sec.title}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>

                {highlights.length > 0 && (
                  <div className="rounded-2xl border border-[#48A923]/25 bg-[#EAF7E3]/70 p-5 sm:p-6">
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#2A6F11]">
                      Key Summary
                    </h3>
                    <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-[#142438] sm:text-sm">
                      {highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#48A923]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rounded-2xl border border-[#E2E8F0] bg-[#082544] p-5 text-white shadow-xs sm:p-6">
                  <h3 className="font-heading text-base font-bold text-white">
                    Questions About This Policy?
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                    Reach out to our team for clarifications regarding service scope,
                    bookings, or personal information handling.
                  </p>
                  <div className="mt-4 space-y-2 text-xs text-white/90">
                    <a
                      href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                      className="flex items-center gap-2 hover:text-[#48A923]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#48A923]" aria-hidden="true" />
                      <span className="break-all">{BUSINESS_CONFIG.contact.email}</span>
                    </a>
                    <a
                      href={BUSINESS_CONFIG.contact.phoneHref}
                      className="flex items-center gap-2 hover:text-[#48A923]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#48A923]" aria-hidden="true" />
                      <span>{BUSINESS_CONFIG.contact.phoneDisplay}</span>
                    </a>
                  </div>
                  <Link
                    to="/contact-us"
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#48A923] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#3d941c]"
                  >
                    <span>Contact Support</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Clause Cards */}
            <div className="space-y-5 lg:col-span-8">
              {sections.map((sec, idx) => (
                <Reveal key={sec.id} variant="up" delay={idx * 0.04}>
                  <section
                    id={sec.id}
                    className="scroll-mt-24 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs transition-all duration-300 hover:border-[#005DB5]/35 hover:shadow-md sm:p-8"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EDF6FF] font-heading text-sm font-extrabold text-[#073B78]">
                        0{idx + 1}
                      </span>
                      <div className="flex-1">
                        <h2 className="font-heading text-xl font-bold text-[#073B78] sm:text-2xl">
                          {sec.title}
                        </h2>
                        <div className="mt-3 space-y-3 text-sm leading-7 text-[#64748B] sm:text-base">
                          {sec.content}
                        </div>
                        {sec.bullets && (
                          <ul className="mt-4 space-y-2 rounded-xl border border-[#E2E8F0]/80 bg-[#F7FAFC] p-4 text-xs font-medium text-[#142438] sm:text-sm">
                            {sec.bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#48A923]" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </section>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
