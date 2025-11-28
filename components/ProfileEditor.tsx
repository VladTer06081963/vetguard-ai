import React, { useState } from 'react';
import { DogProfile, Vaccine } from '../types';

interface Props {
  profile: DogProfile;
  onSave: (updatedProfile: DogProfile) => void;
}

const ProfileEditor: React.FC<Props> = ({ profile, onSave }) => {
  const [formData, setFormData] = useState<DogProfile>(profile);
  const [newVaccine, setNewVaccine] = useState<Partial<Vaccine>>({ name: '', dateGiven: '', nextDueDate: '' });
  const [showVaccineForm, setShowVaccineForm] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'weight' ? parseFloat(value) || 0 : value
    }));
  };

  const handleConditionsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    // Split by comma and clean up whitespace
    const conditions = e.target.value.split(',').map(s => s.trim()).filter(s => s !== '');
    setFormData(prev => ({ ...prev, conditions }));
  };

  const addVaccine = () => {
    if (newVaccine.name && newVaccine.dateGiven) {
      const v: Vaccine = {
        id: Date.now().toString(),
        name: newVaccine.name,
        dateGiven: newVaccine.dateGiven,
        nextDueDate: newVaccine.nextDueDate || ''
      };
      setFormData(prev => ({
        ...prev,
        vaccines: [...prev.vaccines, v]
      }));
      setNewVaccine({ name: '', dateGiven: '', nextDueDate: '' });
      setShowVaccineForm(false);
    }
  };

  const removeVaccine = (id: string) => {
    setFormData(prev => ({
      ...prev,
      vaccines: prev.vaccines.filter(v => v.id !== id)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    // Optional: Show a toast or feedback here
    alert("Profile Saved Securely!");
  };

  return (
    <div className="pb-24 space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Edit Pet Profile</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pet Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Breed</label>
              <input
                type="text"
                name="breed"
                value={formData.breed}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
              <input
                type="number"
                name="weight"
                step="0.1"
                value={formData.weight}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
            <input
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Medical Conditions (Comma separated)</label>
            <textarea
              name="conditions"
              defaultValue={formData.conditions.join(', ')}
              onBlur={handleConditionsChange}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all h-20"
              placeholder="e.g. Allergies, Hip Dysplasia"
            />
          </div>

          <div className="pt-4 border-t border-gray-100">
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-bold text-gray-800">Vaccinations</label>
              <button 
                type="button" 
                onClick={() => setShowVaccineForm(!showVaccineForm)}
                className="text-teal-600 text-sm font-medium"
              >
                {showVaccineForm ? 'Cancel' : '+ Add Vaccine'}
              </button>
            </div>

            {showVaccineForm && (
              <div className="bg-gray-50 p-4 rounded-xl mb-4 border border-gray-200 animate-fade-in-down">
                <div className="space-y-3">
                  <input
                    placeholder="Vaccine Name"
                    className="w-full px-3 py-2 rounded-lg border border-gray-200"
                    value={newVaccine.name}
                    onChange={e => setNewVaccine({...newVaccine, name: e.target.value})}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-xs text-gray-500 block mb-1">Date Given</span>
                      <input
                        type="date"
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
                        value={newVaccine.dateGiven}
                        onChange={e => setNewVaccine({...newVaccine, dateGiven: e.target.value})}
                      />
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 block mb-1">Next Due</span>
                      <input
                        type="date"
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
                        value={newVaccine.nextDueDate}
                        onChange={e => setNewVaccine({...newVaccine, nextDueDate: e.target.value})}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={addVaccine}
                    className="w-full bg-teal-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-teal-700"
                  >
                    Add Record
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {formData.vaccines.map((v) => (
                <div key={v.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <div>
                    <div className="font-medium text-gray-800 text-sm">{v.name}</div>
                    <div className="text-xs text-gray-500">Due: {v.nextDueDate || 'N/A'}</div>
                  </div>
                  <button 
                    type="button"
                    onClick={() => removeVaccine(v.id)}
                    className="text-red-400 hover:text-red-600"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              ))}
              {formData.vaccines.length === 0 && (
                <div className="text-center text-gray-400 text-sm py-2">No vaccines recorded</div>
              )}
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-teal-500 to-teal-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-teal-200 transition-all active:scale-[0.98]"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileEditor;