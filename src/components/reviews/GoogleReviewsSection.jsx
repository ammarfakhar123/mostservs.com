import React, { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import RevealOnScroll from '../animation/RevealOnScroll';
import GoogleReviewCard from './GoogleReviewCard';

const GOOGLE_PROFILE_REVIEWS_URL =
  'https://www.google.com/search?q=most+services&oq=most+services&gs_lcrp=EgZjaHJvbWUqCggAEAAY4wIYgAQyCggAEAAY4wIYgAQyDQgBEC4YrwEYxwEYgAQyBwgCEAAYgAQyBwgDEAAYgAQyBwgEEAAYgAQyBggFEEUYPDIGCAYQRRg8MgYIBxBFGDzSAQg3MjIxajBqN6gCALACAA&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x38df9545632d3e7b:0xcb06b713cae3b52a,1,,,,';

// Verified customer reviews from MOST Services Pvt Ltd Google Business Profile (4.7 ★ · 31 reviews)
const VERIFIED_GBP_REVIEWS = [
  {
    reviewId: 'gbp-ahmed-maqsood',
    reviewer: {
      displayName: 'Ahmed Maqsood',
      meta: '2 reviews',
      profileUrl: 'https://www.google.com/maps/contrib/104769090079446777230/reviews?hl=en-GB',
    },
    starRating: 5,
    createTime: '3 months ago',
    comment:
      'I am very satisfied with the services and support I received during my professional development journey. I successfully completed my AOSH Certified Master Train the Trainer certification and received my certificate.',
  },
  {
    reviewId: 'gbp-abdul-basit',
    reviewer: {
      displayName: 'Abdul Basit',
      meta: '1 review',
      profileUrl: 'https://www.google.com/maps/contrib/110518837340203656294/reviews?hl=en-GB',
    },
    starRating: 5,
    createTime: '3 months ago',
    comment:
      'I had a great learning experience with MOST Services. I successfully completed my NEBOSH certification through them, and I am genuinely satisfied with the overall training and support. The trainers were professional and knowledgeable.',
  },
  {
    reviewId: 'gbp-daniyal-anwar',
    reviewer: {
      displayName: 'Daniyal Anwar',
      meta: '2 reviews',
      profileUrl: 'https://www.google.com/maps/contrib/106253958571235850379/reviews?hl=en-GB',
    },
    starRating: 5,
    createTime: '3 months ago',
    comment:
      'I had a great experience with most services. Miss Sadaf was very cooperative, supportive, and professional throughout the process. They guided me very well at every stage and were always available whenever I needed assistance.',
  },
  {
    reviewId: 'gbp-meer-khan',
    reviewer: {
      displayName: 'Meer Khan',
      meta: 'Local Guide · 3 reviews',
      profileUrl: 'https://www.google.com/maps/contrib/105304724018603306152/reviews?hl=en-GB',
    },
    starRating: 5,
    createTime: '3 months ago',
    comment:
      'Excellent service from MOST Services Pvt Ltd! The team is professional, cooperative, and responsive. They provide quality service and pay great attention to customer satisfaction. Overall, a very positive experience. Highly recommended!',
  },
  {
    reviewId: 'gbp-anum-zahid',
    reviewer: {
      displayName: 'Anum Zahid',
      meta: '2 reviews',
      profileUrl: 'https://www.google.com/maps/contrib/113247660354972281652/reviews?hl=en-GB',
    },
    starRating: 5,
    createTime: '4 months ago',
    comment:
      'I had an amazing experience with MOST Services. Their team is extremely professional, organized, and helpful throughout the entire process. I truly appreciate their excellent service and support. I highly recommend MOST Services to anyone looking for reliable and professional assistance!',
  },
  {
    reviewId: 'gbp-muneeb-mehdi',
    reviewer: {
      displayName: 'Muneeb Mehdi',
      meta: '3 reviews',
      profileUrl: 'https://www.google.com/maps/contrib/103957114269076898304/reviews?hl=en-GB',
    },
    starRating: 5,
    createTime: 'a year ago',
    comment:
      'Completed my OTHM Level 6 HSE Diploma with MOST Services. The trainers were highly knowledgeable, especially Hashim Malik, and the assessors provided clear feedback. The course materials were practical for real-world safety management. Minor suggestion: More interactive case studies would be helpful. Overall, excellent experience!',
  },
  {
    reviewId: 'gbp-i-malik',
    reviewer: {
      displayName: 'I Malik',
      meta: 'Local Guide · 9 reviews',
      profileUrl: 'https://www.google.com/maps/contrib/107920982167491803069/reviews?hl=en-GB',
    },
    starRating: 5,
    createTime: '2 years ago',
    comment:
      'Among the myriad of course providers, MOST Services stands out as an epitome of professionalism. They excel as top-notch course providers and career builders, particularly for professionals interested in occupational health and safety.',
  },
  {
    reviewId: 'gbp-syed-muhib-mehdi',
    reviewer: {
      displayName: 'Syed Muhib Mehdi',
      meta: '9 reviews',
      profileUrl: 'https://www.google.com/maps/contrib/102612101696276257297/reviews?hl=en-GB',
    },
    starRating: 5,
    createTime: '2 years ago',
    comment:
      'Most services is one the most reliable names and has professional team in providing health and safety trainings. I would recommend their services as they are committed to provide skill set which can lead to further growth and are always up to date with their course materials and training methodology.',
  },
  {
    reviewId: 'gbp-jahanzeb-haroon',
    reviewer: {
      displayName: 'Jahanzeb Haroon',
      meta: 'Local Guide · 76 reviews',
      profileUrl: 'https://www.google.com/maps/contrib/109983504080947656888/reviews?hl=en-GB',
    },
    starRating: 5,
    createTime: '7 years ago',
    comment:
      'Its an authorized institute from IOSH. Trainers are very well qualified, staff is friendly and cooperative. It should be the first priority for anyone looking for any HSE course.',
  },
  {
    reviewId: 'gbp-junaid-ikram',
    reviewer: {
      displayName: 'Junaid Ikram',
      meta: '10 reviews',
      profileUrl: 'https://www.google.com/maps/contrib/116964969404934952956/reviews?hl=en-GB',
    },
    starRating: 5,
    createTime: '2 years ago',
    comment:
      'Great people .. they give you specialised training and help you throughout the process and will guide you what is right. Not like others who promise you but do not deliver.',
  },
  {
    reviewId: 'gbp-wajahat-nabeel',
    reviewer: {
      displayName: 'Wajahat Nabeel',
      meta: '5 reviews',
      profileUrl: 'https://www.google.com/maps/contrib/115787904383784482784/reviews?hl=en-GB',
    },
    starRating: 5,
    createTime: '2 years ago',
    comment: 'Best customer service and after exam support.',
  },
  {
    reviewId: 'gbp-hasnain-malik',
    reviewer: {
      displayName: 'Hasnain Malik',
      meta: '9 reviews',
      profileUrl: 'https://www.google.com/maps/contrib/115443474148721969251/reviews?hl=en-GB',
    },
    starRating: 5,
    createTime: '2 years ago',
    comment: 'Cooperative staff. Well educated trainers.',
  },
];

function GoogleBadgeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export default function GoogleReviewsSection() {
  const widgetId = (import.meta.env.VITE_FEATURABLE_WIDGET_ID || '').trim();
  const [reviews, setReviews] = useState(VERIFIED_GBP_REVIEWS);
  const [averageRating, setAverageRating] = useState(4.7);
  const [totalReviews, setTotalReviews] = useState(31);
  const carouselRef = useRef(null);

  useEffect(() => {
    if (!widgetId) return;
    let cancelled = false;

    fetch(`https://featurable.com/api/v1/widgets/${encodeURIComponent(widgetId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const fetched = Array.isArray(data.reviews) ? data.reviews : [];
        if (fetched.length > 0) setReviews(fetched);
        if (typeof data.averageRating === 'number') setAverageRating(data.averageRating);
        if (typeof data.totalReviewCount === 'number') setTotalReviews(data.totalReviewCount);
      })
      .catch(() => {
        // Keep verified Google Business Profile reviews on network error
      });

    return () => {
      cancelled = true;
    };
  }, [widgetId]);

  const scrollCarousel = (direction) => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || 340;
    const gap = 20;
    el.scrollBy({
      left: direction === 'next' ? cardWidth + gap : -(cardWidth + gap),
      behavior: 'smooth',
    });
  };

  return (
    <section id="reviews" className="py-16 lg:py-24 bg-[#F8FAFC] border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll animation="fade-up">
          {/* Header Row: Title + Overall Google Business Profile Rating Summary */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5">
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#0098D4]">
                GOOGLE REVIEWS
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#070E1A]">
                What Our Learners Say
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
                Verified reviews from professionals trained at MOST Services Pvt Ltd, Islamabad.
              </p>
            </div>

            {/* Clean Google Rating Summary Card */}
            <div className="flex flex-wrap items-center gap-4 bg-white rounded-2xl border border-slate-200/90 px-5 py-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] shrink-0">
              <div className="flex items-center gap-3">
                <GoogleBadgeIcon className="w-7 h-7 shrink-0" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-extrabold text-[#070E1A] leading-none">
                      {averageRating.toFixed(1)}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.round(averageRating)
                              ? 'text-[#FBBC04] fill-[#FBBC04]'
                              : 'text-slate-200 fill-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Based on {totalReviews} Google reviews
                  </p>
                </div>
              </div>

              <a
                href={GOOGLE_PROFILE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white text-xs font-bold shadow-xs transition-all hover:scale-102"
              >
                <span>View All Google Reviews</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Horizontal Card Carousel */}
          <div className="space-y-5">
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel('prev')}
                aria-label="Previous Google reviews"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:border-[#0098D4] hover:text-[#0098D4] text-slate-600 flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('next')}
                aria-label="Next Google reviews"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:border-[#0098D4] hover:text-[#0098D4] text-slate-600 flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              ref={carouselRef}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3"
              style={{ scrollbarWidth: 'none' }}
            >
              {reviews.map((rev, idx) => (
                <div
                  key={rev.reviewId || idx}
                  className="snap-start shrink-0 w-[88%] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
                >
                  <GoogleReviewCard review={rev} />
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
