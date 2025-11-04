
import React from 'react';

export const FlightIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
);

export const BusIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v11.494m-9-5.494h18" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.75h-12a3 3 0 01-3-3V9.75a3 3 0 013-3h12a3 3 0 013 3v6a3 3 0 01-3 3z" />
    </svg>
);

export const TrainIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.5m6-1.5v1.5m-6-13.5H9.75v10.5h4.5V5.25H15M21 8.25h-5.25M3 8.25H8.25m0 0V3.75h7.5v4.5M3.75 19.5h16.5" />
    </svg>
);

export const PlaneIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2.25a.75.75 0 01.75.75v11.336l3.543-3.036a.75.75 0 01.976 1.138l-4.5 3.857a.75.75 0 01-.976 0l-4.5-3.857a.75.75 0 01.976-1.138L11.25 14.336V3a.75.75 0 01.75-.75z" />
    <path d="M3.75 18a.75.75 0 000 1.5h16.5a.75.75 0 000-1.5H3.75z" />
  </svg>
);

export const ArrowRightIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
);
