
import React from 'react';
import { Page } from '../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-background-dark">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex size-6 items-center justify-center rounded bg-primary text-white">
                <span className="material-symbols-outlined text-[16px]">inventory_2</span>
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Sabi Containers</span>
            </div>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              Innovating spaces with sustainable container solutions. Building the future, one box at a time.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider">Company</h3>
            <ul className="mt-4 space-y-2" role="list">
              <li><button onClick={() => onNavigate(Page.About)} className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary">About Us</button></li>
              <li><button className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Careers</button></li>
              <li><button className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Blog</button></li>
              <li><button onClick={() => onNavigate(Page.Responsibility)} className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Responsibility</button></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider">Services</h3>
            <ul className="mt-4 space-y-2" role="list">
              <li><button onClick={() => onNavigate(Page.Services)} className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Container Sales</button></li>
              <li><button onClick={() => onNavigate(Page.Services)} className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Conversions</button></li>
              <li><button onClick={() => onNavigate(Page.Services)} className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Modular Offices</button></li>
              <li><button onClick={() => onNavigate(Page.Services)} className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Transport</button></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider">Legal</h3>
            <ul className="mt-4 space-y-2" role="list">
              <li><button className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Privacy Policy</button></li>
              <li><button className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary">Terms of Service</button></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800">
          <p className="text-center text-xs text-slate-500">© 2024 Sabi Containers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
