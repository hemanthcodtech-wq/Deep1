import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Navigation, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight, MessageSquareQuote, Star } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { APPROVED_REVIEWS, REVIEW_PLACEHOLDER_SLOTS } from '../../data/testimonials';
import Reveal from '../animations/Reveal';

export default function TestimonialsSection() {
  const hasApprovedReviews = APPROVED_REVIEWS.length > 0;
  const items = hasApprovedReviews ? APPROVED_REVIEWS : REVIEW_PLACEHOLDER_SLOTS;

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24" id="customer-reviews">
      <div className="container-custom">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-lg bg-[#EDF6FF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#005DB5]">
              Client Feedback
            </span>
            <h2 className="section-heading mt-3 text-[#073B78]">Customer Reviews</h2>
            <p className="mt-2.5 text-base text-[#64748B]">
              {hasApprovedReviews
                ? 'Verified experiences shared by residential, commercial, and facility clients.'
                : 'We publish only genuine, client-approved customer testimonials. Verified reviews will appear here once approved.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="swiper-rev-prev flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#073B78] transition-colors hover:border-[#005DB5] hover:bg-[#EDF6FF]"
              aria-label="Previous customer review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="swiper-rev-next flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#073B78] transition-colors hover:border-[#005DB5] hover:bg-[#EDF6FF]"
              aria-label="Next customer review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>

        <div className="mt-10">
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            spaceBetween={24}
            slidesPerView={1}
            navigation={{
              prevEl: '.swiper-rev-prev',
              nextEl: '.swiper-rev-next',
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {items.map((item) => (
              <SwiperSlide key={item.id} className="h-auto">
                {hasApprovedReviews ? (
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] p-6 shadow-xs">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-lg bg-[#EAF7E3] px-2.5 py-1 text-xs font-semibold text-[#2A6F11]">
                          {item.category}
                        </span>
                        <div className="flex items-center gap-0.5 text-amber-500" aria-label={`${item.rating} out of 5 stars`}>
                          {Array.from({ length: item.rating }).map((_, idx) => (
                            <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                          ))}
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-[#142438]">
                        “{item.review}”
                      </p>
                    </div>
                    <div className="mt-5 flex items-center gap-3 border-t border-[#E2E8F0] pt-4">
                      {item.avatar ? (
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#073B78] text-sm font-bold text-white">
                          {item.name?.charAt(0)}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-bold text-[#142438]">{item.name}</p>
                        <p className="text-xs text-[#64748B]">Verified Client</p>
                      </div>
                    </div>
                  </article>
                ) : (
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F7FAFC] p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-lg bg-[#EDF6FF] px-2.5 py-1 text-xs font-semibold text-[#005DB5]">
                          {item.category}
                        </span>
                        <MessageSquareQuote
                          className="h-5 w-5 text-[#94A3B8]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-4 font-heading text-base font-bold text-[#142438]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                        {item.message}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-xs">
                      <span className="font-medium text-[#64748B]">{item.statusLabel}</span>
                      <Link
                        to="/contact-us"
                        className="font-semibold text-[#005DB5] hover:underline"
                      >
                        Submit Feedback
                      </Link>
                    </div>
                  </article>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
