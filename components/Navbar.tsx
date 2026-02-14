import React, { useState } from 'react';
import { Menu, X, Home, AlertCircle, Shield, FileText, Info, Download } from 'lucide-react';
import { PageView, NavItem } from '../types';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
  { id: 'disclaimer', label: 'Disclaimer', icon: <AlertCircle className="w-5 h-5" /> },
  { id: 'privacy', label: 'Privacy Policy', icon: <Shield className="w-5 h-5" /> },
  { id: 'terms', label: 'Terms of Service', icon: <FileText className="w-5 h-5" /> },
  { id: 'about', label: 'About Us', icon: <Info className="w-5 h-5" /> },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageView) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <div 
              className="flex-shrink-0 flex items-center cursor-pointer gap-2"
              onClick={() => handleNavClick('home')}
            >
              <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Download className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                Tik<span className="text-cyan-400">Save</span>Pro
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPage === item.id
                        ? 'bg-slate-800 text-cyan-400'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="-mr-2 flex md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="bg-slate-800 inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-white"
              >
                <span className="sr-only">Open main menu</span>
                <Menu className="block h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-out Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="relative z-50 md:hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
          {/* Background backdrop */}
          <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity" 
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>

          <div className="fixed inset-0 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="pointer-events-none fixed inset-y-0 left-0 flex max-w-full pr-10">
                
                {/* Panel */}
                <div className="pointer-events-auto w-screen max-w-xs transform transition ease-in-out duration-300 sm:duration-500">
                  <div className="flex h-full flex-col overflow-y-scroll bg-slate-900 shadow-xl border-r border-slate-800">
                    <div className="px-4 py-6 sm:px-6">
                      <div className="flex items-center justify-between">
                        <h2 className="text-lg font-medium text-white flex items-center gap-2">
                           <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-cyan-500 rounded-lg flex items-center justify-center">
                            <Download className="w-5 h-5 text-white" />
                          </div>
                          Menu
                        </h2>
                        <button
                          type="button"
                          className="rounded-md bg-slate-900 text-slate-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-white"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <span className="sr-only">Close panel</span>
                          <X className="h-6 w-6" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    
                    {/* Menu Items */}
                    <div className="relative mt-6 flex-1 px-4 sm:px-6">
                      <div className="flex flex-col space-y-2">
                        {navItems.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => handleNavClick(item.id)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-all ${
                              currentPage === item.id
                                ? 'bg-gradient-to-r from-pink-500/10 to-cyan-500/10 text-cyan-400 border-l-4 border-cyan-400'
                                : 'text-slate-300 hover:bg-slate-800 hover:text-white border-l-4 border-transparent'
                            }`}
                          >
                            {item.icon}
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};