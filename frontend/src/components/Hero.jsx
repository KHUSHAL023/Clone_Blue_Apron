import React from 'react';

export default function Hero() {
  return (
    <section className="relative h-[870px] w-full flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover brightness-75" 
          data-alt="cinematic top-down view of artisan ingredients on a rustic wooden table with soft morning light and fresh herbs" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQksY96DugaUfaMEMXzdKpriWXlAHW6rmCB-P8CgGOxklDGRiNpfYSJwegNlY9LSpyALBBaUMOGsC-npVNtW3jkYBQlF3oCreAkcruNSMUscN5D72Ku8FhIBjrydtfpt-NMfpafxNDWg_asWmMqpw5k0TyZQhr7mckTAW_tP9JYRrM2lR2DVvBQPRsl90N7CidVy3SNRtQ2gHZtcuRyLyhTHSpekqUIAFvlvjmaaiV_4vrxq5CmXSsLeBpk_91EgQHvYUTunByHuc_"
          alt=""
        />
      </div>
      <div className="container-max mx-auto px-margin-desktop relative z-10">
        <div className="max-w-2xl text-white">
          <h1 className="font-display-lg text-display-lg mb-6 drop-shadow-lg">Meet the new Blue Apron</h1>
          <p className="font-body-lg text-body-lg mb-10 opacity-90 leading-relaxed max-w-lg">
            Experience culinary joy with chef-designed recipes and sustainably-sourced ingredients delivered straight to your door.
          </p>
          <button className="bg-on-tertiary-container text-white px-10 py-4 rounded-full font-label-bold text-label-bold uppercase tracking-widest hover:shadow-xl transition-shadow active:scale-95">
            Shop now
          </button>
        </div>
      </div>
    </section>
  );
}
