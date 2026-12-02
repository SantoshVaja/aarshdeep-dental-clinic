import {
  Star,
  ExternalLink,
  MessageSquareQuote,
  ShieldCheck,
  Loader2,
} from 'lucide-react';
import {GOOGLE_PROFILE_CONFIG} from '../data/clinicConfig';
import {useClinicPlaces} from '../context/ClinicPlacesContext';
import {ReviewCard} from './ReviewCard';

export function ReviewsSection() {
  const {placeData, isLoading, error} = useClinicPlaces();

  const listingUrl = placeData?.googleMapsUri || GOOGLE_PROFILE_CONFIG.listingUrl;
  const liveRating = typeof placeData?.rating === 'number' ? placeData.rating : null;
  const liveCount =
    typeof placeData?.userRatingCount === 'number' ? placeData.userRatingCount : null;
  const liveReviews = placeData?.reviews ?? [];

  return (
    <section id="reviews" className="py-16 lg:py-24 bg-[#F7FAFC] border-b border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#21A6A1] mb-2">Patient Reviews</p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1B2938]"
              style={{textWrap: 'balance'}}
            >
              Genuine Patient Reviews from Google
            </h2>
          </div>

          <a
            href={listingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#1769AA] hover:bg-[#13558B] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
          >
            <span>Read More Reviews on Google</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Live Google Business Profile Summary Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 lg:p-10 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-200/80 pb-6 lg:pb-0 lg:pr-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1769AA] mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>Live Google Business Profile</span>
              </div>

              {isLoading ? (
                <div className="flex items-center gap-2.5 py-4 text-sm text-slate-600">
                  <Loader2 className="w-5 h-5 animate-spin text-[#1769AA]" />
                  <span>Loading live rating &amp; reviews from Google...</span>
                </div>
              ) : liveRating !== null ? (
                <div>
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-display text-4xl sm:text-5xl font-bold text-[#1B2938] tabular-nums">
                      {liveRating.toFixed(1)}
                    </span>
                    <div>
                      <div className="flex items-center gap-1 mb-1" aria-label={`${liveRating} out of 5 stars`}>
                        {Array.from({length: 5}).map((_, index) => (
                          <Star
                            key={index}
                            className={`w-4 h-4 ${
                              index < Math.round(liveRating)
                                ? 'fill-amber-400 text-amber-500'
                                : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      {liveCount !== null && (
                        <p className="text-xs text-slate-600 tabular-nums font-medium">
                          Based on {liveCount.toLocaleString('en-IN')} live Google reviews
                        </p>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed mt-3">
                    Retrieved directly from Google Maps for {placeData?.displayName || 'Aarshdeep Dental Clinic'}.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="font-display text-lg font-bold text-[#1B2938] mb-1">
                    Verified on Google Maps
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {error ||
                      'Live rating and patient reviews are maintained directly on Google Maps.'}
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-lg bg-[#21A6A1]/10 text-[#21A6A1] flex items-center justify-center shrink-0">
                  <MessageSquareQuote className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#1B2938] mb-1.5">
                    Authentic Patient Experiences
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Ratings and recent reviews below are fetched directly from Aarshdeep Dental
                    Clinic’s Google Business Profile. Click any reviewer name or open Google Maps to
                    read the complete review history.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={listingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-[#1769AA] bg-[#F7FAFC] border border-slate-300 hover:border-[#1769AA] hover:bg-slate-50 rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>Open Google Maps Listing</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Live Google Reviews Grid */}
        {!isLoading && liveReviews.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {liveReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
