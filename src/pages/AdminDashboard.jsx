import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="container mx-auto py-12 px-4 max-w-container-max">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="font-display-lg text-staywise-blue text-3xl">Admin Dashboard</h2>
          <p className="text-on-surface-variant font-body-md mt-1">Manage hotels, bookings, and users.</p>
        </div>
        <button className="bg-action-gold text-white px-6 py-2 rounded-lg font-label-md flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px]">add</span>
          Add New Hotel
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white rounded-2xl p-6 border border-outline-variant/30 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-staywise-blue/10 rounded-xl text-staywise-blue">
              <span className="material-symbols-outlined">hotel</span>
            </div>
            <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">+12%</span>
          </div>
          <h4 className="text-on-surface-variant font-body-sm text-sm uppercase tracking-wider mb-1">Total Hotels</h4>
          <p className="font-display-lg text-3xl text-staywise-blue">142</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-outline-variant/30 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-action-gold/10 rounded-xl text-action-gold">
              <span className="material-symbols-outlined">book_online</span>
            </div>
            <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">+5.4%</span>
          </div>
          <h4 className="text-on-surface-variant font-body-sm text-sm uppercase tracking-wider mb-1">Total Bookings</h4>
          <p className="font-display-lg text-3xl text-staywise-blue">8,942</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-outline-variant/30 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-green-100 rounded-xl text-green-700">
              <span className="material-symbols-outlined">payments</span>
            </div>
            <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">+18%</span>
          </div>
          <h4 className="text-on-surface-variant font-body-sm text-sm uppercase tracking-wider mb-1">Revenue (MTD)</h4>
          <p className="font-display-lg text-3xl text-staywise-blue">$1.2M</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-outline-variant/30 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-purple-100 rounded-xl text-purple-700">
              <span className="material-symbols-outlined">group</span>
            </div>
            <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">+2.1%</span>
          </div>
          <h4 className="text-on-surface-variant font-body-sm text-sm uppercase tracking-wider mb-1">Active Users</h4>
          <p className="font-display-lg text-3xl text-staywise-blue">45.2K</p>
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="bg-white rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-outline-variant/30 flex justify-between items-center">
          <h3 className="font-headline-md text-staywise-blue">Recent Bookings</h3>
          <button className="text-staywise-blue font-label-sm hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-gray text-on-surface-variant font-label-sm uppercase text-xs">
                <th className="p-4 border-b border-outline-variant/30">Booking ID</th>
                <th className="p-4 border-b border-outline-variant/30">User</th>
                <th className="p-4 border-b border-outline-variant/30">Hotel</th>
                <th className="p-4 border-b border-outline-variant/30">Check In</th>
                <th className="p-4 border-b border-outline-variant/30">Amount</th>
                <th className="p-4 border-b border-outline-variant/30">Status</th>
                <th className="p-4 border-b border-outline-variant/30">Actions</th>
              </tr>
            </thead>
            <tbody className="font-body-md text-sm">
              <tr className="hover:bg-surface-gray/50 transition-colors">
                <td className="p-4 border-b border-outline-variant/20 font-bold text-staywise-blue">BKG-8472</td>
                <td className="p-4 border-b border-outline-variant/20">John Doe</td>
                <td className="p-4 border-b border-outline-variant/20">Azure Vista Resort</td>
                <td className="p-4 border-b border-outline-variant/20">Oct 15, 2024</td>
                <td className="p-4 border-b border-outline-variant/20">$2,100</td>
                <td className="p-4 border-b border-outline-variant/20">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">Confirmed</span>
                </td>
                <td className="p-4 border-b border-outline-variant/20">
                  <button className="text-staywise-blue hover:text-action-gold transition-colors material-symbols-outlined text-[20px]">more_vert</button>
                </td>
              </tr>
              <tr className="hover:bg-surface-gray/50 transition-colors">
                <td className="p-4 border-b border-outline-variant/20 font-bold text-staywise-blue">BKG-3928</td>
                <td className="p-4 border-b border-outline-variant/20">Jane Smith</td>
                <td className="p-4 border-b border-outline-variant/20">Lumina Lodge</td>
                <td className="p-4 border-b border-outline-variant/20">Dec 05, 2024</td>
                <td className="p-4 border-b border-outline-variant/20">$1,550</td>
                <td className="p-4 border-b border-outline-variant/20">
                  <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-bold">Pending</span>
                </td>
                <td className="p-4 border-b border-outline-variant/20">
                  <button className="text-staywise-blue hover:text-action-gold transition-colors material-symbols-outlined text-[20px]">more_vert</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
