
import React from 'react';

const Responsibility: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full relative">
        <div className="flex min-h-[560px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-center justify-center p-8 text-center" style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCw_GWQni-Xt0C6G_CgKTxy4n5lC014yU52ZuKLirt179wjMyQri75OLZ3Al33TeLVWuMPE38kvZkc95_ZCxHROiA8NCCg7D2FFarfpCFQRgI66mgwMM2c6MWwrm91abv85nVP-elgUKJplXSE_IYb0NgxNsqynbjs19q8Z7j-Ad-l53MXmnRkRAU4l_IGcHKGsVuP2fyuowSkSprF2HoOV_SGVEHBxrNN5jkzNslM_WJyO6Wv1INhlwJZBZIwVpFSkUIUXq__xNpg")' }}>
          <div className="max-w-[800px] flex flex-col gap-4 text-white">
            <span className="text-primary font-bold tracking-widest uppercase text-sm bg-white/10 px-3 py-1 rounded-full w-fit mx-auto backdrop-blur-sm">Corporate Responsibility</span>
            <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] md:text-6xl drop-shadow-lg">
              Commitment Beyond the Container
            </h1>
            <p className="text-gray-200 text-lg font-normal leading-relaxed md:text-xl max-w-2xl mx-auto drop-shadow-md">
              We believe that industrial strength should come with environmental stewardship. Explore our commitment to eco-conscious conversion, community impact, and ethical sourcing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
              <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-blue-600 text-white text-base font-bold transition-all shadow-lg">
                Explore Our Impact
              </button>
              <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/50 text-base font-bold transition-all">
                View Sustainability Report
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full bg-white dark:bg-[#1a2634] py-12 border-b border-[#e7ecf3] dark:border-gray-800">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center justify-center p-8 rounded-xl bg-background-light dark:bg-[#131b26] group transition-all">
              <span className="material-symbols-outlined text-primary text-4xl mb-3">recycling</span>
              <p className="text-slate-900 dark:text-white text-4xl font-black leading-tight">500+</p>
              <p className="text-slate-600 dark:text-gray-400 text-base font-medium mt-1">Containers Repurposed</p>
            </div>
            <div className="flex flex-col items-center justify-center p-8 rounded-xl bg-background-light dark:bg-[#131b26] group transition-all">
              <span className="material-symbols-outlined text-primary text-4xl mb-3">co2</span>
              <p className="text-slate-900 dark:text-white text-4xl font-black leading-tight">30%</p>
              <p className="text-slate-600 dark:text-gray-400 text-base font-medium mt-1">Carbon Footprint Reduction</p>
            </div>
            <div className="flex flex-col items-center justify-center p-8 rounded-xl bg-background-light dark:bg-[#131b26] group transition-all">
              <span className="material-symbols-outlined text-primary text-4xl mb-3">handshake</span>
              <p className="text-slate-900 dark:text-white text-4xl font-black leading-tight">120+</p>
              <p className="text-slate-600 dark:text-gray-400 text-base font-medium mt-1">Community Projects Supported</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillars Section */}
      <section className="w-full py-16 md:py-24 max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col gap-12">
          <div className="text-center max-w-[800px] mx-auto">
            <h2 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] mb-4">
              Our Core Pillars of Responsibility
            </h2>
            <p className="text-slate-600 dark:text-gray-400 text-lg">
              We operate with transparency and purpose across three key areas to ensure a positive impact on both the planet and the people we serve.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-4 rounded-2xl border border-[#cfd9e7] dark:border-gray-700 bg-white dark:bg-[#1a2634] p-6 hover:shadow-lg transition-all">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                <span className="material-symbols-outlined text-3xl">eco</span>
              </div>
              <h3 className="text-slate-900 dark:text-white text-xl font-bold">Eco-Conscious Conversion</h3>
              <p className="text-slate-600 dark:text-gray-300 text-base leading-relaxed">
                We specialize in upcycling corten steel shipping containers, significantly reducing construction waste compared to traditional brick-and-mortar builds.
              </p>
            </div>
            <div className="flex flex-col gap-4 rounded-2xl border border-[#cfd9e7] dark:border-gray-700 bg-white dark:bg-[#1a2634] p-6 hover:shadow-lg transition-all">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                <span className="material-symbols-outlined text-3xl">diversity_3</span>
              </div>
              <h3 className="text-slate-900 dark:text-white text-xl font-bold">Community Impact</h3>
              <p className="text-slate-600 dark:text-gray-300 text-base leading-relaxed">
                We believe modular spaces can solve housing shortages. Sabi supports affordable housing initiatives and donates units for community centers.
              </p>
            </div>
            <div className="flex flex-col gap-4 rounded-2xl border border-[#cfd9e7] dark:border-gray-700 bg-white dark:bg-[#1a2634] p-6 hover:shadow-lg transition-all">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                <span className="material-symbols-outlined text-3xl">verified_user</span>
              </div>
              <h3 className="text-slate-900 dark:text-white text-xl font-bold">Ethical Sourcing</h3>
              <p className="text-slate-600 dark:text-gray-300 text-base leading-relaxed">
                Our supply chain is transparent. We source retired containers from reputable lines and ensure labor adheres to strict safety standards.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Responsibility;
