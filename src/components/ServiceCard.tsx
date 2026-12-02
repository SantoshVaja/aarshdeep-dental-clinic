import {
  Stethoscope,
  ClipboardCheck,
  Sparkles,
  ShieldCheck,
  Layers,
  Scissors,
  Anchor,
  SlidersHorizontal,
  Smile,
  Sun,
  Puzzle,
  Heart,
  ArrowRight,
} from 'lucide-react';
import type { DentalService, ServiceIconKey } from '../data/clinicConfig';

interface ServiceCardProps {
  service: DentalService;
  onBookConsultation: (serviceName: string) => void;
}

const SERVICE_ICONS: Record<ServiceIconKey, typeof Stethoscope> = {
  stethoscope: Stethoscope,
  clipboard: ClipboardCheck,
  sparkles: Sparkles,
  shield: ShieldCheck,
  layers: Layers,
  scissors: Scissors,
  anchor: Anchor,
  sliders: SlidersHorizontal,
  smile: Smile,
  sun: Sun,
  puzzle: Puzzle,
  heart: Heart,
};

export function ServiceCard({ service, onBookConsultation }: ServiceCardProps) {
  const Icon = SERVICE_ICONS[service.icon];

  return (
    <article className="bg-white rounded-xl border border-slate-200/90 p-6 flex flex-col justify-between hover:border-[#1769AA]/40 transition-colors duration-150">
      <div>
        <div className="flex items-center justify-between gap-4 mb-4">
          <span className="w-10 h-10 rounded-lg bg-[#1769AA]/8 text-[#1769AA] flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </span>
          <span className="text-xs font-semibold text-slate-400 tabular-nums">
            {service.number}
          </span>
        </div>

        <p className="text-xs font-medium text-[#21A6A1] mb-1.5">{service.category}</p>

        <h3 className="font-display text-lg font-bold text-[#1B2938] leading-snug mb-2.5">
          {service.name}
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed mb-6">{service.shortDescription}</p>
      </div>

      <div className="pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={() => onBookConsultation(service.name)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769AA] hover:text-[#13558B] py-1.5 min-h-[40px] cursor-pointer whitespace-nowrap group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769AA] rounded-md"
        >
          <span>Book Consultation</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}
