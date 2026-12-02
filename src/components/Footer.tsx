import { CLINIC_INFO, DOCTOR_PROFILE } from '../data/clinicConfig';
import { ClinicLogo } from './ClinicLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1B2938] text-slate-300 py-12 lg:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-700/70">
          {/* Clinic Brand & Address */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <ClinicLogo className="w-8 h-8 shrink-0" />
              <span className="font-display text-lg font-bold text-white">
                {CLINIC_INFO.name}
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {CLINIC_INFO.address.full}
            </p>
            <p className="text-sm text-slate-300">
              {DOCTOR_PROFILE.name}, {DOCTOR_PROFILE.qualification} ({DOCTOR_PROFILE.designation})
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="font-display text-sm font-semibold text-white">Navigation</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About the Clinic
                </a>
              </li>
              <li>
                <a href="#doctor" className="hover:text-white transition-colors">
                  Doctor Profile
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Dental Services
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Patient Reviews
                </a>
              </li>
              <li>
                <a href="#book-appointment" className="hover:text-white transition-colors">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4 space-y-2.5">
            <p className="font-display text-sm font-semibold text-white">Contact &amp; Timings</p>
            <p className="text-sm tabular-nums">
              Phone:{' '}
              <a
                href={CLINIC_INFO.phoneHref}
                className="text-white font-medium hover:underline"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </p>
            <p className="text-sm tabular-nums">Mon – Sat: 9:00 AM – 8:00 PM · Sun: Closed</p>
            <div className="pt-2 flex flex-wrap gap-4 text-sm">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5CD3CE] hover:underline"
              >
                WhatsApp Enquiry
              </a>
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5CD3CE] hover:underline"
              >
                Google Maps Directions
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {year} {CLINIC_INFO.name}, Rajkot. All rights reserved.
          </p>
          <p>
            Appointment requests are subject to direct confirmation by the clinic.
          </p>
        </div>
      </div>
    </footer>
  );
}
