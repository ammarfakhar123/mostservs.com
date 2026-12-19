import React, { useState } from 'react';
import { Star } from 'lucide-react';

const MAX_PREVIEW_CHARS = 165;

const GOOGLE_AVATAR_COLORS = [
  '#1A73E8',
  '#0F9D58',
  '#E37400',
  '#9334E6',
  '#D93025',
  '#00897B',
  '#3F51B5',
  '#C2185B',
];

function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'G';
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getAvatarColor(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return GOOGLE_AVATAR_COLORS[Math.abs(hash) % GOOGLE_AVATAR_COLORS.length];
}

function formatReviewDate(dateStr) {
  if (!dateStr) return '';
  // Keep human relative labels like "3 months ago", "a year ago" as-is
  if (/ago$/i.test(String(dateStr).trim())) return String(dateStr).trim();
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return String(dateStr);
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function GoogleMark({ className = 'w-4 h-4' }) {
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

export default function GoogleReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const reviewerName = review?.reviewer?.displayName || 'Google Reviewer';
  const reviewerMeta = review?.reviewer?.meta || '';
  const profileUrl = review?.reviewer?.profileUrl || '';
  const avatarUrl = review?.reviewer?.profilePhotoUrl || '';
  const rating = Math.min(5, Math.max(1, Math.round(Number(review?.starRating) || 5)));
  const text = (review?.comment || '').trim();
  const formattedDate = formatReviewDate(review?.updateTime || review?.createTime);

  const isLong = text.length > MAX_PREVIEW_CHARS;
  const displayedText =
    isLong && !expanded ? `${text.slice(0, MAX_PREVIEW_CHARS).trimEnd()}...` : text;

  const nameContent = (
    <span className="text-sm font-bold text-[#070E1A] hover:text-[#1A73E8] transition-colors truncate block">
      {reviewerName}
    </span>
  );

  return (
    <article className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-shadow duration-200 flex flex-col justify-between h-full">
      <div>
        {/* Reviewer Header */}
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-3 min-w-0">
            {avatarUrl && !imgError ? (
              <img
                src={avatarUrl}
                alt={reviewerName}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
              />
            ) : (
              <div
                className="w-10 h-10 rounded-full text-white font-semibold text-sm flex items-center justify-center shrink-0"
                style={{ backgroundColor: getAvatarColor(reviewerName) }}
              >
                {getInitials(reviewerName)}
              </div>
            )}

            <div className="min-w-0">
              {profileUrl ? (
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate"
                >
                  {nameContent}
                </a>
              ) : (
                nameContent
              )}
              <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                {reviewerMeta ? `${reviewerMeta} · ${formattedDate}` : formattedDate}
              </p>
            </div>
          </div>

          <GoogleMark className="w-4 h-4 shrink-0 mt-1" />
        </div>

        {/* Google Star Row */}
        <div
          className="flex items-center gap-0.5 mb-3"
          aria-label={`Rated ${rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < rating
                  ? 'text-[#FBBC04] fill-[#FBBC04]'
                  : 'text-slate-200 fill-slate-200'
              }`}
            />
          ))}
        </div>

        {/* Authentic Review Text */}
        <p className="text-[13.5px] text-slate-700 leading-relaxed whitespace-pre-line">
          {displayedText}
        </p>
      </div>

      {/* Read More Toggle */}
      {isLong && (
        <div className="pt-3.5 mt-1">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="text-xs font-semibold text-slate-500 hover:text-[#1A73E8] transition-colors cursor-pointer"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        </div>
      )}
    </article>
  );
}
