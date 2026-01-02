
import React, { useState } from 'react';
import { Page, Project } from '../types';

const projects: Project[] = [
  { id: '1', title: 'Modular Site Office - Durban', category: 'Offices', type: 'Commercial • 40ft Conversion', description: 'Fully insulated dual-unit office space with integrated HVAC and boardroom facilities.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-rdxE46NDlcthoaSxdb3CwsER57HKX8356LadpEu2CJarAAXG5shOc3YIl3JWGC83B588f5_j5So0nM49aGOz-C7xIUAgCDVXqE2swTnJk50dQ0ao3zlJLTW4lgJSg8YQr7M6yKlm-UpZRyJ-uM0oXgsckn3nC19bOwMsognTWAv-HkyjypN7IsIitxNx0yGSaSHTAI5CvLlNxYXb8E9ffKDy7XDSbUZfTl6idBU1M7HnwD73dpxh0Ok_JNv7favd7cpf_LJsloo' },
  { id: '2', title: 'Container Coffee Shop', category: 'Retail & Pop-up', type: 'Retail • 20ft Side-Opening', description: 'A vibrant pop-up cafe solution featuring hydraulic side opening walls.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDE0qlv0PkUKfF5nyxIiTrWtIQNEtbVR_EXEWssxTQ6ypcFThRoJ291aXj3LE1VDlIufVXh5DOUabHh88yz4ARSksagKmHmqXhU2uGnxexyv0TyH8VbD8wzmfvRjv0WmeoMMznDZyKiPRpinVzAVRzxjr6kTUbhUfOSGEeg8MCEO8ClLdVB0S0ga_yz_40b9QyPOX0ySoPvAn78c3pGsvQxF1CgT2aV6NHLlCJ359wAx-UcmZruB01ANanOkFFJ2zd20B_qJkf1-Nk' },
  { id: '3', title: 'Luxury Container Home', category: 'Housing', type: 'Residential • Multi-unit', description: 'High-end residential finish utilizing 3x40ft containers with extensive glazing.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIaKpCHivPXhvo2hWMLXpqo9tFz72ercoakGs18Lkp8OkNu3HXSMJxAG3Whnwy_MqmTgK1typR9PsgJtQYi87FVlZpLE6Dcf4URdr6rBaiNfJS_7JmwDMQtpXugYqZE1S6y-5eTqKSW9jnEUGHy2aVLCqililZnQ5jAfecYch_zU7LOx7MIwG6VhkWL-L5AmBhqkPbV__A6vgcUtmmY3-VYBGFFsp7VqqUZa-E64cJuTu_wzDzNEpmncBixWjBN74rfkjzYN6ftMM' },
  { id: '4', title: 'Mobile Clinic Unit', category: 'Medical', type: 'Medical • Custom Spec', description: 'Sterile medical facility for rural outreach, including examination room.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2VLB53mo1AgVj23FyIYa3Nvp_cyOV7HQaxxyIjCTTNgtzqqZoHNVM8XDnL500abffQ1m9zrJpUnelkzjYwcm4WGzfkJWFFZnRlD9UIew_Y43ExGRWZnRjSj7EqDhsLtZs2cPyQC1lQuImSo54sFwqu8X4z9q8I70A8iG-3iv_JakUsnaVaipHuhwKGse0N2OLQEfKM8-eZ-1_3EMXhbTHxOec1_POE747dine1gtCdklQZiJoYp28-RbGcv1N2SoZu3gZm9GGb-8' },
  { id: '5', title: 'Pop-up Retail Store', category: 'Retail & Pop-up', type: 'Retail • Quick Deploy', description: 'Brand activation unit for summer festivals, designed for rapid deployment.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQUn4FkfukTF5d866f1f1zcdmyU2n0Pw_HUTHsHJrAUUyp2v2alZnopEnZdeJuIz-0yMXw0SCBvHuj24VAUWxR4VNDW8ChUNAePHj0u3cXbVZoYkYxbVEmDXAgMpM19KfrH6xgC0l2bH-r-ekk3rjcklTH9R0q6Z7IaGgANHcAmicEZrfH-_Mqya4izy6cOh9Fykq_zDhf5Jw-3C3YGu-y3gDL3H4pZHhG1iI4PEi9WCoFCf_wbakOM5HHyDsYxVwFfQI_K1u0t0E' },
  { id: '6', title: 'Industrial Storage Facility', category: 'Industrial', type: 'Industrial • Heavy Duty', description: 'Reinforced floor modification for heavy machinery storage.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXqnZi-0yEVaY-DkQokPmffKcMuEVFP51m4hJBhKtmS5PpIyDJMTVR2RSvjIOjDvHAOjsqpBVOzAEq-yx9ADnTeG6KCzx8zplMBS3E_ATUFer0sHdw_U4f4h_iIlafXu4FJnyYq9VAt2z4rJX-8WJniz7VGRLaVOQVq-AtsB4uou__yZskjsQfwaSpSmFfcbCFxwgJgnH6wFsN807bvbtPW99zWRxsvgKsGoIgztIeKkhFOEtAODv3MmtgOyiQ-8bRVcQf_8D6iik' },
];

const categories = ['All Projects', 'Offices', 'Retail & Pop-up', 'Housing', 'Industrial'];

const Projects: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All Projects');

  const filteredProjects = activeTab === 'All Projects' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="overflow-hidden rounded-xl bg-cover bg-center bg-no-repeat relative min-h-[400px] flex flex-col items-center justify-center p-8 text-center mb-12" style={{ backgroundImage: 'linear-gradient(rgba(16, 24, 34, 0.7) 0%, rgba(16, 24, 34, 0.85) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuD5PBgkO2UAxITOkflEzMyM9usLX28PThmoOSqCddWAZoh5xeVEZOyBA1rS59WTYSwZiQ-1wXK3DWwborFmMniM9UQKZ4h36p4Vck4AUOtlJchVYobBgp7LPDw2KRSvwkvxEwut69ld2EZIpWVA43XjO76m5GwEbSx7JlSAKM4ss-bwDv-LqQQZdBZDnmlUv-1n98am9Z92BqQOUm8VGh45X29lX3zOWTUFJSa2iEu1xiyLhJo__olUcrXAc3gJMmR-N-1AAFkEDGE")' }}>
        <div className="flex flex-col gap-4 max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight">Our Projects</h1>
          <p className="text-slate-200 text-base md:text-lg">
            Engineering Space from Steel. Explore our portfolio of bespoke container conversions, modular offices, and sustainable housing solutions.
          </p>
        </div>
        <div className="mt-8 flex gap-4">
          <button className="flex items-center justify-center rounded-lg h-12 px-6 bg-primary text-white text-base font-bold hover:bg-blue-600 transition-colors">View Portfolio</button>
          <button className="flex items-center justify-center rounded-lg h-12 px-6 bg-white/10 backdrop-blur text-white border border-white/20 text-base font-bold hover:bg-white/20 transition-colors">Download Brochure</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-8 overflow-x-auto scrollbar-hide">
        <div className="flex border-b border-slate-200 dark:border-slate-700 min-w-max">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 pb-3 pt-4 text-sm font-bold transition-all border-b-[3px] ${
                activeTab === cat 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {filteredProjects.map((project) => (
          <div key={project.id} className="group flex flex-col gap-4 bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow">
            <div className="relative overflow-hidden rounded-lg aspect-video">
              <div 
                className="w-full h-full bg-center bg-no-repeat bg-cover transform group-hover:scale-105 transition-transform duration-500" 
                style={{ backgroundImage: `url("${project.image}")` }}
              ></div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="bg-white text-slate-900 px-4 py-2 rounded-full font-bold text-sm">View Case Study</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-start">
                <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">{project.title}</h3>
                <span className="material-symbols-outlined text-primary">arrow_outward</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{project.type}</p>
              <p className="text-slate-600 dark:text-slate-300 text-sm mt-2 line-clamp-2">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
