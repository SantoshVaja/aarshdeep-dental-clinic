/// <reference types="google.maps" />
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {useMapsLibrary} from '@vis.gl/react-google-maps';
import {CLINIC_INFO} from '../data/clinicConfig';

export interface LiveGoogleReview {
  id: string;
  authorName: string;
  authorUri: string | null;
  authorPhotoUri: string | null;
  rating: number;
  text: string;
  relativeTime: string | null;
}

export interface LiveClinicPlaceData {
  placeId: string | null;
  displayName: string | null;
  formattedAddress: string | null;
  location: google.maps.LatLngLiteral | null;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsUri: string | null;
  reviews: LiveGoogleReview[];
}

interface ClinicPlacesContextValue {
  placeData: LiveClinicPlaceData | null;
  isLoading: boolean;
  error: string | null;
  hasMapsKey: boolean;
}

const ClinicPlacesContext = createContext<ClinicPlacesContextValue>({
  placeData: null,
  isLoading: false,
  error: null,
  hasMapsKey: false,
});

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('OverQuotaMapError') ||
    msg.includes('429')
  );
}

interface ProviderProps {
  hasMapsKey: boolean;
  children: ReactNode;
}

export function ClinicPlacesProvider({hasMapsKey, children}: ProviderProps) {
  const placesLib = useMapsLibrary('places');
  const [placeData, setPlaceData] = useState<LiveClinicPlaceData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(hasMapsKey);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!hasMapsKey) {
      setIsLoading(false);
      return;
    }
    if (!placesLib) {
      return;
    }

    let cancelled = false;

    async function fetchLiveClinicProfile() {
      setIsLoading(true);
      setError(null);

      try {
        const request: google.maps.places.SearchByTextRequest = {
          textQuery: `${CLINIC_INFO.name}, ${CLINIC_INFO.address.line1}, Raiya Road, Rajkot, Gujarat 360005`,
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'rating',
            'userRatingCount',
            'reviews',
            'googleMapsURI',
          ],
          language: 'en',
          region: 'in',
          maxResultCount: 1,
          internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
        };

        const {places} = await placesLib!.Place.searchByText(request);
        if (cancelled) return;

        const match = places?.[0];
        if (!match) {
          setPlaceData(null);
          setError('Live Google Business Profile details are currently unavailable.');
          return;
        }

        const resolvedLocation = match.location
          ? {
              lat: match.location.lat(),
              lng: match.location.lng(),
            }
          : null;

        const mappedReviews: LiveGoogleReview[] = (match.reviews ?? [])
          .filter(
            (rev: google.maps.places.Review) =>
              Boolean(rev.text?.trim()) || typeof rev.rating === 'number'
          )
          .map((rev: google.maps.places.Review, index: number) => ({
            id: `${match.id ?? 'clinic'}-review-${index}`,
            authorName: rev.authorAttribution?.displayName || 'Google User',
            authorUri: rev.authorAttribution?.uri || null,
            authorPhotoUri: rev.authorAttribution?.photoURI || null,
            rating: typeof rev.rating === 'number' ? rev.rating : 5,
            text: rev.text || '',
            relativeTime: rev.relativePublishTimeDescription || null,
          }));

        setPlaceData({
          placeId: match.id ?? null,
          displayName: match.displayName ?? null,
          formattedAddress: match.formattedAddress ?? null,
          location: resolvedLocation,
          rating: typeof match.rating === 'number' ? match.rating : null,
          userRatingCount:
            typeof match.userRatingCount === 'number' ? match.userRatingCount : null,
          googleMapsUri: match.googleMapsURI ?? null,
          reviews: mappedReviews,
        });
      } catch (err) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setError('Unable to load live Google Business Profile details right now.');
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void fetchLiveClinicProfile();

    return () => {
      cancelled = true;
    };
  }, [placesLib, hasMapsKey]);

  return (
    <ClinicPlacesContext.Provider value={{placeData, isLoading, error, hasMapsKey}}>
      {children}
    </ClinicPlacesContext.Provider>
  );
}

export function useClinicPlaces() {
  return useContext(ClinicPlacesContext);
}
