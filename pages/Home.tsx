
import React from 'react';
import { Page } from '../types';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-xl bg-slate-900 min-h-[500px]">
            <div 
              className="absolute inset-0 z-0 bg-cover bg-center" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCmXACfHifYYCMO8dZSC1FQ3VL4PSQyGEerbFyu433y6Ffh1EafUs73tQcKVOvoEUPe0TxyauLgyEDD3iJm9mmjAFAc--5eqVFmKM-UOxFNqd9gye1Owsw2z4-oj7vn1mRiuaKsKB_maPbTi99YZWh7caG7qQnoWjoKurnKqvxc_RvWsz9NCfB59cutXmK6JmgV87Eje9UbaycbfwsiDAeszVRTdonL830P2xA1bYfD7z-3744WOUNuqjpkhYqtgF49oHURc1o5IN0')" }}
            ></div>
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
            <div className="relative z-20 flex min-h-[500px] flex-col justify-center px-6 py-16 sm:px-12 lg:px-16">
              <div className="max-w-2xl">
                <h1 className="mb-4 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Innovative Container Solutions for Every Need
                </h1>
                <p className="mb-8 text-lg font-medium text-slate-200 sm:text-xl">
                  From secure storage to custom modular offices, we build the space you need with precision and speed.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => onNavigate(Page.Services)}
                    className="h-12 rounded-lg bg-primary px-6 text-base font-bold text-white hover:bg-blue-700 transition-colors shadow-lg"
                  >
                    View Inventory
                  </button>
                  <button 
                    onClick={() => onNavigate(Page.Projects)}
                    className="h-12 rounded-lg bg-white/10 px-6 text-base font-bold text-white backdrop-blur-sm hover:bg-white/20 transition-colors border border-white/20"
                  >
                    Custom Projects
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Our Core Services</h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">Explore our range of container solutions designed for versatility, durability, and rapid deployment.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div 
              onClick={() => onNavigate(Page.Services)}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer"
            >
              <div className="h-48 w-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAU42ZrtGDFVd3Y8vMYpyN1Ff5I7DhQs50ORm1t56fq7bJ3LjRGAFkzVSXcrW5zY7pJZzvGSwhZ_Uhq4rlMBaxGQzfYfV0XnmwH562qR-5-jOWfQJzrL9QQ3WxZfi4oK3RiWvCMPz9dS9KHVheICm4PW61aEXDzQV2WUqdwx7ljmwlerJx5WgfjOVMEKWLdzssq-MzBnsS_igxHaNWooXBMtIevogswDwCKnZzMoSwi_h6pBrw_bFjO3_8I4whfiSBdYQAcrvHzIDw')" }}></div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">Shipping Container Sales</h3>
                <p className="mb-4 flex-1 text-sm text-slate-600 dark:text-slate-400">New & Used containers available for immediate delivery across the region. Perfect for storage and transport.</p>
                <span className="inline-flex items-center text-sm font-bold text-primary">Learn more <span className="material-symbols-outlined ml-1 text-lg">arrow_forward</span></span>
              </div>
            </div>
            <div 
              onClick={() => onNavigate(Page.Services)}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer"
            >
              <div className="h-48 w-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBMZFScfaUfhCPQMZn-g_dqH6xH-cgwsf6d70DYKcozi_mLitmFhAIHt2xfl54kW8eNB7hKuQGESmEZ6VtCdS2kysGU63WJI5Rsx6_02L9ASQXkC3Tkf6XsR5dTWThTQxT_-Qxxr_khD-PoKv3AOi6QX4Kyc5ZLh7x64PpaXRQE9taGPPiQFZub1Ng3l0VrXc7s_Z2iOBCVGuAuIC6dxASEGjNZixRu0K3yUN9HzONSAKm88lWjZ5cnaqQdQrJQhsEfrXvWMuLmzWM')" }}></div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">Container Conversions</h3>
                <p className="mb-4 flex-1 text-sm text-slate-600 dark:text-slate-400">Custom modifications for pop-up retail shops, cozy housing units, coffee bars, and industrial workshops.</p>
                <span className="inline-flex items-center text-sm font-bold text-primary">View Gallery <span className="material-symbols-outlined ml-1 text-lg">arrow_forward</span></span>
              </div>
            </div>
            <div 
              onClick={() => onNavigate(Page.Services)}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer"
            >
              <div className="h-48 w-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBmDNWxPmyVQXsHkEjddyUcdXHG0IVsOBDPu-hJXFBXbw7DieYw419irJaZqAVLiHvpHBZ3J12oONYuh0MvovlsEURhyMrS-DOwwg5rEPqOJb7gSxJhtMXPFfJoo1FcxHA7Guu8NAvW2fQ-nDkfrmMzlyjK4dhGP2QkGqZHlKRIKSXaAGYKuhDVw1pPF6UARrxvzZPM44ziqybAmGBlagsDvh6Fgh4n81arGzKJlKfjI6AAz1uknOFhwmpUG7QcTxjZx07hNHWspyI')" }}></div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">Modular Container Spaces</h3>
                <p className="mb-4 flex-1 text-sm text-slate-600 dark:text-slate-400">Scalable office complexes and accommodation units designed for rapid on-site deployment and flexibility.</p>
                <span className="inline-flex items-center text-sm font-bold text-primary">Explore Options <span className="material-symbols-outlined ml-1 text-lg">arrow_forward</span></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="bg-slate-100 py-16 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div className="lg:w-1/3">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Why Choose Sabi?</h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">We don't just sell boxes; we engineer solutions. Our commitment to quality ensures your investment lasts a lifetime.</p>
            </div>
            <div className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-3 lg:w-2/3">
              <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
                <div className="flex size-12 items-center justify-center rounded-lg bg-blue-100 text-primary dark:bg-blue-900/30">
                  <span className="material-symbols-outlined">shield</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Extreme Durability</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Built with high-grade corten steel to withstand harsh weather, rust, and demanding industrial environments.</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
                <div className="flex size-12 items-center justify-center rounded-lg bg-blue-100 text-primary dark:bg-blue-900/30">
                  <span className="material-symbols-outlined">bolt</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Rapid Speed</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Deployment times up to 50% faster than traditional construction methods, getting you operational sooner.</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
                <div className="flex size-12 items-center justify-center rounded-lg bg-blue-100 text-primary dark:bg-blue-900/30">
                  <span className="material-symbols-outlined">eco</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Sustainability</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Eco-friendly upcycling of shipping containers reduces construction waste and carbon footprint significantly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Projects Gallery */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Recent Projects</h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">A glimpse into what we've built for our clients.</p>
            </div>
            <button 
              onClick={() => onNavigate(Page.Projects)}
              className="hidden text-sm font-bold text-primary hover:text-blue-700 sm:block"
            >
              View All Projects →
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2 h-[600px] md:h-[500px]">
            <div className="relative overflow-hidden rounded-xl md:col-span-2 md:row-span-2 group cursor-pointer" onClick={() => onNavigate(Page.Projects)}>
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCT7UeC90EzdGOAYP_cjGsStGhLBX7uB0pBnG8FH1Ovn4VhNPIhYbEotowKhdGohhzp5adOju49y9MbtqTM2uqU0SHoIXIfAkyAd7ftcFIfKhyrDj4Mz9T-18fICpVz0d3e6hPptCM0McecL7C86XrN-F2K_nDuxw965zSUNWzSi8p8SxwBrnlW2f_8LjTxL9V3awoduBOz4AsHJLI9olqglqOj54KcxZDBUNDSnIa1_Hm4_YPcenZRxv21rc7chXMXJlQzGVnooRs')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <p className="text-sm font-medium text-blue-300">Commercial</p>
                <h3 className="text-xl font-bold">TechHub Office Park</h3>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl group cursor-pointer" onClick={() => onNavigate(Page.Projects)}>
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCN0DLhDk3xqoFMaAohQa6VUg47OBsk4rntCMtOKbpjtHhVcgrFRnYtviprekuCOC0Gkpb5sCgxDIutU9APJdTnMpEvBtywYTdEcu6OYOCFKDiq4YzuOB9pExpYKtfmPruomEaOjWB1h3QkLewdGyoBCd2XITkNd4H2WXM0SPOvirxIzcIGF8-Sy6BI9gQcO4QZTczO4yHOxpn6rrtKPRsvIY__BGKSj6VeW67N9V8bpW1sCBFfiCBELm4CPHu1Ne_cLXnZ8WBX3Z8')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 p-4 text-white">
                <h3 className="text-lg font-bold">RedBox Café</h3>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl group cursor-pointer" onClick={() => onNavigate(Page.Projects)}>
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCiSPeITxa6zxUIpPs2D4cqSNIiTCh5LeJXtFx651Tyo85OUm0eC-R7ohsBHS-iym8f74lvj8SWrmAeNDENfV04dtHMgCY6q5FvLEQ_B-fw2ENVHuvcjiTO43ZwjBEFmiVLi3rp-cf_c0kxs0tR_z_2dpDqMRpgwWyl3pS77_zgSBrBP5e18A6po--jBwLoDlUMEhSMWnbiXrgdikfBcg2o9R0yLSSko3N4jv9pM083mnSOox5CH4zORgaWOSbPp_Ny-qOYc3OoHto')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 p-4 text-white">
                <h3 className="text-lg font-bold">The Wilder Cabin</h3>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl md:col-span-2 group cursor-pointer" onClick={() => onNavigate(Page.Projects)}>
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDZiTDT_oFaFjnxKe6D-eQLslqbzP7JgP-j5z_qs8t0MCVf_HrmgoQM8t8x7N6roLbDzbIRgyliytEvAi99YCn0w2rJnCgXydBBA-wTpzYUB8ewHyJK4r3jefMxYH7AYIbAxdSKry8lP21sQS2yrfllQeDxgWSjpiPgQdguPqzCRL2cIRSRPELblgrdtgpJrMHm3blfk45hPR03ZzoPenQ1Lys-HnPl2keGvhiaVp3TnpvncVkg-ce80wZ5hAMTBaGHE7kELldbHk0')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80"></div>
              <div className="absolute bottom-0 left-0 p-4 text-white">
                <h3 className="text-lg font-bold">Logistics Center Bravo</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
