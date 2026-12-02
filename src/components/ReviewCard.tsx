import {Star, ExternalLink} from 'lucide-react';
import type {LiveGoogleReview} from '../context/ClinicPlacesContext';

interface ReviewCardProps {
  review: LiveGoogleReview;
}

export function ReviewCard({review}: ReviewCardProps) {
  return (
    <article className="bg-white rounded-xl border border-slate-200/90 p-6 flex flex-col justify-between">
      <div>
        <div
          className="flex items-center justify-between gap-2 mb-3"
          aria-label={`${review.rating} out of 5 stars`}
        >
          <div className="flex items-center gap-1">
            {Array.from({length: 5}).map((_, index) => (
              <Star
                key={index}
                className={`w-4 h-4 ${
                  index < Math.round(review.rating)
                    ? 'fill-amber-400 text-amber-500'
                    : 'text-slate-200'
                }`}
              />
            ))}
          </div>
          {review.relativeTime && (
            <span className="text-xs text-slate-500">{review.relativeTime}</span>
          )}
        </div>

        {review.text ? (
          <p className="text-sm text-[#1B2938] leading-relaxed mb-5 line-clamp-5">
            "{review.text}"
          </p>
        ) : (
          <p className="text-sm text-slate-500 italic mb-5">
            Rated {review.rating} out of 5 stars on Google.
          </p>
        )}
      </div>

      {/* Mandatory Google Maps Author Attribution */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          {review.authorPhotoUri ? (
            <img
              src={review.authorPhotoUri}
              alt={`${review.authorName} profile`}
              referrerPolicy="no-referrer"
              className="w-7 h-7 rounded-full object-cover shrink-0 border border-slate-200"
            />
          ) : (
            <span
              className="w-7 h-7 rounded-full bg-[#1769AA]/10 text-[#1769AA] font-semibold flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              {review.authorName.charAt(0).toUpperCase()}
            </span>
          )}

          {review.authorUri ? (
            <a
              href={review.authorUri}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1B2938] hover:text-[#1769AA] truncate inline-flex items-center gap-1"
            >
              <span className="truncate">{review.authorName}</span>
              <ExternalLink className="w-3 h-3 shrink-0 text-slate-400" />
            </a>
          ) : (
            <span className="font-semibold text-[#1B2938] truncate">
              {review.authorName}
            </span>
          )}
        </div>

        <span className="text-slate-400 shrink-0">Google</span>
      </div>
    </article>
  );
}
