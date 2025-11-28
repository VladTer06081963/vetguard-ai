import React, { useState, useRef } from 'react';
import { analyzeSymptomImage } from '../services/geminiService';
import { AnalysisResponse, DogProfile } from '../types';

interface Props {
  profile: DogProfile;
}

const AIAnalyzer: React.FC<Props> = ({ profile }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setResult(null); // Reset previous result
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!imagePreview) return;

    setLoading(true);
    setError(null);

    try {
      const base64Data = imagePreview.split(',')[1];
      const mimeType = imagePreview.split(';')[0].split(':')[1];
      
      const analysis = await analyzeSymptomImage(
        base64Data, 
        mimeType, 
        `${profile.breed}, ${profile.weight}kg`
      );
      setResult(analysis);
    } catch (err) {
      setError("Could not analyze image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-20 space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-2">AI Symptom Check</h2>
        <p className="text-gray-500 text-sm mb-6">Upload a photo of a wound, skin issue, or physical symptom for instant AI triage.</p>

        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          ref={fileInputRef} 
          className="hidden" 
        />

        {!imagePreview ? (
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-12 border-2 border-dashed border-teal-300 rounded-2xl bg-teal-50 text-teal-600 hover:bg-teal-100 transition-colors flex flex-col items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="font-medium">Take Photo or Upload</span>
          </button>
        ) : (
          <div className="relative rounded-2xl overflow-hidden shadow-lg mb-6">
            <img src={imagePreview} alt="Preview" className="w-full h-64 object-cover" />
            <button 
              onClick={() => { setImagePreview(null); setResult(null); }}
              className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        )}

        {imagePreview && !loading && !result && (
          <button
            onClick={handleAnalyze}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-teal-200 transition-all"
          >
            Analyze Image
          </button>
        )}

        {loading && (
          <div className="flex flex-col items-center py-6">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-600 mb-3"></div>
            <p className="text-sm text-gray-500 animate-pulse">Consulting AI Veterinarian Knowledge Base...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mt-4">
            {error}
          </div>
        )}
      </div>

      {result && (
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden animate-fade-in-up">
          <div className={`p-4 text-white font-bold flex justify-between items-center ${
            result.severity === 'CRITICAL' ? 'bg-red-500' : 
            result.severity === 'MODERATE' ? 'bg-amber-500' : 'bg-green-500'
          }`}>
            <span>Severity Assessment</span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm">{result.severity}</span>
          </div>
          
          <div className="p-6 space-y-4">
            <div>
              <h3 className="text-gray-900 font-bold mb-1">Assessment</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{result.assessment}</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <h3 className="text-blue-800 font-bold mb-2 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                </svg>
                First Aid Actions
              </h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                {result.firstAid.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <h3 className="text-gray-900 font-bold mb-1">Recommendation</h3>
              <p className="text-gray-700 font-medium italic">"{result.recommendation}"</p>
            </div>
            
            <p className="text-xs text-gray-400 mt-4 text-center">
              *AI advice is for information only and does not replace professional veterinary care.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAnalyzer;