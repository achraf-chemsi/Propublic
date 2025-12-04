import React, { useEffect, useState } from 'react';
import { db } from '../services/db';
import { Booking, BookingStatus } from '../types';
import { Check, X, Eye, FileText, Calendar, Filter } from 'lucide-react';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<BookingStatus | 'ALL'>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    setLoading(true);
    const data = await db.bookings.getAll();
    // Sort by date descending
    setBookings(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    setLoading(false);
  };

  const updateStatus = async (id: string, status: BookingStatus) => {
    await db.bookings.updateStatus(id, status);
    loadBookings(); // Refresh
  };

  const filteredBookings = filter === 'ALL' 
    ? bookings 
    : bookings.filter(b => b.status === filter);

  const getStatusColor = (status: BookingStatus) => {
    switch(status) {
      case BookingStatus.CONFIRMED: return 'bg-green-100 text-green-800';
      case BookingStatus.PENDING: return 'bg-yellow-100 text-yellow-800';
      case BookingStatus.CANCELLED: return 'bg-red-100 text-red-800';
      case BookingStatus.COMPLETED: return 'bg-slate-100 text-slate-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
           <p className="text-slate-500">Overview of consultation requests</p>
        </div>
        <div className="flex gap-2 mt-4 md:mt-0">
          <div className="relative">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="appearance-none bg-white border border-slate-300 px-4 py-2 pr-8 rounded-md text-sm font-medium focus:outline-none focus:ring-1 focus:ring-brand-accent"
            >
              <option value="ALL">All Status</option>
              <option value={BookingStatus.PENDING}>Pending</option>
              <option value={BookingStatus.CONFIRMED}>Confirmed</option>
              <option value={BookingStatus.COMPLETED}>Completed</option>
              <option value={BookingStatus.CANCELLED}>Cancelled</option>
            </select>
            <Filter className="w-4 h-4 text-slate-500 absolute right-2 top-3 pointer-events-none" />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20">Loading...</div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Client</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date & Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Topic</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {filteredBookings.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                      No bookings found.
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-brand-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {booking.clientName.charAt(0)}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-slate-900">{booking.clientName}</div>
                            <div className="text-sm text-slate-500">{booking.email}</div>
                            {booking.companyName && <div className="text-xs text-slate-400">{booking.companyName}</div>}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-slate-900">{booking.type}</span>
                        <div className="text-xs text-slate-500">{booking.language}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-col">
                            <div className="flex items-center text-sm text-slate-900">
                                <Calendar className="w-3 h-3 mr-1 text-slate-400" /> {booking.date}
                            </div>
                            <div className="text-xs text-slate-500 mt-1 pl-4">{booking.timeSlot}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-slate-500 truncate max-w-xs" title={booking.topic}>
                          {booking.topic}
                        </p>
                        {booking.documents.length > 0 && (
                            <div className="flex items-center mt-1 text-xs text-blue-600">
                                <FileText className="w-3 h-3 mr-1" /> {booking.documents.length} File(s)
                            </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        {booking.status === BookingStatus.PENDING && (
                          <div className="flex justify-end gap-2">
                            <button 
                                onClick={() => updateStatus(booking.id, BookingStatus.CONFIRMED)}
                                className="text-green-600 hover:text-green-900 bg-green-50 p-1 rounded-md" 
                                title="Approve"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button 
                                onClick={() => updateStatus(booking.id, BookingStatus.CANCELLED)}
                                className="text-red-600 hover:text-red-900 bg-red-50 p-1 rounded-md" 
                                title="Reject"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                        {booking.status === BookingStatus.CONFIRMED && (
                             <button 
                                onClick={() => updateStatus(booking.id, BookingStatus.COMPLETED)}
                                className="text-blue-600 hover:text-blue-900 text-xs border border-blue-200 px-2 py-1 rounded"
                             >
                               Mark Complete
                            </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;