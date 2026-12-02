import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Send,
} from 'lucide-react';
import {CLINIC_INFO, OPENING_HOURS} from '../data/clinicConfig';
import {useClinicPlaces} from '../context/ClinicPlacesContext';
import {ClinicMap} from './ClinicMap';

export function ContactSection() {
  const {placeData} = useClinicPlaces();
  const todayIndex = new Date().getDay(); // 0 = Sun, 1 = Mon, ...
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const currentDayName = dayNames[todayIndex];
  const mapsDirectionsUrl = placeData?.googleMapsUri || CLINIC_INFO.googleMapsUrl;

  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const digits = contactPhone.replace(/\D/g, '');
    if (!contactName.trim() || contactName.trim().length < 2) {
      setContactError('Please enter your name.');
      return;
    }
    if (digits.length < 10 || digits.length > 13) {
      setContactError('Please enter a valid phone number.');
      return;
    }
    if (!contactMessage.trim()) {
      setContactError('Please enter your question or message.');
      return;
    }

    setContactError(null);
    setContactSubmitted(true);
  };

  const whatsappContactMsg = `${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hello ${CLINIC_INFO.name},\nName: ${contactName.trim()}\nPhone: ${contactPhone.trim()}\nMessage: ${contactMessage.trim()}`
  )}`;

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#F7FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-sm font-semibold text-[#21A6A1] mb-2">Contact &amp; Location</p>
          <h2
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1B2938]"
            style={{textWrap: 'balance'}}
          >
            Visit Aarshdeep Dental Clinic in Rajkot
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Clinic Address, Phone, Hours & Actions */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 space-y-6">
              <div>
                <h3 className="font-display text-xl font-bold text-[#1B2938] mb-3">
                  {CLINIC_INFO.name}
                </h3>
                <div className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                  <MapPin className="w-5 h-5 text-[#1769AA] shrink-0 mt-0.5" />
                  <address className="not-italic">
                    {CLINIC_INFO.address.line1},
                    <br />
                    {CLINIC_INFO.address.line2},
                    <br />
                    {CLINIC_INFO.address.line3}
                  </address>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500 mb-2">Phone &amp; WhatsApp</p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-lg font-bold text-[#1769AA] hover:underline tabular-nums mb-4"
                >
                  <Phone className="w-5 h-5 shrink-0" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#1769AA] hover:bg-[#13558B] rounded-xl transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>Call Clinic</span>
                  </a>

                  <a
                    href={CLINIC_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#21A6A1] hover:bg-[#1B8A86] rounded-xl transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[#1B2938] bg-[#F7FAFC] border border-slate-300 hover:border-[#1769AA] rounded-xl transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-4 h-4 shrink-0 text-[#1769AA]" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-4">
                <Clock className="w-5 h-5 text-[#21A6A1] shrink-0" />
                <h3 className="font-display text-lg font-bold text-[#1B2938]">Opening Hours</h3>
              </div>

              <dl className="divide-y divide-slate-100 text-sm">
                {OPENING_HOURS.map((entry) => {
                  const isToday = entry.day === currentDayName;
                  return (
                    <div
                      key={entry.day}
                      className={`py-2.5 flex items-center justify-between gap-4 ${
                        isToday ? 'font-semibold text-[#1B2938]' : 'text-slate-600'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{entry.day}</span>
                        {isToday && (
                          <span className="text-xs font-medium text-[#21A6A1]">Today</span>
                        )}
                      </dt>
                      <dd
                        className={`tabular-nums ${
                          entry.isClosed ? 'text-slate-400' : ''
                        }`}
                      >
                        {entry.hours}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                Hours shown reflect the clinic’s publicly listed schedule. Please call{' '}
                <a href={CLINIC_INFO.phoneHref} className="text-[#1769AA] hover:underline tabular-nums">
                  {CLINIC_INFO.phoneDisplay}
                </a>{' '}
                to confirm holiday or evening timings before visiting.
              </p>
            </div>
          </div>

          {/* Interactive Google Map & Quick Contact Enquiry */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col">
              <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold text-[#1B2938]">
                    Raiya Road Clinic Map
                  </p>
                  <p className="text-xs text-slate-500">
                    Ambika Shopping Complex, near Raiya Chowk, Rajkot
                  </p>
                </div>
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1769AA] hover:underline whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open in Google Maps</span>
                </a>
              </div>

              <ClinicMap />
            </div>

            {/* Quick General Contact Form */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-[#1B2938] mb-1">
                Send a Quick Enquiry
              </h3>
              <p className="text-sm text-slate-600 mb-5">
                Have a general question about directions, timings, or dental consultations?
              </p>

              {contactSubmitted ? (
                <div role="status" className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#21A6A1] shrink-0 mt-0.5" />
                    <p className="text-sm text-[#1B2938] leading-relaxed">
                      Thank you, <span className="font-semibold">{contactName}</span>. Your message
                      is ready to send directly to the clinic on WhatsApp, or you may call{' '}
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-semibold text-[#1769AA] hover:underline tabular-nums"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={whatsappContactMsg}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#21A6A1] hover:bg-[#1B8A86] rounded-xl transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continue to WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setContactSubmitted(false);
                        setContactName('');
                        setContactPhone('');
                        setContactMessage('');
                      }}
                      className="px-4 py-2.5 min-h-[44px] text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                    >
                      New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contactName"
                        className="block text-xs font-semibold text-[#1B2938] mb-1"
                      >
                        Your Name
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#F7FAFC] rounded-lg border border-slate-300 text-[#1B2938] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1769AA]/25 focus:border-[#1769AA]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contactPhone"
                        className="block text-xs font-semibold text-[#1B2938] mb-1"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contactPhone"
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#F7FAFC] rounded-lg border border-slate-300 text-[#1B2938] placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1769AA]/25 focus:border-[#1769AA]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contactMessage"
                      className="block text-xs font-semibold text-[#1B2938] mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="contactMessage"
                      rows={2}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="How can our clinic assist you?"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAFC] rounded-lg border border-slate-300 text-[#1B2938] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1769AA]/25 focus:border-[#1769AA]"
                    />
                  </div>

                  {contactError && (
                    <p className="text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{contactError}</span>
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#1769AA] hover:bg-[#13558B] rounded-xl transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 shrink-0" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
