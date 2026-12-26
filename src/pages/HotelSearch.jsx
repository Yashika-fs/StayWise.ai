import React, { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import hotelsData from '../data/hotels.json'; // static fallback data

const HotelSearch = () => {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [debouncedTerm, setDebouncedTerm] = useState(searchTerm);
  const debounceTimeout = useRef(null);

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Debounce user input
  useEffect(() => {
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    debounceTimeout.current = setTimeout(() => {
      setDebouncedTerm(searchTerm.trim());
    }, 500);
  }, [searchTerm]);

  // Fetch hotels when debounced term changes (or on first render)
  useEffect(() => {
    const term = debouncedTerm || 'New York'; // fallback default destination
  const fetchHotels = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      // Try Google Places API first if key is provided
      const googleKey = import.meta.env.VITE_GOOGLE_API_KEY?.trim();
      if (googleKey) {
        const googleResponse = await axios.get('https://maps.googleapis.com/maps/api/place/textsearch/json', {
          params: {
            query: term,
            type: 'lodging',
            key: googleKey,
          },
        });
        const results = googleResponse.data.results || [];
        if (results.length === 0) {
          setErrorMsg(`No hotels found for "${term}"`);
        }
        const mapped = results.map(item => ({
          _id: item.place_id,
          name: item.name,
          location: item.formatted_address || 'Unknown',
          price: 0,
          rating: item.rating || 0,
          image: item.photos?.[0]
            ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${item.photos[0].photo_reference}&key=${googleKey}`
            : 'https://via.placeholder.com/400x300',
        }));
        setHotels(mapped);
        return; // successful Google fetch, skip Booking.com
      }

      // Existing Booking.com integration (fallback when no Google key)
      const apiKey = import.meta.env.VITE_BOOKING_API_KEY?.trim();
      const apiHost = import.meta.env.VITE_BOOKING_API_HOST?.trim();

      // If no Booking.com credentials, use static data
      if (!apiKey || !apiHost) {
        const filtered = hotelsData.filter(hotel =>
          hotel.name.toLowerCase().includes(term.toLowerCase()) ||
          hotel.location.toLowerCase().includes(term.toLowerCase())
        );
        setHotels(filtered);
        if (filtered.length === 0) setErrorMsg(`No hotels found for "${term}"`);
        return;
      }

      const response = await axios.get('https://booking-com.p.rapidapi.com/v1/hotels/search', {
        params: {
          locale: 'en-gb',
          order_by: 'popularity',
          filter_by_currency: 'USD',
          units: 'metric',
          checkout_date: '2024-12-31',
          checkin_date: '2024-12-30',
          adults_number: 2,
          destination: term,
          page_number: '0',
          categories_filter_ids: 'class::2,class::4,free_cancellation::1',
          include_adjacency: 'true',
        },
        headers: {
          'X-RapidAPI-Key': apiKey,
          'X-RapidAPI-Host': apiHost,
        },
      });
      const results = response.data?.result || [];
      if (results.length === 0) {
        setErrorMsg(`No hotels found for "${term}"`);
      }
      const mapped = results.map(item => ({
        _id: item.id?.toString() || Math.random().toString(36).substr(2, 9),
        name: item.hotel_name || 'Unknown',
        location: item.city || 'Unknown',
        price: item.min_total_price || 0,
        rating: parseFloat(item.review_score) || 0,
        image: item.thumbnail_url || 'https://via.placeholder.com/400x300',
      }));
      setHotels(mapped);
    } catch (error) {
      console.error('Error fetching hotels:', error);
      // On any fetch error, fall back to static data
      const filtered = hotelsData.filter(hotel =>
        hotel.name.toLowerCase().includes(term.toLowerCase()) ||
        hotel.location.toLowerCase().includes(term.toLowerCase())
      );
      setHotels(filtered);
      setErrorMsg('Failed to fetch live data – showing static hotels.');
    } finally {
      setLoading(false);
    }
  };
    fetchHotels();
// setErrorMsg('');



  }, [debouncedTerm]);

  return (
    <div className="container mx-auto py-12 px-4 max-w-container-max">
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-display-lg text-staywise-blue text-3xl">Search Hotels</h2>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Location or name..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="border border-outline-variant rounded-lg px-4 py-2 focus:border-staywise-blue outline-none"
          />
          <button
            className="bg-action-gold text-white px-6 py-2 rounded-lg font-label-md"
            onClick={() => setDebouncedTerm(searchTerm.trim())}
          >Search</button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20">
          <span className="material-symbols-outlined animate-spin text-4xl text-staywise-blue" ref="refresh" />
        </div>
      ) : errorMsg ? (
        <div className="text-center py-20 text-on-surface-variant font-body-lg">{errorMsg}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map(hotel => (
            <div key={hotel._id} className="group ambient-glow rounded-2xl overflow-hidden bg-white transition-all shadow-md">
              <div className="relative h-64">
                <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-staywise-blue text-white px-3 py-1 rounded-full font-label-sm text-label-sm">
                  ${hotel.price}/night
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-md text-headline-md text-staywise-blue">{hotel.name}</h3>
                  <div className="flex items-center gap-1 text-action-gold">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="font-label-sm text-label-sm">{hotel.rating}</span>
                  </div>
                </div>
                <p className="text-on-surface-variant font-body-md text-body-md mb-4">{hotel.location}</p>
                <Link to={`/hotels/${hotel._id}`} className="block text-center bg-surface-gray hover:bg-staywise-blue hover:text-white transition-colors w-full py-2 rounded-lg font-label-md text-staywise-blue border border-staywise-blue/20">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HotelSearch;
