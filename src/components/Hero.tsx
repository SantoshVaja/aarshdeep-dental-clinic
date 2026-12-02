import {useState} from 'react';
import {Phone, CalendarCheck, MapPin, Star, Clock, ExternalLink} from 'lucide-react';
import {CLINIC_IMAGES, CLINIC_INFO, GOOGLE_PROFILE_CONFIG} from '../data/clinicConfig';
import {useClinicPlaces} from '../context/ClinicPlacesContext';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({onBookClick}: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const {placeData, isLoading} = useClinicPlaces();

  const googleListingHref = placeData?.googleMapsUri || GOOGLE_PROFILE_CONFIG.listingUrl;
  const hasLiveRating = typeof placeData?.rating === 'number';
  const hasLiveCount = typeof placeData?.userRatingCount === 'number';

  return (
    <section
      id="top"
      className="bg-gradient-to-b from-[#FFFFFF] via-[#F7FAFC] to-[#F7FAFC] border-b border-slate-200/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#21A6A1] tracking-wide mb-3">
              Raiya Road, Raiya Chowk <span aria-hidden="true">·</span> Rajkot, Gujarat
            </p>

            <h1
              className="font-display font-bold tracking-tight text-[#1B2938] leading-[1.12] mb-5"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                textWrap: 'balance',
              }}
            >
              Your Smile Deserves the Best Care
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
              Professional dental care for healthy, confident smiles in Rajkot. Clear explanations,
              gentle consultations, and clean clinical standards tailored to your comfort.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white bg-[#1769AA] hover:bg-[#13558B] rounded-xl shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" />
                <span>Book an Appointment</span>
              </button>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-[#1769AA] bg-white border border-slate-300 hover:border-[#1769AA] hover:bg-slate-50 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call the Clinic</span>
              </a>
            </div>

            {/* Live Google Business Profile Rating Summary */}
            <div className="pt-5 border-t border-slate-200/80">
              <a
                href={googleListingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-row items-center justify-between sm:justify-start gap-2 sm:gap-3 w-full sm:w-fit text-xs sm:text-sm font-medium text-[#1B2938] hover:text-[#1769AA] transition-colors group"
              >
                <span className="inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0">
                  <span
                    className="inline-flex items-center gap-0.5 text-amber-500 shrink-0"
                    aria-hidden="true"
                  >
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-500" />
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-500" />
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-500" />
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-500" />
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-500" />
                  </span>
                  {hasLiveRating ? (
                    <span className="tabular-nums font-semibold whitespace-nowrap">
                      <span className="sm:hidden">
                        {placeData!.rating!.toFixed(1)}
                        {hasLiveCount
                          ? ` (${placeData!.userRatingCount!.toLocaleString('en-IN')})`
                          : ''}
                      </span>
                      <span className="hidden sm:inline">
                        {placeData!.rating!.toFixed(1)} on Google
                        {hasLiveCount
                          ? ` (${placeData!.userRatingCount!.toLocaleString('en-IN')} reviews)`
                          : ''}
                      </span>
                    </span>
                  ) : (
                    <span className="font-semibold whitespace-nowrap">
                      <span className="sm:hidden">
                        {isLoading ? 'Loading...' : 'Google Rating'}
                      </span>
                      <span className="hidden sm:inline">
                        {isLoading ? 'Loading Google rating...' : 'Google Business Profile'}
                      </span>
                    </span>
                  )}
                </span>

                <span className="hidden sm:inline text-slate-400 shrink-0" aria-hidden="true">
                  ·
                </span>

                <span className="text-slate-600 group-hover:text-[#1769AA] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                  <span>View live patient reviews</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm min-h-[280px] sm:min-h-[360px] lg:min-h-[440px]">
              {!imageError ? (
                <img
                  src={CLINIC_IMAGES.heroSuite}
                  alt="Clean modern dental treatment suite at Aarshdeep Dental Clinic on Raiya Road, Rajkot"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EBF4FB] via-white to-[#E6F7F6]">
                  <span className="font-display text-xl font-bold text-[#1769AA] mb-2">
                    {CLINIC_INFO.name}
                  </span>
                  <span className="text-sm text-slate-600">{CLINIC_INFO.address.shortArea}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quick Clinic Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200/90 px-5 py-4 flex items-start gap-3.5">
            <MapPin className="w-5 h-5 text-[#1769AA] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 mb-0.5">Clinic Location</p>
              <p className="text-sm font-semibold text-[#1B2938] leading-snug">
                Ambika Shopping Complex, 32–36, Raiya Road
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/90 px-5 py-4 flex items-start gap-3.5">
            <Clock className="w-5 h-5 text-[#21A6A1] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 mb-0.5">Opening Hours</p>
              <p className="text-sm font-semibold text-[#1B2938] tabular-nums leading-snug">
                Mon – Sat · 9:00 AM – 8:00 PM
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/90 px-5 py-4 flex items-start gap-3.5">
            <Phone className="w-5 h-5 text-[#1769AA] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 mb-0.5">Direct Phone</p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="text-sm font-semibold text-[#1B2938] hover:text-[#1769AA] transition-colors tabular-nums leading-snug block"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/90 px-5 py-4 flex items-start gap-3.5">
            <CalendarCheck className="w-5 h-5 text-[#21A6A1] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 mb-0.5">Consultation</p>
              <button
                type="button"
                onClick={onBookClick}
                className="text-sm font-semibold text-[#1769AA] hover:underline text-left cursor-pointer leading-snug"
              >
                Request an Appointment →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
