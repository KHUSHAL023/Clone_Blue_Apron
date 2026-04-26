import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#002684] text-white font-sans text-sm tracking-wide mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 py-10 w-full max-w-7xl mx-auto border-t border-blue-900">
        <div className="flex flex-col md:flex-row items-center gap-12 mb-8 md:mb-0">
          <span className="text-xl font-bold text-white font-serif">Blue Apron</span>
          <div className="flex flex-wrap justify-center gap-6">
            <a className="text-blue-100/70 hover:text-white transition-colors" href="#">Contact Us</a>
            <a className="text-blue-100/70 hover:text-white transition-colors" href="#">Gift Cards</a>
            <a className="text-blue-100/70 hover:text-white transition-colors" href="#">Suppliers</a>
            <a className="text-blue-100/70 hover:text-white transition-colors" href="#">Careers</a>
            <a className="text-blue-100/70 hover:text-white transition-colors" href="#">Terms of Use</a>
          </div>
        </div>
        <div className="text-center md:text-right">
          <p className="opacity-80">© 2024 Blue Apron, LLC. All culinary rights reserved.</p>
          <div className="flex gap-4 mt-4 justify-center md:justify-end">
            <span className="material-symbols-outlined opacity-80 hover:opacity-100 cursor-pointer">public</span>
            <span className="material-symbols-outlined opacity-80 hover:opacity-100 cursor-pointer">chat</span>
            <span className="material-symbols-outlined opacity-80 hover:opacity-100 cursor-pointer">share</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
