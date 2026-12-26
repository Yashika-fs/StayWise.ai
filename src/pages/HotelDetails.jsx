import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const HotelDetails = () => {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const response = await axios.get(`/api/hotels/${id}`);
        setHotel(response.data);
      } catch (error) {
        console.error('Error fetching hotel details:', error);
        // Fallback mockup data
        setHotel({
          _id: id,
          name: 'Azure Vista Resort',
          location: 'Positano, Italy',
          description: 'A luxurious resort offering panoramic ocean views and world-class amenities. Enjoy our infinity pools, 2 Michelin star restaurant, and premium suites.',
          price: 420,
          rating: 4.9,
          amenities: ['Infinity Pool', 'Spa', 'Restaurant', 'Free WiFi', 'Gym'],
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-zJRwC7PRkY6ayadIt9HQwOy1Y4uawSbEEoQjkmevV7kRIWCAGquJP15_dT-5ee_YtGqDYeW-DELN2Jv74bTmUO7Yaq28R8jlxKdR5PZk5Z1z4zg-l7TYlkM_T31diuBpxzJt5sSriR2ntWgCk0Fm-79uechFmo1kvogAbB0LM8CF0jccgtRluIxkC1mOBb4C-RZ-Zt8Ymq9TAVKBAaqFYBq2O6pTIt12DeOf8D1D7p0F2mEj71HHj548mTaRvynpQzgtgld4q4Ls'
        });
      } finally {
        setLoading(false);
      }
    };
    fetchHotel();
  }, [id]);

  if (loading) return <div className="text-center py-20"><span className="material-symbols-outlined animate-spin text-4xl text-staywise-blue">refresh</span></div>;
  if (!hotel) return <div className="text-center py-20">Hotel not found</div>;

  return (
    <div className="container mx-auto py-12 px-4 max-w-container-max">
      <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-outline-variant/30">
        <div className="h-[400px] w-full relative">
          <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8 text-white">
            <h1 className="font-display-lg text-4xl mb-2">{hotel.name}</h1>
            <p className="font-body-lg flex items-center gap-2"><span className="material-symbols-outlined">location_on</span>{hotel.location}</p>
          </div>
        </div>

        <div className="p-8 md:p-12 flex flex-col md:flex-row gap-12">
          <div className="flex-1 space-y-8">
            <div>
              <h3 className="font-headline-md text-staywise-blue mb-4">About this hotel</h3>
              <p className="text-on-surface-variant font-body-md leading-relaxed">{hotel.description}</p>
            </div>
            <div>
              <h3 className="font-headline-md text-staywise-blue mb-4">Amenities</h3>
              <div className="flex flex-wrap gap-3">
                {hotel.amenities?.map((amenity, idx) => (
                  <span key={idx} className="bg-surface-gray px-4 py-2 rounded-full font-label-md text-staywise-blue flex items-center gap-2 border border-outline-variant/30">
                    <span className="material-symbols-outlined text-sm">check_circle</span> {amenity}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full md:w-[350px]">
            <div className="glass-card rounded-2xl p-6 shadow-lg border border-outline-variant/30 sticky top-28 bg-surface-gray/50">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <span className="text-3xl font-display-lg text-staywise-blue">${hotel.price}</span>
                  <span className="text-text-muted font-body-md"> / night</span>
                </div>
                <div className="flex items-center gap-1 text-action-gold mb-1">
                  <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span className="font-label-md">{hotel.rating}</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="border border-outline-variant rounded-xl overflow-hidden">
                  <div className="flex border-b border-outline-variant">
                    <div className="p-3 w-1/2 border-r border-outline-variant">
                      <label className="block text-[10px] uppercase font-bold text-staywise-blue mb-1">Check-in</label>
                      <input type="date" className="w-full bg-transparent outline-none text-sm" />
                    </div>
                    <div className="p-3 w-1/2">
                      <label className="block text-[10px] uppercase font-bold text-staywise-blue mb-1">Check-out</label>
                      <input type="date" className="w-full bg-transparent outline-none text-sm" />
                    </div>
                  </div>
                  <div className="p-3">
                    <label className="block text-[10px] uppercase font-bold text-staywise-blue mb-1">Guests</label>
                    <select className="w-full bg-transparent outline-none text-sm">
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4+ Guests</option>
                    </select>
                  </div>
                </div>
              </div>

              <button className="w-full bg-action-gold text-white font-headline-md py-4 rounded-xl shadow-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;
