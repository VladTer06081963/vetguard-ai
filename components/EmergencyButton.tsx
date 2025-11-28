import React from 'react';

interface Props {
  onClick: () => void;
}

const EmergencyButton: React.FC<Props> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-24 right-4 z-50 bg-red-600 hover:bg-red-700 text-white font-bold p-4 rounded-full shadow-lg border-4 border-red-100 animate-pulse flex items-center justify-center transition-transform active:scale-95"
      aria-label="Emergency Help"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <span className="ml-2 hidden sm:inline">SOS</span>
    </button>
  );
};

export default EmergencyButton;