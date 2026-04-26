import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function TopNavBar() {
  const location = useLocation();
  const path = location.pathname;

  return (
    <header className="fixed top-0 w-full z-50 bg-[#F9F7F0]/95 backdrop-blur-md border-b border-[#EAE6D8] shadow-sm">
      <div className="flex justify-between items-center px-12 py-4 w-full">
        <div className="flex items-center gap-12">
          <Link to="/" className="text-2xl font-bold text-[#002684] font-serif italic hover:opacity-80 transition-opacity">
            Blue Apron
          </Link>
          <nav className="hidden md:flex gap-8 items-center">
            {/* "Menu" is active for landing page context */}
            <Link 
              to="/" 
              className={`pb-1 font-serif text-base tracking-tight transition-all duration-200 border-b-2 ${path === '/' ? 'text-[#002684] font-bold border-[#002684]' : 'text-slate-600 font-medium border-transparent hover:text-blue-800'}`}
            >
              Menu
            </Link>
            <a className="text-slate-600 font-medium border-b-2 border-transparent pb-1 font-serif text-base tracking-tight hover:text-blue-800 transition-all duration-200" href="#">Blue Apron+</a>
            <a className="text-slate-600 font-medium border-b-2 border-transparent pb-1 font-serif text-base tracking-tight hover:text-blue-800 transition-all duration-200" href="#">Autoship</a>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <Link 
            to="/login" 
            className={`pb-1 font-serif text-base tracking-tight transition-all duration-200 border-b-2 ${path === '/login' ? 'text-[#002684] font-bold border-[#002684]' : 'text-slate-600 font-medium border-transparent hover:text-blue-800'} active:scale-95 transform`}
          >
            Login
          </Link>
          <Link 
            to="/signup" 
            className={`px-6 py-2 rounded-full font-label-bold text-label-bold active:scale-95 transform transition-all ${path === '/signup' ? 'bg-[#001452] text-white ring-2 ring-offset-2 ring-[#001452] bg-opacity-100' : 'bg-primary-container text-white hover:bg-opacity-90'}`}
          >
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
}
