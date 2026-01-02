
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="w-full">
      <section className="px-6 py-12 lg:py-16 max-w-7xl mx-auto">
        <div className="flex flex-col gap-3 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">Let's Build Your Space</h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-normal leading-relaxed">Whether you need a simple storage unit or a complex modular office, our team is ready to assist. Reach out to our container experts today.</p>
        </div>
      </section>

      <section className="px-6 pb-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div className="flex gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-primary bg-primary/10 p-3 rounded-lg h-fit">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <h2 className="text-base font-bold leading-tight">Sales Inquiry</h2>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">For new orders and quotes.</p>
                  <p className="text-primary font-medium text-sm">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-primary bg-primary/10 p-3 rounded-lg h-fit">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <h2 className="text-base font-bold leading-tight">HQ Location</h2>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Visits by appointment only.</p>
                  <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">1200 Logistics Way, Industrial Park, LA, CA 90210</p>
                </div>
              </div>
            </div>
            {/* Map Placeholder */}
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 h-64 relative bg-slate-200 dark:bg-slate-800">
              <img alt="Map placeholder" className="w-full h-full object-cover opacity-50 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZYP4pZ6LIUNfsbM_J5Q-RW6q3Q8EKJMmmHvWT8lrnxrjp9qUnlNVeaXPXLSIpKtpdud2J8Q6bbSRy-ehQGKXrT-SOgni5K8paKalUprPocgqpbNSQoPmYrvOFAL0aDIMD3QVuUzHB3FeUVe25gUkgLxBkz7cSaSR618tj81lQ0baWC5m-dANoZtTa9S_mFIorm9JLFiisZTnqL0qJkVCDG8Oe1L5DXKipbuap1Xy07nrEuFO62xLwfnJfV8SlzUHRSt09zSrbMqI"/>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-symbols-outlined text-5xl text-primary">location_on</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-sm">
              <h3 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Send us a message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input className="w-full rounded-lg border-slate-300 dark:border-slate-700 dark:bg-slate-800 px-4 py-3" placeholder="Full Name" type="text" />
                  <input className="w-full rounded-lg border-slate-300 dark:border-slate-700 dark:bg-slate-800 px-4 py-3" placeholder="Company Name" type="text" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input className="w-full rounded-lg border-slate-300 dark:border-slate-700 dark:bg-slate-800 px-4 py-3" placeholder="Email Address" type="email" />
                  <input className="w-full rounded-lg border-slate-300 dark:border-slate-700 dark:bg-slate-800 px-4 py-3" placeholder="Phone Number" type="tel" />
                </div>
                <select className="w-full rounded-lg border-slate-300 dark:border-slate-700 dark:bg-slate-800 px-4 py-3">
                  <option>Buying Shipping Containers</option>
                  <option>Modular Office Conversions</option>
                  <option>Industrial Solutions</option>
                </select>
                <textarea className="w-full rounded-lg border-slate-300 dark:border-slate-700 dark:bg-slate-800 px-4 py-3 h-32" placeholder="Project Details..."></textarea>
                <button type="button" className="w-full md:w-auto px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                  Send Message <span className="material-symbols-outlined text-sm">send</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white dark:bg-slate-900 py-16 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10 text-slate-900 dark:text-white">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'What are your delivery lead times?', a: 'Standard units typically deliver within 3-5 days. Custom builds take 2-4 weeks.' },
              { q: 'Do you ship internationally?', a: 'Yes, we arrange shipping to major ports worldwide.' },
              { q: 'Can I view containers in person?', a: 'Visits to our yard are available by appointment.' },
            ].map((item, idx) => (
              <details key={idx} className="group p-4 bg-background-light dark:bg-slate-800 rounded-lg cursor-pointer">
                <summary className="flex justify-between items-center font-bold list-none text-lg">
                  <span>{item.q}</span>
                  <span className="material-symbols-outlined transition group-open:rotate-180">expand_more</span>
                </summary>
                <p className="mt-3 text-slate-600 dark:text-slate-300">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
