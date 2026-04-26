import React from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className="min-h-screen flex items-stretch">
      {/* Left side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-surface-variant">
        <img 
          src="/login_bg.png" 
          alt="Artisanal cooking ingredients" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Optional overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>
      
      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-[#F9F7F0] px-8 py-24 sm:px-12 lg:px-24">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h2 className="font-display-lg text-4xl text-primary mb-3">Welcome Back</h2>
            <p className="font-body-md text-on-surface-variant">Log in to manage your deliveries and discover new recipes.</p>
          </div>
          
          <form className="space-y-6">
            <div>
              <label htmlFor="email" className="block font-label-bold text-sm text-on-surface mb-2">Email address</label>
              <input 
                type="email" 
                id="email" 
                className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-white focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-shadow" 
                placeholder="Enter your email"
              />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="password" className="block font-label-bold text-sm text-on-surface">Password</label>
                <a href="#" className="font-label-bold text-xs text-primary-container hover:underline">Forgot password?</a>
              </div>
              <input 
                type="password" 
                id="password" 
                className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-white focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-shadow" 
                placeholder="Enter your password"
              />
            </div>
            
            <div className="flex items-center">
              <input type="checkbox" id="remember" className="rounded text-primary-container focus:ring-primary-container h-4 w-4 border-outline-variant" />
              <label htmlFor="remember" className="ml-2 font-body-md text-sm text-on-surface-variant">Remember me</label>
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-primary-container text-white py-3.5 rounded-full font-label-bold text-base hover:bg-opacity-90 active:scale-[0.98] transition-all"
            >
              Log In
            </button>
          </form>
          
          <p className="mt-8 text-center font-body-md text-sm text-on-surface-variant">
            Don't have an account? <Link to="/signup" className="font-label-bold text-primary-container hover:underline">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
