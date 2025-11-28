import React from 'react';
import { DogProfile } from '../types';

interface Props {
  profile: DogProfile;
}

const Dashboard: React.FC<Props> = ({ profile }) => {
  const getAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-500 to-teal-700 p-6 rounded-3xl shadow-lg text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl shadow-inner">
            🐶
          </div>
          <div>
            <h1 className="text-2xl font-bold">{profile.name}</h1>
            <p className="text-teal-100">{profile.breed} • {getAge(profile.birthDate)} years old</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
            <p className="text-xs text-teal-100 uppercase font-semibold">Weight</p>
            <p className="text-xl font-bold">{profile.weight} kg</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
            <p className="text-xs text-teal-100 uppercase font-semibold">Condition</p>
            <p className="text-xl font-bold">Healthy</p>
          </div>
        </div>
      </div>

      {/* Vaccines */}
      <div>
        <h2 className="text-gray-800 font-bold text-lg mb-3 px-2">Upcoming Vaccines</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {profile.vaccines.map((v, idx) => (
            <div key={v.id} className={`p-4 flex justify-between items-center ${idx !== profile.vaccines.length - 1 ? 'border-b border-gray-100' : ''}`}>
              <div>
                <h3 className="font-semibold text-gray-800">{v.name}</h3>
                <p className="text-xs text-gray-500">Last: {v.dateGiven}</p>
              </div>
              <div className="text-right">
                <span className="inline-block bg-teal-100 text-teal-800 text-xs px-2 py-1 rounded-lg font-medium">
                  Due: {v.nextDueDate}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Tips */}
      <div>
        <h2 className="text-gray-800 font-bold text-lg mb-3 px-2">Daily Wellness</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
            <div className="text-blue-500 mb-2">💧</div>
            <h3 className="font-semibold text-gray-800 text-sm">Hydration</h3>
            <p className="text-xs text-gray-500 mt-1">Ensure fresh water is available.</p>
          </div>
           <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100">
            <div className="text-orange-500 mb-2">🦴</div>
            <h3 className="font-semibold text-gray-800 text-sm">Activity</h3>
            <p className="text-xs text-gray-500 mt-1">Goal: 45 min walk today.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;