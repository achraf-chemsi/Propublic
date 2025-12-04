import React, { useState } from 'react';
import { db } from '../services/db';
import { ConsultationType, Language } from '../types';
import { Calendar as CalendarIcon, Clock, Upload, Check, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BookingPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    clientName: '',
    companyName: '',
    email: '',
    phone: '',
    language: Language.FRENCH,
    type: ConsultationType.VIDEO,
    location: '',
    topic: '',
    date: '',
    timeSlot: '',
    documents: [] as string[] // simulating file names
  });

  // Mock Date Generation (Next 5 weekdays)
  const generateDates = () => {
    const dates = [];
    let current = new Date();
    // Start from tomorrow
    current.setDate(current.getDate() + 1);
    
    while (dates.length < 5) {
      if (current.getDay() !== 0 && current.getDay() !== 6) { // Skip weekends
        dates.push(new Date(current));
      }
      current.setDate(current.getDate() + 1);
    }
    return dates;
  };

  const availableDates = generateDates();
  const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
        // In a real app, we'd upload to Supabase Storage here.
        // For this demo, we just store the name.
        setFormData(prev => ({
            ...prev,
            documents: [e.target.files![0].name]
        }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await db.bookings.create(formData);
      setSuccess(true);
      window.scrollTo(0, 0);
    } catch (error) {
      console.error('Booking failed', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-200">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Booking Confirmed!</h2>
          <p className="text-lg text-slate-600 mb-8">
            Thank you, {formData.clientName}. We have received your request for a {formData.type}. 
            A confirmation email has been sent to {formData.email}.
          </p>
          <button 
            onClick={() => navigate('/')}
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-primary hover:bg-blue-800 transition"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Book Your Consultation</h1>
        <p className="text-slate-500 mt-2">Complete the form below to schedule your session.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Progress Bar */}
        <div className="bg-slate-50 border-b border-slate-200 px-8 py-4">
          <div className="flex items-center justify-between text-sm font-medium text-slate-500">
            <span className={step === 1 ? 'text-brand-primary' : ''}>1. Date & Time</span>
            <span className={step === 2 ? 'text-brand-primary' : ''}>2. Details & Topic</span>
            <span className={step === 3 ? 'text-brand-primary' : ''}>3. Review</span>
          </div>
          <div className="mt-2 h-1 w-full bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-brand-primary transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          
          {/* STEP 1: DATE & TIME */}
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                  <CalendarIcon className="h-5 w-5 mr-2 text-brand-accent" /> Select a Date
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {availableDates.map((date) => {
                    const dateStr = date.toISOString().split('T')[0];
                    const isSelected = formData.date === dateStr;
                    return (
                      <button
                        key={dateStr}
                        type="button"
                        onClick={() => setFormData({ ...formData, date: dateStr, timeSlot: '' })}
                        className={`p-3 rounded-lg border text-center transition ${
                          isSelected 
                            ? 'bg-brand-primary text-white border-brand-primary' 
                            : 'bg-white border-slate-200 hover:border-brand-accent hover:text-brand-accent'
                        }`}
                      >
                        <div className="text-xs opacity-70 uppercase">{date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                        <div className="text-lg font-bold">{date.getDate()}</div>
                        <div className="text-xs opacity-70">{date.toLocaleDateString('en-US', { month: 'short' })}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {formData.date && (
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-brand-accent" /> Select a Time (GMT+1)
                  </h3>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setFormData({ ...formData, timeSlot: slot })}
                        className={`py-2 px-4 rounded-md border text-sm font-medium transition ${
                          formData.timeSlot === slot
                            ? 'bg-brand-accent text-white border-brand-accent'
                            : 'bg-white border-slate-200 hover:border-brand-accent'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  disabled={!formData.date || !formData.timeSlot}
                  onClick={() => setStep(2)}
                  className="px-6 py-2 bg-brand-primary text-white rounded-md font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-800 transition"
                >
                  Next Step
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: DETAILS */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    required
                    type="text"
                    name="clientName"
                    value={formData.clientName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                    placeholder="e.g. Youssef Alami"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Company (Optional)</label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                    placeholder="e.g. BTP Maroc"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                    placeholder="+212 6..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Consultation Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                  >
                    {Object.values(ConsultationType).map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Language</label>
                  <select
                    name="language"
                    value={formData.language}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                  >
                    {Object.values(Language).map(l => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              {formData.type === ConsultationType.IN_PERSON && (
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Meeting Location</label>
                    <input
                      required
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                      placeholder="e.g. Your Office in Rabat, or ProPublic HQ"
                    />
                 </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Topic / Objective</label>
                <textarea
                  required
                  name="topic"
                  value={formData.topic}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-brand-accent focus:border-brand-accent"
                  placeholder="Describe what you need help with (e.g. reviewing a CPS for a construction tender)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Upload Documents (Optional)</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md hover:border-brand-accent transition">
                  <div className="space-y-1 text-center">
                    <Upload className="mx-auto h-12 w-12 text-slate-400" />
                    <div className="flex text-sm text-slate-600">
                      <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-brand-accent hover:text-brand-primary focus-within:outline-none">
                        <span>Upload a file</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-slate-500">PDF, DOC up to 10MB</p>
                    {formData.documents.length > 0 && (
                        <p className="text-sm font-semibold text-green-600 mt-2">Selected: {formData.documents[0]}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-2 text-slate-600 hover:text-slate-900 font-medium"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                      if(formData.clientName && formData.email && formData.topic) setStep(3);
                      else alert('Please fill in required fields');
                  }}
                  className="px-6 py-2 bg-brand-primary text-white rounded-md font-medium hover:bg-blue-800 transition"
                >
                  Review Booking
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: SUMMARY */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <h3 className="font-bold text-lg text-slate-900 mb-4">Confirm Details</h3>
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
                  <div>
                    <dt className="text-sm font-medium text-slate-500">Date & Time</dt>
                    <dd className="mt-1 text-sm text-slate-900 font-semibold">{formData.date} at {formData.timeSlot}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-slate-500">Consultation Type</dt>
                    <dd className="mt-1 text-sm text-slate-900">{formData.type}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-slate-500">Client</dt>
                    <dd className="mt-1 text-sm text-slate-900">{formData.clientName}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-slate-500">Contact</dt>
                    <dd className="mt-1 text-sm text-slate-900">{formData.email} <br/> {formData.phone}</dd>
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <dt className="text-sm font-medium text-slate-500">Topic</dt>
                    <dd className="mt-1 text-sm text-slate-900">{formData.topic}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex items-start bg-blue-50 p-4 rounded-md">
                <AlertCircle className="h-5 w-5 text-blue-400 mt-0.5" />
                <div className="ml-3 text-sm text-blue-700">
                  <p>
                    By clicking confirm, you agree to our terms. This is a preliminary booking. 
                    Payment details will be arranged after the session or based on contract terms.
                  </p>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-2 text-slate-600 hover:text-slate-900 font-medium"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-brand-primary text-white rounded-md font-bold hover:bg-blue-800 transition shadow-lg disabled:opacity-70"
                >
                  {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                </button>
              </div>
            </div>
          )}

        </form>
      </div>
    </div>
  );
};

export default BookingPage;