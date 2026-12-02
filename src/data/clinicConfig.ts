export interface OpeningHourEntry {
  day: string;
  shortDay: string;
  hours: string;
  isClosed?: boolean;
}

export type ServiceCategory =
  | 'All'
  | 'General & Preventive'
  | 'Restorative & Surgical'
  | 'Cosmetic & Orthodontics'
  | 'Family Care';

export type ServiceIconKey =
  | 'stethoscope'
  | 'clipboard'
  | 'sparkles'
  | 'shield'
  | 'layers'
  | 'scissors'
  | 'anchor'
  | 'sliders'
  | 'smile'
  | 'sun'
  | 'puzzle'
  | 'heart';

export interface DentalService {
  id: string;
  number: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  shortDescription: string;
  icon: ServiceIconKey;
  enabled: boolean;
}

export interface VerifiedPatientReview {
  id: string;
  reviewerName: string;
  rating: number;
  text: string;
  dateLabel?: string;
}

export const CLINIC_INFO = {
  name: 'Aarshdeep Dental Clinic',
  category: 'Dental Clinic / Dentistry',
  phoneDisplay: '+91 85111 11566',
  phoneHref: 'tel:+918511111566',
  whatsappNumber: '918511111566',
  whatsappUrl: 'https://wa.me/918511111566',
  googleMapsUrl: 'https://maps.app.goo.gl/zY2o2a33YBiLTQq57?g_st=ac',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Aarshdeep%20Dental%20Clinic,%20Ambika%20Shopping%20Complex,%20Raiya%20Road,%20Rajkot,%20Gujarat%20360005&t=&z=16&ie=UTF8&iwloc=&output=embed',
  address: {
    line1: 'Ambika Shopping Complex, 32 To 36',
    line2: 'Raiya Road, Raiya Chowk, Brahma Samaj Nagar',
    line3: 'Girirajnagar, Rajkot, Gujarat 360005, India',
    shortArea: 'Raiya Road, Raiya Chowk, Rajkot',
    full: 'Ambika Shopping Complex, 32 To 36, Raiya Road, Raiya Chowk, Brahma Samaj Nagar, Girirajnagar, Rajkot, Gujarat 360005, India',
  },
} as const;

export const CLINIC_IMAGES = {
  heroSuite: '/src/assets/images/hero_dental_clinic_1796186647864.jpg',
  hygieneSuite: '/src/assets/images/about_hygiene_suite_1796186648329.jpg',
  consultationCare: '/src/assets/images/service_dental_care_1796186648328.jpg',
} as const;

/**
 * Editable Google Business Profile configuration.
 * Keep live rating/review values synced with the clinic's live Google Business Profile,
 * and add only clinic-verified patient reviews to `verifiedReviews`.
 */
export const GOOGLE_PROFILE_CONFIG = {
  listingUrl: CLINIC_INFO.googleMapsUrl,
  publicListingSnapshot: {
    ratingLabel: '5.0',
    reviewCountApprox: '4,007',
    note: 'Live rating and review count are maintained directly on Google Maps.',
  },
  verifiedReviews: [] as VerifiedPatientReview[],
};

export const DOCTOR_PROFILE = {
  name: 'Dr. Ashish Makwana',
  qualification: 'BDS',
  designation: 'Dental Surgeon',
  photoUrl: null as string | null,
  specialties: [
    'Dental Surgeon',
    'General Dentistry',
    'Cosmetic / Aesthetic Dentistry',
    'Dental Implantology',
  ],
  introduction:
    'Dr. Ashish Makwana provides thoughtful, patient-centered dental care at Aarshdeep Dental Clinic in Rajkot. With a focus on clear diagnosis, gentle chairside communication, and personalized treatment planning, patients receive honest guidance for every step of their oral health care.',
} as const;

/**
 * Editable clinic schedule. Update hours here if clinic timings change.
 */
export const OPENING_HOURS: OpeningHourEntry[] = [
  { day: 'Monday', shortDay: 'Mon', hours: '9:00 AM – 8:00 PM' },
  { day: 'Tuesday', shortDay: 'Tue', hours: '9:00 AM – 8:00 PM' },
  { day: 'Wednesday', shortDay: 'Wed', hours: '9:00 AM – 8:00 PM' },
  { day: 'Thursday', shortDay: 'Thu', hours: '9:00 AM – 8:00 PM' },
  { day: 'Friday', shortDay: 'Fri', hours: '9:00 AM – 8:00 PM' },
  { day: 'Saturday', shortDay: 'Sat', hours: '9:00 AM – 8:00 PM' },
  { day: 'Sunday', shortDay: 'Sun', hours: 'Closed', isClosed: true },
];

export const CLINIC_COMMITMENTS = [
  {
    title: 'Patient Comfort',
    description:
      'A calm, unhurried clinic atmosphere designed to help anxious and first-time visitors feel at ease.',
  },
  {
    title: 'Oral Health Focus',
    description:
      'Preventive guidance and practical care aimed at preserving your natural teeth and long-term gum health.',
  },
  {
    title: 'Personalized Dental Care',
    description:
      'Individualized assessments tailored to your specific dental concern, comfort level, and schedule.',
  },
  {
    title: 'Hygiene & Cleanliness',
    description:
      'Strict instrument sterilization protocols and spotless treatment suites maintained between every patient visit.',
  },
  {
    title: 'Clear Treatment Explanations',
    description:
      'Straightforward explanation of findings, treatment options, and next steps before any procedure begins.',
  },
  {
    title: 'Professional Dental Services',
    description:
      'Structured dental consultations and treatments delivered with careful clinical attention at Raiya Road.',
  },
] as const;

/**
 * Editable list of dental services. Toggle `enabled` to show/hide treatments
 * based on clinic confirmation.
 */
export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'general-consultation',
    number: '01',
    name: 'General Dental Consultation',
    category: 'General & Preventive',
    shortDescription:
      'One-on-one evaluation of your teeth, gums, and oral health concerns with clear guidance on care options.',
    icon: 'stethoscope',
    enabled: true,
  },
  {
    id: 'dental-checkup',
    number: '02',
    name: 'Dental Check-up',
    category: 'General & Preventive',
    shortDescription:
      'Routine oral examination to identify cavities, gum sensitivity, or wear early before discomfort develops.',
    icon: 'clipboard',
    enabled: true,
  },
  {
    id: 'teeth-cleaning-scaling',
    number: '03',
    name: 'Teeth Cleaning and Scaling',
    category: 'General & Preventive',
    shortDescription:
      'Gentle removal of plaque, tartar buildup, and surface stains to support healthy gums and fresher breath.',
    icon: 'sparkles',
    enabled: true,
  },
  {
    id: 'root-canal-treatment',
    number: '04',
    name: 'Root Canal Treatment',
    category: 'Restorative & Surgical',
    shortDescription:
      'Focused endodontic care designed to relieve toothache and preserve an infected or deeply decayed tooth.',
    icon: 'shield',
    enabled: true,
  },
  {
    id: 'dental-fillings',
    number: '05',
    name: 'Dental Fillings',
    category: 'Restorative & Surgical',
    shortDescription:
      'Tooth-colored restorations to repair cavities, minor chips, and worn enamel seamlessly.',
    icon: 'layers',
    enabled: true,
  },
  {
    id: 'tooth-extraction',
    number: '06',
    name: 'Tooth Extraction',
    category: 'Restorative & Surgical',
    shortDescription:
      'Careful removal of severely damaged, loose, or problematic teeth with attentive post-care instructions.',
    icon: 'scissors',
    enabled: true,
  },
  {
    id: 'dental-implants',
    number: '07',
    name: 'Dental Implants',
    category: 'Restorative & Surgical',
    shortDescription:
      'Consultation and implant-based tooth replacement planning to restore natural chewing function and stability.',
    icon: 'anchor',
    enabled: true,
  },
  {
    id: 'braces-orthodontic',
    number: '08',
    name: 'Braces and Orthodontic Treatment',
    category: 'Cosmetic & Orthodontics',
    shortDescription:
      'Alignment consultations for crowded, spaced, or misaligned teeth across teens and adults.',
    icon: 'sliders',
    enabled: true,
  },
  {
    id: 'cosmetic-dentistry',
    number: '09',
    name: 'Cosmetic Dentistry',
    category: 'Cosmetic & Orthodontics',
    shortDescription:
      'Aesthetic dental improvements tailored to enhance tooth proportion, harmony, and smile confidence.',
    icon: 'smile',
    enabled: true,
  },
  {
    id: 'teeth-whitening',
    number: '10',
    name: 'Teeth Whitening',
    category: 'Cosmetic & Orthodontics',
    shortDescription:
      'Supervised dental brightening options to safely address yellowing and everyday beverage staining.',
    icon: 'sun',
    enabled: true,
  },
  {
    id: 'dentures-replacement',
    number: '11',
    name: 'Dentures and Tooth Replacement',
    category: 'Restorative & Surgical',
    shortDescription:
      'Custom-fitted partial and complete dentures to restore comfortable eating, speech, and facial support.',
    icon: 'puzzle',
    enabled: true,
  },
  {
    id: 'pediatric-dental-care',
    number: '12',
    name: 'Pediatric Dental Care',
    category: 'Family Care',
    shortDescription:
      'Gentle check-ups and preventive oral health visits crafted to help children build positive dental habits.',
    icon: 'heart',
    enabled: true,
  },
];

export const PREFERRED_TIME_SLOTS = [
  'Morning (9:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
] as const;
