import { useState } from 'react';
import {
  CLINIC_IMAGES,
  DENTAL_SERVICES,
  type ServiceCategory,
} from '../data/clinicConfig';
import { ServiceCard } from './ServiceCard';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'All',
  'General & Preventive',
  'Restorative & Surgical',
  'Cosmetic & Orthodontics',
  'Family Care',
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [imageError, setImageError] = useState(false);

  const enabledServices = DENTAL_SERVICES.filter((service) => service.enabled);
  const filteredServices =
    activeCategory === 'All'
      ? enabledServices
      : enabledServices.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="py-16 lg:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header + Featured Clinical Consultation Highlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#21A6A1] mb-2">Dental Services</p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1B2938] mb-4"
              style={{ textWrap: 'balance' }}
            >
              Comprehensive Oral Healthcare for Every Stage of Life
            </h2>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              From routine check-ups and cleanings to restorative procedures, dental implants, and
              smile care, every treatment begins with an in-clinic evaluation and clear guidance on
              suitable options.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#F7FAFC] aspect-[4/3]">
              {!imageError ? (
                <img
                  src={CLINIC_IMAGES.consultationCare}
                  alt="Dental consultation explaining tooth anatomy and treatment options at Aarshdeep Dental Clinic"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F7FAFC] to-[#EBF4FB]">
                  <p className="font-display font-semibold text-[#1B2938]">
                    Personalized Dental Consultations
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    Clear explanations before every treatment
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          className="mb-8 flex items-center gap-1.5 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Filter dental services by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 min-h-[40px] text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] ${
                  isActive
                    ? 'bg-[#1769AA] text-white'
                    : 'bg-[#F7FAFC] text-slate-600 hover:text-[#1B2938] hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onBookConsultation={onSelectService}
            />
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Specific treatment suitability and clinical plans are confirmed after an in-person dental
          examination at the clinic.
        </p>
      </div>
    </section>
  );
}
