import {useEffect, useState, type ReactNode} from 'react';
import {APIProvider} from '@vis.gl/react-google-maps';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {AboutSection} from './components/AboutSection';
import {DoctorProfile} from './components/DoctorProfile';
import {ServicesSection} from './components/ServicesSection';
import {ReviewsSection} from './components/ReviewsSection';
import {AppointmentForm} from './components/AppointmentForm';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {ClinicPlacesProvider} from './context/ClinicPlacesContext';

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';

function MapsWrapper({children}: {children: ReactNode}) {
  if (!GOOGLE_MAPS_API_KEY) {
    return <ClinicPlacesProvider hasMapsKey={false}>{children}</ClinicPlacesProvider>;
  }

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY} language="en" region="IN">
      <ClinicPlacesProvider hasMapsKey={true}>{children}</ClinicPlacesProvider>
    </APIProvider>
  );
}

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>('');
  const [quotaExceeded, setQuotaExceeded] = useState<boolean>(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const scrollToBooking = (treatmentName?: string) => {
    if (treatmentName) {
      setSelectedTreatment(treatmentName);
    }
    const target = document.getElementById('book-appointment');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <MapsWrapper>
      <div className="min-h-screen flex flex-col bg-[#F7FAFC] text-[#1B2938]">
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Header onBookClick={() => scrollToBooking()} />

        <main className="flex-1">
          <Hero onBookClick={() => scrollToBooking()} />
          <AboutSection />
          <DoctorProfile
            onBookWithDoctor={() => scrollToBooking('General Dental Consultation')}
          />
          <ServicesSection
            onSelectService={(serviceName) => scrollToBooking(serviceName)}
          />
          <ReviewsSection />
          <AppointmentForm
            selectedTreatment={selectedTreatment}
            onClearSelectedTreatment={() => setSelectedTreatment('')}
          />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MapsWrapper>
  );
}
