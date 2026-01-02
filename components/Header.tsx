
import React, { useState } from 'react';
import { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', page: Page.Home },
    { label: 'About Us', page: Page.About },
    { label: 'Services', page: Page.Services },
    { label: 'Projects', page: Page.Projects },
    { label: 'Responsibility', page: Page.Responsibility },
    { label: 'Contact', page: Page.Contact },
  ];

  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => handleNavClick(Page.Home)}
        >
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white">
            <span className="material-symbols-outlined">inventory_2</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Sabi Containers</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => handleNavClick(link.page)}
              className={`text-sm font-medium transition-colors ${
                currentPage === link.page 
                  ? 'text-primary' 
                  : 'text-slate-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => handleNavClick(Page.Contact)}
            className="hidden sm:flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-white hover:bg-blue-700 transition-colors"
          >
            Get a Quote
          </button>
          <button 
            className="md:hidden p-2 text-slate-700 dark:text-slate-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-background-dark border-b border-slate-200 dark:border-slate-800 p-4 space-y-4">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => handleNavClick(link.page)}
              className={`block w-full text-left text-base font-medium transition-colors ${
                currentPage === link.page ? 'text-primary' : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={() => handleNavClick(Page.Contact)}
            className="w-full py-3 rounded-lg bg-primary text-white font-bold"
          >
            Get a Quote
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
