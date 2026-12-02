interface ClinicLogoProps {
  className?: string;
}

export function ClinicLogo({ className = 'w-9 h-9' }: ClinicLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#1769AA" fillOpacity="0.08" />
      {/* Tooth silhouette */}
      <path
        d="M14.2 10.5C11.3 10.5 9.2 12.9 9.2 16.2C9.2 19.3 10.5 22.1 11.4 25.1C12.2 27.8 12.9 31.1 14.9 31.1C16.3 31.1 17 28.4 17.8 25.9C18.3 24.4 19 23.6 20 23.6C21 23.6 21.7 24.4 22.2 25.9C23 28.4 23.7 31.1 25.1 31.1C27.1 31.1 27.8 27.8 28.6 25.1C29.5 22.1 30.8 19.3 30.8 16.2C30.8 12.9 28.7 10.5 25.8 10.5C23.9 10.5 22.3 11.4 20 11.4C17.7 11.4 16.1 10.5 14.2 10.5Z"
        fill="#FFFFFF"
        stroke="#1769AA"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Medical cross inside tooth */}
      <path
        d="M20 14.8V20.4M17.2 17.6H22.8"
        stroke="#21A6A1"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
