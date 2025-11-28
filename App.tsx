import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import AIAnalyzer from './components/AIAnalyzer';
import ClinicFinder from './components/ClinicFinder';
import ProfileEditor from './components/ProfileEditor';
import Navigation from './components/Navigation';
import EmergencyButton from './components/EmergencyButton';
import { AppView, DogProfile } from './types';
import { encryptData, decryptData } from './services/cryptoService';

// Initial Mock Data (If storage is empty)
const INITIAL_PROFILE: DogProfile = {
  name: "Buddy",
  breed: "Golden Retriever",
  weight: 28.5,
  birthDate: "2020-05-15",
  conditions: ["Mild allergy"],
  vaccines: [
    { id: '1', name: "Rabies", dateGiven: "2023-06-01", nextDueDate: "2024-06-01" },
    { id: '2', name: "DHPP", dateGiven: "2023-06-01", nextDueDate: "2024-06-01" },
    { id: '3', name: "Bordetella", dateGiven: "2023-12-10", nextDueDate: "2024-06-10" }
  ]
};

function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [profile, setProfile] = useState<DogProfile | null>(null);

  // Load encrypted data on mount
  useEffect(() => {
    const loadSecureData = async () => {
      const stored = localStorage.getItem('vetguard_profile_enc');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          const decrypted = await decryptData(parsed);
          if (decrypted) {
            setProfile(decrypted);
            return;
          }
        } catch (e) {
          console.error("Storage corrupt", e);
        }
      }
      // Fallback/Init
      setProfile(INITIAL_PROFILE);
      saveSecureData(INITIAL_PROFILE);
    };

    loadSecureData();
  }, []);

  const saveSecureData = async (data: DogProfile) => {
    const encrypted = await encryptData(data);
    localStorage.setItem('vetguard_profile_enc', JSON.stringify(encrypted));
    setProfile(data);
  };

  const handleEmergency = () => {
    setCurrentView(AppView.CLINICS);
    // Ideally scroll to top or trigger immediate search logic here
  };

  if (!profile) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="animate-pulse flex flex-col items-center">
         <div className="h-12 w-12 bg-teal-200 rounded-full mb-4"></div>
         <div className="text-teal-800 font-bold">Securely Loading VetGuard...</div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <main className="max-w-md mx-auto min-h-screen bg-white shadow-2xl relative">
        
        {/* Top Bar */}
        <header className="px-6 pt-8 pb-4 bg-white sticky top-0 z-30 flex justify-between items-center bg-opacity-90 backdrop-blur-md">
          <div className="flex items-center space-x-2 text-teal-700">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-bold text-xl tracking-tight">VetGuard</span>
          </div>
          <div className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-md flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Encrypted
          </div>
        </header>

        {/* Content Area */}
        <div className="p-4">
          {currentView === AppView.DASHBOARD && <Dashboard profile={profile} />}
          {currentView === AppView.AI_ANALYZER && <AIAnalyzer profile={profile} />}
          {currentView === AppView.CLINICS && <ClinicFinder />}
          {currentView === AppView.PROFILE && <ProfileEditor profile={profile} onSave={saveSecureData} />}
        </div>

        {/* Floating Actions */}
        {currentView !== AppView.CLINICS && (
           <EmergencyButton onClick={handleEmergency} />
        )}

        {/* Navigation */}
        <Navigation currentView={currentView} setView={setCurrentView} />
      </main>
    </div>
  );
}

export default App;