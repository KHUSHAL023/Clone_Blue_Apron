import React from 'react';

export default function MembershipUpsell() {
  return (
    <section className="flex flex-col md:flex-row h-auto md:h-[600px] overflow-hidden">
      <div className="w-full md:w-1/2 bg-primary-container text-white p-16 flex flex-col justify-center">
        <h4 className="font-label-bold uppercase tracking-widest text-secondary-container mb-4">Blue Apron+</h4>
        <h2 className="font-display-lg text-display-lg mb-6">Elevate your membership</h2>
        <p className="font-body-lg text-body-lg mb-8 opacity-80">Unlock exclusive perks, including free shipping on every box, early access to seasonal menus, and members-only kitchenware discounts.</p>
        <button className="bg-white text-primary-container px-10 py-4 rounded-full font-label-bold hover:bg-opacity-90 self-start transition-all">Start your 30-day free trial</button>
      </div>
      <div className="w-full md:w-1/2 relative min-h-[400px]">
        <img className="w-full h-full object-cover" data-alt="professional chef in a clean modern kitchen plating a gourmet dish with precision and care" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnejHtkjW6p6L7FqNJos6KDg5lElhJhYdDrudmOcPtt_I72QA_YfZYg9t-vJx4b7Z5G_4-EehWlJnuYo3Eg_6l-d00WnOD6qPf4_DHsi3fA9l1W4MtI8xNoZJzu92qQB_XrH8keT6BOtlWKZjJBNpNXvUI2TE74bCL1bNvT8o_Tf8YNtNA8qljLDcmhj4o2ES5TTLWema3UvjPlL0Ju4RvLra1Mw65OOE1t3XZvnLY7Yo01aKL8B48E-mbpJOhhw2P1ZmRFNHHg2xr" alt=""/>
      </div>
    </section>
  );
}
