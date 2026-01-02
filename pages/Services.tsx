
import React from 'react';
import { Page } from '../types';

interface ServicesProps {
  onNavigate: (page: Page) => void;
}

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40 z-10"></div>
          <img 
            alt="Industrial shipping container yard" 
            className="h-full w-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrKclUXuHmLisVoOlB8bnKNIpxMt1z8DjpDI_ssllv_6AprbhL49poMdjlqfPVcSKeZC_a1DdGSIKbAnOI7_srlkyoyY48NzJp_Pb9oDmthlu11JyEEXc54rrkiOZuFXwuKvhQ2rthk43L0UiuhWiMIJYuThey6DNTr6Y_wGRqmdppMALHrPBws3w8hwbeSMcgWz60XSpgBC-L6CaU8zQnQDn7bt7r0sbc4v30M9y-WWeDcGeeY5WqlKfGCwB7MOsHjV46wjfN-Jw"
          />
        </div>
        <div className="relative z-10 mx-auto flex min-h-[600px] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6 text-white">
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Modular Container Solutions
            </h1>
            <p className="max-w-2xl text-lg text-slate-200 sm:text-xl leading-relaxed">
              Engineered for efficiency. Built to last. We provide fast, durable, and custom container conversions for industrial, mining, and commercial needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => onNavigate(Page.Projects)}
                className="h-12 px-8 rounded-lg bg-primary hover:bg-blue-700 font-bold transition-colors shadow-lg"
              >
                View Our Services
              </button>
              <button 
                onClick={() => onNavigate(Page.Contact)}
                className="h-12 px-8 rounded-lg bg-white/10 hover:bg-white/20 font-bold backdrop-blur-sm border border-white/20 transition-colors"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Office Containers */}
      <section className="py-20 bg-background-light dark:bg-background-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                  <span className="material-symbols-outlined text-[18px]">apartment</span>
                  Site Operations
                </div>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">Office Containers</h3>
                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                  Turnkey site offices delivered ready to work. Our office units come fully insulated, electrified, and secure, perfect for construction managers and administrative staff operating in remote locations.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: 'thermometer', title: 'Fully Insulated', desc: 'Temperature controlled 24/7' },
                  { icon: 'mode_fan', title: 'HVAC Ready', desc: 'Pre-installed A/C units' },
                  { icon: 'lock', title: 'Secure Locking', desc: 'High-security lock bars' },
                  { icon: 'bolt', title: 'Plug & Play', desc: 'Full electrical fit-out' },
                ].map((spec) => (
                  <div key={spec.title} className="flex items-start gap-3 p-4 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 shadow-sm">
                    <span className="material-symbols-outlined text-primary">{spec.icon}</span>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{spec.title}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{spec.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl group">
                <img 
                  alt="Modern office interior" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOotYv4lBSrA3cuMTVHF7oaGcZPSbskDN59mBNNKO7w6g0igAov_liwN2z3nAxVhAjs-5WonxIR7NvvOP4NsBnQBZS8YdOiesA5KZDt3Dz5V03adFvBzxA7RnDyxM6TIiyPn-9WU4ybCAt9setdkbts6vTP90toq5LL0RVEhQHHr8puR817IBWj7fatimrWS_xLQ6YYw8C8Oc6nlmzKKYVDutZpB3UjGZzocN0VPLDITmSIgqszBK3qSZAVh8I23s43W6r-O3dSgY"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industrial Kitchens */}
      <section className="py-20 bg-white dark:bg-surface-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
            <div className="flex-1 space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                  <span className="material-symbols-outlined text-[18px]">restaurant</span>
                  Food Services
                </div>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">Industrial Kitchens</h3>
                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                  HACCP-compliant mobile kitchens and refrigeration units for industrial catering. We build sanitary, efficient spaces for large-scale food preparation in the field.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: 'kitchen', title: 'Cold Storage', desc: 'Reefer units available' },
                  { icon: 'sanitizer', title: 'Hygienic Design', desc: 'Easy-clean surfaces' },
                  { icon: 'soup_kitchen', title: 'Fully Equipped', desc: 'Gas & extraction installed' },
                  { icon: 'water_heater', title: 'Hot Water', desc: 'Integrated plumbing' },
                ].map((spec) => (
                  <div key={spec.title} className="flex items-start gap-3 p-4 rounded-lg bg-background-light dark:bg-background-dark border border-slate-200 dark:border-slate-700 shadow-sm">
                    <span className="material-symbols-outlined text-primary">{spec.icon}</span>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{spec.title}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{spec.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl group">
                <img 
                  alt="Industrial kitchen conversion" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvVZg45DEcXgiFhJZ5QR4MdewdQQK8EojYAHXaO3sC60Zy9HXQAghz_sEgddJmlcSZeMrAVz0BkWqViE8IU2LkB1pYm6h72qYhblqVJ502Pqjmgm2_ZMU8ljEkfnsreR4U-JLAga6YG81pvqgeQmVnf3Jv4ayGzAi0hLa5DUemnJR9YS0AzGNF3WF-GlR8YrW-SCLp-aIV56DteDDPXVnmHbFjfFNT8yOCJxk0gu8xrrNP-p4NsI3ba9aW4pi2gucUwVpffaoGdWs"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
