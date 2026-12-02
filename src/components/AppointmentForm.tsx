import { useEffect, useState, type FormEvent } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  Phone,
  AlertCircle,
} from 'lucide-react';
import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  PREFERRED_TIME_SLOTS,
} from '../data/clinicConfig';

interface AppointmentFormProps {
  selectedTreatment: string;
  onClearSelectedTreatment?: () => void;
}

interface FormValues {
  patientName: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  treatment: string;
  message: string;
}

interface FormErrors {
  patientName?: string;
  phone?: string;
  preferredDate?: string;
  preferredTime?: string;
  treatment?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AppointmentForm({
  selectedTreatment,
  onClearSelectedTreatment,
}: AppointmentFormProps) {
  const enabledServices = DENTAL_SERVICES.filter((s) => s.enabled);
  const todayStr = getTodayIsoDate();

  const [values, setValues] = useState<FormValues>({
    patientName: '',
    phone: '',
    preferredDate: '',
    preferredTime: PREFERRED_TIME_SLOTS[0],
    treatment: selectedTreatment || enabledServices[0]?.name || 'General Dental Consultation',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<FormValues | null>(null);

  useEffect(() => {
    if (selectedTreatment) {
      setValues((prev) => ({ ...prev, treatment: selectedTreatment }));
      setSubmittedEnquiry(null);
    }
  }, [selectedTreatment]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.patientName.trim() || form.patientName.trim().length < 2) {
      nextErrors.patientName = 'Please enter the patient name (at least 2 characters).';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile or phone number.';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred appointment date.';
    } else {
      const chosenDate = new Date(`${form.preferredDate}T00:00:00`);
      if (chosenDate.getDay() === 0) {
        nextErrors.preferredDate =
          'The clinic is listed as closed on Sundays. Please choose Monday to Saturday.';
      }
    }

    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Please choose a preferred time window.';
    }

    if (!form.treatment) {
      nextErrors.treatment = 'Please select your dental concern or treatment.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedEnquiry({ ...values });
  };

  const handleReset = () => {
    setSubmittedEnquiry(null);
    setErrors({});
    setValues({
      patientName: '',
      phone: '',
      preferredDate: '',
      preferredTime: PREFERRED_TIME_SLOTS[0],
      treatment: enabledServices[0]?.name || 'General Dental Consultation',
      message: '',
    });
    if (onClearSelectedTreatment) {
      onClearSelectedTreatment();
    }
  };

  const buildWhatsAppEnquiryLink = (enquiry: FormValues): string => {
    const lines = [
      `Hello ${CLINIC_INFO.name}, I would like to request an appointment enquiry:`,
      `Name: ${enquiry.patientName.trim()}`,
      `Phone: ${enquiry.phone.trim()}`,
      `Preferred Date: ${enquiry.preferredDate}`,
      `Preferred Time: ${enquiry.preferredTime}`,
      `Dental Concern: ${enquiry.treatment}`,
      enquiry.message.trim() ? `Notes: ${enquiry.message.trim()}` : '',
    ].filter(Boolean);

    return `${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section
      id="book-appointment"
      className="py-16 lg:py-24 bg-white border-b border-slate-200/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Context & Assurance */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#21A6A1] mb-2">Appointment Enquiry</p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1B2938] mb-4"
              style={{ textWrap: 'balance' }}
            >
              Request Your Dental Visit
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              Share your preferred date, time window, and dental concern. Our clinic team will
              review availability and confirm your appointment time directly by phone or WhatsApp.
            </p>

            <div className="bg-[#F7FAFC] rounded-xl border border-slate-200/90 p-5 space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1">Need immediate assistance?</p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-base font-bold text-[#1769AA] hover:underline tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="pt-3 border-t border-slate-200/80">
                <p className="text-xs font-semibold text-slate-500 mb-2">
                  Message via WhatsApp
                </p>
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#21A6A1] hover:bg-[#1B8A86] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-200/80">
                Submitting this enquiry does not automatically confirm a slot. Clinic staff will
                contact you to confirm your visit timing.
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7FAFC] rounded-2xl border border-slate-200/90 p-6 sm:p-8">
              {submittedEnquiry ? (
                <div role="status" aria-live="polite" className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-[#21A6A1] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#1B2938] mb-1">
                        Appointment Enquiry Received
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Thank you, <span className="font-semibold text-[#1B2938]">{submittedEnquiry.patientName}</span>. Your request for{' '}
                        <span className="font-semibold text-[#1B2938]">{submittedEnquiry.treatment}</span> on{' '}
                        <span className="font-semibold tabular-nums text-[#1B2938]">{submittedEnquiry.preferredDate}</span> ({submittedEnquiry.preferredTime}) is ready.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-slate-200 p-4 text-sm text-slate-600">
                    <p className="font-semibold text-[#1B2938] mb-1">
                      Important Note on Confirmation
                    </p>
                    <p className="leading-relaxed">
                      Your appointment is <strong>not yet confirmed</strong> until our clinic team
                      confirms the slot with you. For faster response, send your enquiry directly
                      to our clinic WhatsApp or call{' '}
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-semibold text-[#1769AA] hover:underline tabular-nums"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                    <a
                      href={buildWhatsAppEnquiryLink(submittedEnquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#21A6A1] hover:bg-[#1B8A86] rounded-xl transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>Send Enquiry on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] text-sm font-semibold text-[#1B2938] bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="patientName"
                        className="block text-sm font-semibold text-[#1B2938] mb-1.5"
                      >
                        Patient Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="patientName"
                        name="patientName"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.patientName}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, patientName: e.target.value }));
                          if (errors.patientName) {
                            setErrors((prev) => ({ ...prev, patientName: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.patientName)}
                        aria-describedby={errors.patientName ? 'patientName-error' : undefined}
                        placeholder="Enter full name"
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white rounded-lg border text-[#1B2938] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1769AA]/25 focus:border-[#1769AA] ${
                          errors.patientName ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.patientName && (
                        <p
                          id="patientName-error"
                          className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.patientName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-[#1B2938] mb-1.5"
                      >
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        placeholder="+91 98XXX XXXXX"
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white rounded-lg border text-[#1B2938] placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1769AA]/25 focus:border-[#1769AA] ${
                          errors.phone ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="phone-error"
                          className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-sm font-semibold text-[#1B2938] mb-1.5"
                      >
                        Preferred Date <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        min={todayStr}
                        required
                        value={values.preferredDate}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, preferredDate: e.target.value }));
                          if (errors.preferredDate) {
                            setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'preferredDate-error' : undefined}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white rounded-lg border text-[#1B2938] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1769AA]/25 focus:border-[#1769AA] ${
                          errors.preferredDate ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p
                          id="preferredDate-error"
                          className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="preferredTime"
                        className="block text-sm font-semibold text-[#1B2938] mb-1.5"
                      >
                        Preferred Time <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="preferredTime"
                        name="preferredTime"
                        required
                        value={values.preferredTime}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, preferredTime: e.target.value }));
                          if (errors.preferredTime) {
                            setErrors((prev) => ({ ...prev, preferredTime: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredTime)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white rounded-lg border border-slate-300 text-[#1B2938] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/25 focus:border-[#1769AA]"
                      >
                        {PREFERRED_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="treatment"
                      className="block text-sm font-semibold text-[#1B2938] mb-1.5"
                    >
                      Dental Concern / Treatment <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="treatment"
                      name="treatment"
                      required
                      value={values.treatment}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, treatment: e.target.value }));
                        if (errors.treatment) {
                          setErrors((prev) => ({ ...prev, treatment: undefined }));
                        }
                      }}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white rounded-lg border border-slate-300 text-[#1B2938] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/25 focus:border-[#1769AA]"
                    >
                      {enabledServices.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.name}
                        </option>
                      ))}
                      <option value="Other Dental Concern">Other Dental Concern</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-[#1B2938] mb-1.5"
                    >
                      Additional Message <span className="text-xs font-normal text-slate-500">(Optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={values.message}
                      onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="Briefly share any discomfort, questions, or preferred callback details"
                      className="w-full px-3.5 py-2.5 text-sm bg-white rounded-lg border border-slate-300 text-[#1B2938] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1769AA]/25 focus:border-[#1769AA]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] text-sm font-semibold text-white bg-[#1769AA] hover:bg-[#13558B] rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA]"
                  >
                    <CalendarCheck className="w-4 h-4 shrink-0" />
                    <span>Submit Appointment Enquiry</span>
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
