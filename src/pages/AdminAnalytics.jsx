import React from 'react';

const AdminAnalytics = () => {
  return (
    <div className="container mx-auto py-12 px-4 max-w-container-max">
      <div className="mb-8">
        <h2 className="font-display-lg text-staywise-blue text-3xl">Analytics & Reports</h2>
        <p className="text-on-surface-variant font-body-md mt-1">Deep dive into platform performance and user trends.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Main Chart Area Mockup */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-outline-variant/30 shadow-sm h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-md text-staywise-blue text-xl">Revenue Overview</h3>
            <select className="border border-outline-variant rounded-lg px-3 py-1 text-sm outline-none">
              <option>Last 30 Days</option>
              <option>This Year</option>
              <option>All Time</option>
            </select>
          </div>
          <div className="flex-1 bg-surface-gray rounded-xl flex items-center justify-center border border-dashed border-outline-variant">
            <p className="text-on-surface-variant font-body-md flex items-center gap-2">
              <span className="material-symbols-outlined">bar_chart</span>
              Chart Visualization Placeholder
            </p>
          </div>
        </div>

        {/* Secondary Info */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-outline-variant/30 shadow-sm">
            <h3 className="font-headline-md text-staywise-blue text-lg mb-4">Top Destinations</h3>
            <ul className="space-y-4">
              <li className="flex justify-between items-center">
                <span className="font-body-md text-sm">Kyoto, Japan</span>
                <span className="font-bold text-staywise-blue">24%</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="font-body-md text-sm">Paris, France</span>
                <span className="font-bold text-staywise-blue">18%</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="font-body-md text-sm">Bali, Indonesia</span>
                <span className="font-bold text-staywise-blue">15%</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="font-body-md text-sm">Rome, Italy</span>
                <span className="font-bold text-staywise-blue">12%</span>
              </li>
            </ul>
          </div>

          <div className="bg-staywise-blue p-6 rounded-2xl shadow-sm text-white relative overflow-hidden">
            <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-action-gold/20 rounded-full blur-2xl"></div>
            <h3 className="font-headline-md text-xl mb-2 relative z-10">AI Booking Insights</h3>
            <p className="font-body-sm text-sm text-white/80 mb-4 relative z-10">Smart suggestions generated from user search patterns.</p>
            <div className="bg-white/10 rounded-xl p-4 relative z-10 border border-white/20">
              <p className="text-sm">Demand for eco-friendly resorts in Europe is up <strong>35%</strong> this month. Consider onboarding more sustainable properties.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
