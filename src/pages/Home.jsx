import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [destination, setDestination] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (destination.trim()) {
      navigate(`/hotels?search=${encodeURIComponent(destination)}`);
    } else {
      navigate('/hotels');
    }
  };

  return (
    <>
      <section className="relative min-h-[870px] flex items-center justify-center overflow-hidden px-margin-mobile md:px-margin-desktop">
        <div className="absolute inset-0 z-0">
          <img alt="Luxury Resort" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhUn5snjE4ezTzTH1nBWdLUKu4FiNVOf8W4Yv1_bHj_9wKwHiuoAURs0a_o7iHWrGsX70JB0iuGfe3fu8QEbU6IKTnyX-OCKnVKb-ffi_uno2MOQeH4LBvHzNDfwphgbN_JBDGPw3Zau5TCEgLMcXscF07JXp_UFqNiYsxUFb1O6sjqzBIGsou-bvvwKvDz7fjcap7UeEb_UxutRlsIOZsmL-EKShmNR3c0_Yu8c2u0I4-36ikx1AMAHNHawszQXOmIm4bglnV_dbv"/>
          <div className="absolute inset-0 bg-staywise-blue/20 backdrop-blur-[2px]"></div>
        </div>
        <div className="relative z-10 w-full max-w-container-max mx-auto text-center">
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-6 drop-shadow-lg">
            Find Your Perfect Stay, <br/><span className="text-action-gold">Powered by Intelligence.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-white/90 mb-12 max-w-2xl mx-auto drop-shadow-md">
            StayWise AI analyzes millions of data points to find accommodations that perfectly match your preferences and budget.
          </p>
          <div className="max-w-4xl mx-auto glass-card rounded-2xl p-4 md:p-6 shadow-2xl flex flex-col md:flex-row items-stretch gap-4">
            <div className="flex-1 flex flex-col items-start px-4 border-b md:border-b-0 md:border-r border-outline-variant/30 py-2">
              <label className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">Destination</label>
              <div className="flex items-center gap-2 w-full">
                <span className="material-symbols-outlined text-staywise-blue">location_on</span>
                <input 
                  className="bg-transparent border-none focus:ring-0 w-full font-body-md text-body-md placeholder:text-outline" 
                  placeholder="Where are you going?" 
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
            </div>
            <div className="flex-1 flex flex-col items-start px-4 border-b md:border-b-0 md:border-r border-outline-variant/30 py-2">
              <label className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">Dates</label>
              <div className="flex items-center gap-2 w-full">
                <span className="material-symbols-outlined text-staywise-blue">calendar_today</span>
                <input className="bg-transparent border-none focus:ring-0 w-full font-body-md text-body-md placeholder:text-outline" placeholder="Add dates" type="text"/>
              </div>
            </div>
            <div className="flex-1 flex flex-col items-start px-4 py-2">
              <label className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">Guests</label>
              <div className="flex items-center gap-2 w-full">
                <span className="material-symbols-outlined text-staywise-blue">group</span>
                <input className="bg-transparent border-none focus:ring-0 w-full font-body-md text-body-md placeholder:text-outline" placeholder="Add guests" type="text"/>
              </div>
            </div>
            <button 
              onClick={handleSearch}
              className="bg-action-gold text-white px-10 py-4 rounded-xl font-headline-md text-headline-md flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-lg"
            >
              <span className="material-symbols-outlined spark-icon" style={{fontVariationSettings: "'FILL' 1"}}>auto_awesome</span>
              Search
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
