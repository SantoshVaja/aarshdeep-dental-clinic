import {useCallback, useState} from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import {MapPin, Navigation, Loader2} from 'lucide-react';
import {CLINIC_INFO} from '../data/clinicConfig';
import {useClinicPlaces} from '../context/ClinicPlacesContext';

export function ClinicMap() {
  const {placeData, isLoading, error, hasMapsKey} = useClinicPlaces();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoWindowOpen, setInfoWindowOpen] = useState(true);

  const handleCloseInfo = useCallback(() => {
    setInfoWindowOpen(false);
  }, []);

  const location = placeData?.location ?? null;
  const directionsHref = placeData?.googleMapsUri || CLINIC_INFO.googleMapsUrl;

  if (!hasMapsKey || error || (!isLoading && !location)) {
    return (
      <div className="w-full h-80 sm:h-96 bg-gradient-to-br from-[#F7FAFC] via-white to-[#EBF4FB] flex flex-col items-center justify-center p-6 text-center">
        <span className="w-12 h-12 rounded-xl bg-[#1769AA]/10 text-[#1769AA] flex items-center justify-center mb-3">
          <MapPin className="w-6 h-6" />
        </span>
        <p className="font-display text-base font-bold text-[#1B2938] mb-1">
          {CLINIC_INFO.name}
        </p>
        <p className="text-sm text-slate-600 max-w-md mb-4">
          {CLINIC_INFO.address.line1}, {CLINIC_INFO.address.line2},{' '}
          {CLINIC_INFO.address.line3}
        </p>
        <a
          href={directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#1769AA] hover:bg-[#13558B] rounded-xl transition-colors"
        >
          <Navigation className="w-4 h-4 shrink-0" />
          <span>Open Clinic Location in Google Maps</span>
        </a>
      </div>
    );
  }

  if (isLoading || !location) {
    return (
      <div className="w-full h-80 sm:h-96 bg-slate-50 flex flex-col items-center justify-center gap-2.5 text-slate-600">
        <Loader2 className="w-6 h-6 animate-spin text-[#1769AA]" />
        <p className="text-sm font-medium">Loading live Google Map...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-80 sm:h-96 relative">
      <GoogleMap
        defaultCenter={location}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{width: '100%', height: '100%'}}
      >
        <AdvancedMarker
          ref={markerRef}
          position={location}
          title={placeData?.displayName || CLINIC_INFO.name}
          onClick={() => setInfoWindowOpen(true)}
        >
          <Pin
            background="#1769AA"
            borderColor="#13558B"
            glyphColor="#FFFFFF"
            scale={1.15}
          />
        </AdvancedMarker>

        {infoWindowOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={handleCloseInfo}
          >
            <div className="p-1 text-[#1B2938] space-y-1.5">
              <p className="font-display text-sm font-bold leading-snug">
                {placeData?.displayName || CLINIC_INFO.name}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {placeData?.formattedAddress || CLINIC_INFO.address.full}
              </p>
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1769AA] hover:underline pt-0.5"
              >
                <span>Get Directions</span>
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}
