import React, { useEffect, useState } from 'react';
import { db } from '../services/db';
import { Settings } from '../types';
import { Save } from 'lucide-react';

const AdminSettings = () => {
  const [settings, setSettings] = useState<Settings>({
    workingHoursStart: '09:00',
    workingHoursEnd: '17:00',
    allowCalendarSync: false,
    adminEmail: ''
  });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const loadSettings = async () => {
        const s = await db.settings.get();
        setSettings(s);
    };
    loadSettings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value, type, checked } = e.target;
      setSettings(prev => ({
          ...prev,
          [name]: type === 'checkbox' ? checked : value
      }));
  };

  const saveSettings = async () => {
      await db.settings.update(settings);
      setMsg('Settings saved successfully.');
      setTimeout(() => setMsg(''), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">Platform Settings</h1>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 space-y-8">
        
        {/* Availability Section */}
        <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">Availability Configuration</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Working Day Start</label>
                    <input 
                        type="time" 
                        name="workingHoursStart"
                        value={settings.workingHoursStart}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Working Day End</label>
                    <input 
                        type="time" 
                        name="workingHoursEnd"
                        value={settings.workingHoursEnd}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                    />
                </div>
            </div>
        </div>

        {/* Notifications */}
        <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">Notifications</h2>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Admin Notification Email</label>
                <input 
                    type="email" 
                    name="adminEmail"
                    value={settings.adminEmail}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                />
                <p className="text-xs text-slate-500 mt-1">This email receives all new booking alerts.</p>
            </div>
        </div>

        {/* Integrations */}
        <div>
             <h2 className="text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">Integrations</h2>
             <div className="flex items-center">
                <input 
                    id="sync"
                    type="checkbox" 
                    name="allowCalendarSync"
                    checked={settings.allowCalendarSync}
                    onChange={handleChange}
                    className="h-4 w-4 text-brand-primary focus:ring-brand-accent border-gray-300 rounded"
                />
                <label htmlFor="sync" className="ml-2 block text-sm text-slate-700">
                    Enable External Calendar Sync (Google/Outlook)
                </label>
             </div>
             <p className="text-xs text-slate-400 mt-2 ml-6">
                 *Requires API configuration in backend environment variables.
             </p>
        </div>

        <div className="pt-4">
            <button 
                onClick={saveSettings}
                className="flex items-center bg-brand-primary text-white px-6 py-2 rounded-md hover:bg-blue-800 transition"
            >
                <Save className="w-4 h-4 mr-2" /> Save Changes
            </button>
            {msg && <p className="text-green-600 text-sm mt-2">{msg}</p>}
        </div>

      </div>
    </div>
  );
};

export default AdminSettings;