import React from 'react';
import { Link } from 'react-router-dom';

export default function SignUp() {
  return (
    <div className="min-h-screen flex items-stretch">
      {/* Left side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-surface-variant order-2">
        <img 
          src="/signup_bg.png" 
          alt="Chef plating a gourmet dish" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <h3 className="font-headline-md text-3xl mb-2">Chef-Curated Quality</h3>
          <p className="font-body-md opacity-90">Join today and bring the premium culinary experience into your own kitchen.</p>
        </div>
      </div>
      
      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-[#F9F7F0] px-8 py-24 sm:px-12 lg:px-24 order-1">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h2 className="font-display-lg text-4xl text-primary mb-3">Create an Account</h2>
            <p className="font-body-md text-on-surface-variant">Start your culinary journey with us today.</p>
          </div>
          
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block font-label-bold text-sm text-on-surface mb-2">Full Name</label>
              <input 
                type="text" 
                id="name" 
                className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-white focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-shadow" 
                placeholder="e.g. Jane Doe"
              />
            </div>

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
              <label htmlFor="password" className="block font-label-bold text-sm text-on-surface mb-2">Password</label>
              <input 
                type="password" 
                id="password" 
                className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-white focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-shadow mb-2" 
                placeholder="Create a strong password"
              />
              <div className="flex gap-1 mt-2">
                <div className="h-1 w-full bg-green-500 rounded-full"></div>
                <div className="h-1 w-full bg-green-500 rounded-full"></div>
                <div className="h-1 w-full bg-surface-variant rounded-full"></div>
              </div>
              <p className="text-xs text-on-surface-variant mt-2 font-body-md">Password must be at least 8 characters</p>
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-primary-container text-white py-3.5 rounded-full font-label-bold text-base hover:bg-opacity-90 active:scale-[0.98] transition-all mt-4"
            >
              Sign Up
            </button>
          </form>
          
          <p className="mt-8 text-center font-body-md text-sm text-on-surface-variant">
            Already have an account? <Link to="/login" className="font-label-bold text-primary-container hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
