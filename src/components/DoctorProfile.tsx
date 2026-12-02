import { useState } from 'react';
import { Award, Stethoscope, CalendarCheck } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/clinicConfig';

interface DoctorProfileProps {
  onBookWithDoctor: () => void;
}

export function DoctorProfile({ onBookWithDoctor }: DoctorProfileProps) {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section id="doctor" className="py-16 lg:py-24 bg-[#F7FAFC] border-b border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Portrait / Dignified Clinical Monogram Frame */}
            <div className="lg:col-span-4">
              {DOCTOR_PROFILE.photoUrl && !photoError ? (
                <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                  <img
                    src={DOCTOR_PROFILE.photoUrl}
                    alt={`${DOCTOR_PROFILE.name}, ${DOCTOR_PROFILE.qualification} - ${DOCTOR_PROFILE.designation}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-[4/4.3] rounded-2xl border border-slate-200 bg-gradient-to-br from-[#F7FAFC] via-white to-[#EBF4FB] p-8 flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 rounded-2xl bg-[#1769AA]/10 border border-[#1769AA]/20 flex items-center justify-center mb-5">
                    <span className="font-display text-3xl font-bold tracking-tight text-[#1769AA]">
                      AM
                    </span>
                  </div>
                  <p className="font-display text-lg font-bold text-[#1B2938]">
                    {DOCTOR_PROFILE.name}
                  </p>
                  <p className="text-sm text-[#21A6A1] font-medium mt-1">
                    {DOCTOR_PROFILE.qualification} <span aria-hidden="true">·</span>{' '}
                    {DOCTOR_PROFILE.designation}
                  </p>
                </div>
              )}
            </div>

            {/* Doctor Details & Verified Specialties */}
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-[#21A6A1] mb-2">Meet the Doctor</p>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1B2938]">
                  {DOCTOR_PROFILE.name}
                </h2>
                <span className="text-base sm:text-lg font-semibold text-[#1769AA]">
                  {DOCTOR_PROFILE.qualification}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600 mb-6">
                <Stethoscope className="w-4 h-4 text-[#21A6A1] shrink-0" />
                <span>{DOCTOR_PROFILE.designation}</span>
                <span aria-hidden="true">·</span>
                <span>Aarshdeep Dental Clinic, Rajkot</span>
              </div>

              <p className="text-base text-slate-600 leading-relaxed mb-7 max-w-2xl">
                {DOCTOR_PROFILE.introduction}
              </p>

              <div className="border-t border-slate-200/80 pt-6 mb-7">
                <p className="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#1769AA]" />
                  <span>Listed Areas of Focus</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DOCTOR_PROFILE.specialties.map((specialty) => (
                    <div
                      key={specialty}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#1B2938] bg-[#F7FAFC] border border-slate-200/80 rounded-lg px-4 py-2.5"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-sm bg-[#21A6A1] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{specialty}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={onBookWithDoctor}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#1769AA] hover:bg-[#13558B] rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" />
                <span>Schedule a Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
