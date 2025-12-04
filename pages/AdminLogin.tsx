import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock } from 'lucide-react';
import { db } from '../services/db';

const AdminLogin = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = await db.auth.login(password);
    if (isValid) {
      sessionStorage.setItem('isAdmin', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid admin password');
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 w-full max-w-md">
        <div className="flex justify-center mb-6">
          <div className="bg-brand-primary p-3 rounded-full">
             <ShieldCheck className="h-8 w-8 text-white" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-center text-slate-900 mb-8">Admin Access</h2>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                placeholder="Enter admin password (demo: admin123)"
              />
              <Lock className="h-5 w-5 text-slate-400 absolute left-3 top-2.5" />
            </div>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>
          <button
            type="submit"
            className="w-full bg-brand-primary text-white py-2 rounded-md font-semibold hover:bg-blue-800 transition"
          >
            Login to Dashboard
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-slate-400">
          Restricted area. Authorized personnel only.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;