
import React from 'react';
import { Page, TeamMember } from '../types';

interface AboutProps {
  onNavigate: (page: Page) => void;
}

const team: TeamMember[] = [
  { name: 'David Chen', role: 'CEO & Founder', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQCpgUxGQPFzY8WoLNTOG3fzuyqHXQcCwoUsxTbAmDhKH3xVIiOsA2xFg6rT77tEEjUKx7LVyUcbmWcAIwzvO6dqc_Rren3rpcPHCRATDirGmxkwvGWh3xuq1KmWO-ntPj3ywV0DXIQrqki-416GbAs2ZmjDWwg9_WttYjg7s9xM6Kjc_3NCBuM0eLONaQEvDZpH3fAtosnzECE5KpPGCsp3oUKWAz5Ne4xXSYuGie5-JgMA2gbxfBs2KoEfWQZf6X5jtGA-5M_Xo' },
  { name: 'Sarah Jenkins', role: 'Lead Architect', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6GU_2EFwgFmeFaQE4y0vmIBDBVZnRxG3f6Q_zQyB8l2uRJFdQXcfDKYpk8Yei6hT9FhavyYgIjwvQ1iL_3k8cblJeegimnDFxBUbY8APOTy67xn1xrm_dQ0-PZycILaSjA430BCxdOMXd8WCtRYX3FdUcn5tfyqDJPJEtowOZ-lEK6VYkbD6tBszJz1UPwZBLtx9qU5iOvfFwwDEUUfetX7yc9z0Q8KxFqPWcZlYUifKOaGlECG657A56z18K7BHbIc9Q3A5mVoo' },
  { name: 'Marcus Johnson', role: 'Operations Director', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEFaYcdkm4_44VpP9f3Dn4JltumO88x5aUIGvqqTiXrn08bkpkBm2mifDV0qh3jaz_1O0JNkZQrwGvQxRr36BYsum5GLNRE5HzCUHU5sqs8ncJIWIkt4bOOmG3KHEKuNZgRoD195kyZlNZeVGLXh3ukPt7PhoxWsro7QWaErHFGYVNChIVUDwgIuu1jKwbJo9T87cjDYziHt9KlcmrxrYnu-g76GHaQHnvYYQOe-FHPPgE112Kk7UpE8EdzZwUG54nLkaf0dlQ6KU' },
  { name: 'Elena Rodriguez', role: 'Head of Sales', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBp9Zdn0ss6xq_kqVbZYvkp_qG-ZmCfx_dRoJghPd8ZMfwNDCFY53v_gmN5FB53H1MzI-Fa_BF3jsNInT1GI4wHWj9F5hq1doUV55S_-DegYlZ138Jeu-9olpjX35fZQ0OLf55vNYM3JBZBbuH2o0dJMoZWCAAy2ruH9yFyP1CxfzW4ZAfCfDoFKyBedjyww6RxBmnb5MvHGaze3Cm7nIZL4FK7lmfa9Sedjxn3j723E1mjGdShSUuJ6MD-xYf9Yy0IP-DN4ZpRLsQ' },
];

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative flex min-h-[400px] flex-col bg-cover bg-center items-center justify-center p-8 md:p-16" style={{ backgroundImage: 'linear-gradient(rgba(18, 105, 226, 0.7) 0%, rgba(16, 24, 34, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDeEKjiX_M8vTNHzEkCghbiAujuosaeYTeHYTcX-Xmp0bB2uggy-vT-d6Pg7AYBIrdlDrHCfG1alScJzlMWmDpJLyEo_BWuA9rzXl1NWP0V3bkpvFtG3DcfvWFrbsteSL1uWZ9gz0YS7YF7Hf-LsrVTPS0ZEqcYo5ftirUCJ2CaNxihcGrIev2GZyN9zjYgdAh2FYzvn-uH2-k3YXKrLN3NgY_4l77nruiC8pFh7AnRbHxsZEo7MV4RdinF5n39O01q_85ZsHBKWeI")' }}>
        <div className="flex flex-col gap-4 text-center max-w-[800px] z-10">
          <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-5xl lg:text-6xl drop-shadow-sm">
            Building the Future, <br/>One Container at a Time
          </h1>
          <p className="text-gray-100 text-base font-normal leading-relaxed md:text-lg max-w-[600px] mx-auto">
            Innovative, sustainable, and durable container solutions empowering businesses to expand efficiently across the globe.
          </p>
        </div>
      </section>

      {/* Mission & Story Section */}
      <section className="py-16 px-4 md:px-10 lg:px-40 bg-white dark:bg-[#1a2634]">
        <div className="mx-auto max-w-[1200px] flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <span className="h-px w-8 bg-primary"></span>
              <span className="text-primary text-sm font-bold uppercase tracking-wider">Our Story</span>
            </div>
            <h2 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-bold leading-tight">
              From Single Units to Complex Architecture
            </h2>
            <p className="text-slate-600 dark:text-gray-300 text-base leading-relaxed">
              From humble beginnings selling single-use shipping containers to becoming a leader in modular architectural solutions, Sabi Containers was founded on the belief that industrial durability can meet modern design.
            </p>
            <p className="text-slate-600 dark:text-gray-300 text-base leading-relaxed">
              Over the last decade, we have engineered spaces for construction sites, pop-up retail, and permanent housing. Our mission is simple: to transform steel boxes into functional, inspiring spaces that drive progress for our clients.
            </p>
            <div className="pt-4">
              <button className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Meet the Leadership
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="grid grid-cols-2 gap-4">
              <img alt="Welding container structure" className="w-full h-64 object-cover rounded-lg shadow-md" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_iyLALtonVh397sieapoG3WSaI2A_4EGKDrpW9-zZNzreU7e6Xfc_ZUIzUdFV-kuxww1ZoKbCcEZLfQtEIagfKno3YFbuhP8sFhshwI0AJUz_hzjdHYP_9MiLIMN2locaDH6PnuLHP5WI1UkiD7C5ILa_qXH33dzjAQg0j7amXXs-aWsX_JGzYMDPEQ-Mm-_4q8oHK6An7UMSrwqS6QWynCbbGT2zUqYL3SVxoGTyihq-z85Q_G-NfmKoQYvhs42zIBUXlJH-MOQ"/>
              <div className="flex flex-col gap-4 mt-8">
                <img alt="Engineering plans" className="w-full h-40 object-cover rounded-lg shadow-md" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPRC3P2s73DNOTfapMeGTHxCLbxKnsG47-74kjtJM6AdTV1cfwBrBwvphZyfVSDvkai5xE9xzLoPggVXe8zCsfA9GL_Owa3-UnH_6THG344jo1DygQKTT33yuiUVw3MS-vqZAddQSNz66ZNgb7qNfwu9vYl526Rg9BV4Qf6LqYwMj-lkfSN38pNv0tsulEP2tuTLTnAoIcvAjv4FoY2UMd52WEa5EJleWqFvUL9EWVowGEAWNGHy79J9Icpfv-87o2gmmOabJQ64o"/>
                <div className="bg-primary/10 rounded-lg p-4 flex items-center justify-center h-full">
                  <span className="text-primary font-bold text-xl">Since 2013</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-background-light dark:bg-background-dark border-y border-[#e7ecf3] dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-4 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col gap-1 p-4">
              <p className="text-primary text-4xl font-black leading-tight tracking-tight">500+</p>
              <p className="text-slate-600 dark:text-gray-400 text-sm font-medium uppercase tracking-wide">Projects Completed</p>
            </div>
            <div className="flex flex-col gap-1 p-4">
              <p className="text-primary text-4xl font-black leading-tight tracking-tight">10+</p>
              <p className="text-slate-600 dark:text-gray-400 text-sm font-medium uppercase tracking-wide">Years Experience</p>
            </div>
            <div className="flex flex-col gap-1 p-4">
              <p className="text-primary text-4xl font-black leading-tight tracking-tight">350+</p>
              <p className="text-slate-600 dark:text-gray-400 text-sm font-medium uppercase tracking-wide">Happy Clients</p>
            </div>
            <div className="flex flex-col gap-1 p-4">
              <p className="text-primary text-4xl font-black leading-tight tracking-tight">12</p>
              <p className="text-slate-600 dark:text-gray-400 text-sm font-medium uppercase tracking-wide">Countries Served</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 md:px-10 lg:px-40 bg-background-light dark:bg-background-dark">
        <div className="mx-auto max-w-[1200px] flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-slate-900 dark:text-white text-3xl font-bold">Meet The Team</h2>
            <p className="text-slate-600 dark:text-gray-400">The engineers and visionaries behind the steel.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col items-center gap-3 text-center">
                <div className="size-32 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-lg">
                  <img alt={member.name} className="w-full h-full object-cover" src={member.image}/>
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-lg">{member.name}</p>
                  <p className="text-primary text-sm font-medium">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
