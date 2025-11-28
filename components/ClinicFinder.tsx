import React, { useState, useEffect } from 'react';
import { findEmergencyClinics } from '../services/geminiService';
import { Clinic } from '../types';

const ClinicFinder: React.FC = () => {
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<GeolocationCoordinates | null>(null);

  useEffect(() => {
    // Auto-fetch location on mount
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => setLocation(position.coords),
        (err) => setError("Please enable location access to find clinics.")
      );
    } else {
      setError("Geolocation is not supported by this browser.");
    }
  }, []);

  const handleSearch = async () => {
    if (!location) return;
    setLoading(true);
    setClinics([]); // Clear previous
    try {
      const results = await findEmergencyClinics(location.latitude, location.longitude);
      setClinics(results);
      if (results.length === 0) {
        setError("No structured clinic data found nearby via AI. Please check Maps manually.");
      } else {
        setError(null);
      }
    } catch (err) {
      setError("Failed to fetch clinic data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-20 space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Emergency Clinics</h2>
        <p className="text-gray-500 text-sm mb-4">Finding the nearest 24/7 veterinary hospitals using Google Maps data.</p>
        
        {!location ? (
           <div className="bg-yellow-50 text-yellow-800 p-4 rounded-xl text-sm mb-4">
             Waiting for location access...
           </div>
        ) : (
          <button
            onClick={handleSearch}
            disabled={loading}
            className={`w-full font-bold py-3 px-6 rounded-xl shadow-md transition-all flex items-center justify-center ${
              loading 
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
              : 'bg-red-600 hover:bg-red-700 text-white shadow-red-200'
            }`}
          >
            {loading ? (
              <>
                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Searching Nearby...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                Find 24/7 Vets Now
              </>
            )}
          </button>
        )}

        {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}
      </div>

      <div className="space-y-4">
        {clinics.map((clinic, idx) => (
          <a 
            key={idx} 
            href={clinic.uri} 
            target="_blank" 
            rel="noopener noreferrer"
            className="block bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow active:scale-[0.98]"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-gray-800 text-lg">{clinic.name}</h3>
                <p className="text-gray-500 text-sm mt-1">{clinic.address}</p>
              </div>
              <div className="bg-green-100 text-green-700 p-2 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 7m0 13V7" />
                </svg>
              </div>
            </div>
            <div className="mt-4 flex items-center text-teal-600 font-medium text-sm">
              <span>Open in Maps</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ClinicFinder;