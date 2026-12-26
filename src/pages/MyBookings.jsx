import React from 'react';
import { Link } from 'react-router-dom';

const MyBookings = () => {
  // Mockup bookings
  const bookings = [
    {
      id: 'BKG-847291',
      hotelName: 'Azure Vista Resort',
      location: 'Positano, Italy',
      checkIn: '2024-10-15',
      checkOut: '2024-10-20',
      status: 'Confirmed',
      amount: 2100,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-zJRwC7PRkY6ayadIt9HQwOy1Y4uawSbEEoQjkmevV7kRIWCAGquJP15_dT-5ee_YtGqDYeW-DELN2Jv74bTmUO7Yaq28R8jlxKdR5PZk5Z1z4zg-l7TYlkM_T31diuBpxzJt5sSriR2ntWgCk0Fm-79uechFmo1kvogAbB0LM8CF0jccgtRluIxkC1mOBb4C-RZ-Zt8Ymq9TAVKBAaqFYBq2O6pTIt12DeOf8D1D7p0F2mEj71HHj548mTaRvynpQzgtgld4q4Ls'
    },
    {
      id: 'BKG-392817',
      hotelName: 'Lumina Lodge',
      location: 'Zermatt, Switzerland',
      checkIn: '2024-12-05',
      checkOut: '2024-12-10',
      status: 'Pending',
      amount: 1550,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJ7nbATHae1eCzfnbBOnkisP4eCpqLM3Bgw90s4OFbJDCgp1HIsSyIOBNDRYd-Kbt5b0Ro0Zu_drVhimm-aEQU3qzhe4108Gdyx5nTouxpJhr_Xu_liZtttuqh79K0rwgYNo9u-VnKFFd7vRPygXWPgHpWkQtGI4f2aBhaWfiQE6yvTfMxw999IGDGPsy6On-cHvesjTsrYOMLBxBnGPqWFy6m63Dj308EoVVGmXJ9WXr0YD3Tz83ccMi7hXXQ8RqU5VU5hyvC_cdN'
    }
  ];

  return (
    <div className="container mx-auto py-12 px-4 max-w-container-max">
      <div className="mb-10">
        <h2 className="font-display-lg text-staywise-blue text-3xl mb-2">My Bookings</h2>
        <p className="text-on-surface-variant font-body-md">Manage your upcoming stays and past trips.</p>
      </div>

      <div className="space-y-6">
        {bookings.map(booking => (
          <div key={booking.id} className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/40 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow">
            <div className="w-full md:w-64 h-48 rounded-xl overflow-hidden shrink-0">
              <img src={booking.image} alt={booking.hotelName} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-xs font-bold uppercase text-staywise-blue/60 tracking-wider mb-1 block">Booking #{booking.id}</span>
                    <h3 className="font-headline-md text-staywise-blue">{booking.hotelName}</h3>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {booking.status}
                  </span>
                </div>
                <p className="text-on-surface-variant flex items-center gap-1 font-body-md text-sm mb-4">
                  <span className="material-symbols-outlined text-[16px]">location_on</span> {booking.location}
                </p>
                
                <div className="flex gap-8 border-t border-outline-variant/30 pt-4 mt-4">
                  <div>
                    <p className="text-xs text-text-muted uppercase font-bold mb-1">Check In</p>
                    <p className="font-label-md text-staywise-blue">{booking.checkIn}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-muted uppercase font-bold mb-1">Check Out</p>
                    <p className="font-label-md text-staywise-blue">{booking.checkOut}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-muted uppercase font-bold mb-1">Total</p>
                    <p className="font-label-md text-staywise-blue">${booking.amount}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col justify-end gap-3 md:border-l md:border-outline-variant/30 md:pl-6">
              <button className="bg-staywise-blue text-white px-6 py-2 rounded-lg font-label-md hover:opacity-90">View Details</button>
              <button className="text-error border border-error/30 hover:bg-error/10 px-6 py-2 rounded-lg font-label-md transition-colors">Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;
