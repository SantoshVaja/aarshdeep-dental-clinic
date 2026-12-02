import { useState } from 'react';
import { Check } from 'lucide-react';
import { CLINIC_COMMITMENTS, CLINIC_IMAGES } from '../data/clinicConfig';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Clinic Hygiene & Interior Imagery */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F7FAFC] min-h-[280px] sm:min-h-[340px]">
              {!imageError ? (
                <img
                  src={CLINIC_IMAGES.hygieneSuite}
                  alt="Sterilized dental instruments and clean clinical counter at Aarshdeep Dental Clinic"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F7FAFC] to-[#EBF4FB]">
                  <p className="font-display font-semibold text-[#1B2938]">
                    Cleanliness &amp; Clinical Care
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    Aarshdeep Dental Clinic, Rajkot
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Clinic Values & Commitment */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#21A6A1] mb-2">About the Clinic</p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1B2938] mb-4"
              style={{ textWrap: 'balance' }}
            >
              Calm, Hygienic &amp; Transparent Dental Care in Rajkot
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-8 max-w-2xl">
              At Aarshdeep Dental Clinic on Raiya Road, every visit centers on patient comfort,
              clean clinical standards, and straightforward communication so you can make confident
              decisions about your oral health.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {CLINIC_COMMITMENTS.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-md bg-[#21A6A1]/10 text-[#21A6A1] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[2.25]" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#1B2938] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
