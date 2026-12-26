import React from 'react';

const Support = () => {
  return (
    <div className="container mx-auto py-16 px-4 max-w-4xl">
      <div className="text-center mb-12">
        <h2 className="font-display-lg text-staywise-blue text-4xl mb-4">How can we help?</h2>
        <p className="text-on-surface-variant font-body-lg">Search our knowledge base or get in touch with our team.</p>
      </div>

      <div className="relative max-w-2xl mx-auto mb-16">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">search</span>
        <input 
          type="text" 
          placeholder="Search for articles, guides, or FAQs..." 
          className="w-full pl-12 pr-4 py-4 rounded-full border border-outline-variant focus:border-action-gold focus:ring-1 focus:ring-action-gold outline-none shadow-sm text-lg"
        />
        <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-action-gold text-white px-6 py-2 rounded-full font-label-md">Search</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="bg-white p-6 rounded-2xl border border-outline-variant/40 text-center hover:shadow-md transition-shadow cursor-pointer">
          <div className="w-16 h-16 bg-staywise-blue/5 rounded-full flex items-center justify-center mx-auto mb-4 text-staywise-blue">
            <span className="material-symbols-outlined text-3xl">book_online</span>
          </div>
          <h3 className="font-headline-md text-staywise-blue text-lg mb-2">Booking Issues</h3>
          <p className="text-on-surface-variant text-sm">Help with modifications, cancellations, and confirmations.</p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-outline-variant/40 text-center hover:shadow-md transition-shadow cursor-pointer">
          <div className="w-16 h-16 bg-staywise-blue/5 rounded-full flex items-center justify-center mx-auto mb-4 text-staywise-blue">
            <span className="material-symbols-outlined text-3xl">payments</span>
          </div>
          <h3 className="font-headline-md text-staywise-blue text-lg mb-2">Payments & Refunds</h3>
          <p className="text-on-surface-variant text-sm">Billing inquiries, receipts, and refund statuses.</p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-outline-variant/40 text-center hover:shadow-md transition-shadow cursor-pointer">
          <div className="w-16 h-16 bg-staywise-blue/5 rounded-full flex items-center justify-center mx-auto mb-4 text-staywise-blue">
            <span className="material-symbols-outlined text-3xl">person</span>
          </div>
          <h3 className="font-headline-md text-staywise-blue text-lg mb-2">Account Management</h3>
          <p className="text-on-surface-variant text-sm">Password resets, profile updates, and preferences.</p>
        </div>
      </div>

      <div className="bg-surface-gray rounded-3xl p-8 md:p-12 text-center border border-outline-variant/20">
        <h3 className="font-headline-lg text-staywise-blue mb-4">Still need help?</h3>
        <p className="text-on-surface-variant mb-8">Our support team is available 24/7 to assist you with any questions.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-staywise-blue text-white px-8 py-3 rounded-xl font-label-md flex items-center justify-center gap-2 hover:bg-staywise-blue/90">
            <span className="material-symbols-outlined text-[20px]">chat</span>
            Live Chat
          </button>
          <button className="bg-white text-staywise-blue border border-staywise-blue px-8 py-3 rounded-xl font-label-md flex items-center justify-center gap-2 hover:bg-surface-gray">
            <span className="material-symbols-outlined text-[20px]">mail</span>
            Email Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default Support;
