import React from 'react';

export default function AppQRBanner() {
  return (
    <section className="bg-on-tertiary-container py-12">
      <div className="max-w-7xl mx-auto px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-white">
          <h3 className="font-headline-sm text-headline-sm mb-2">Cooking is better in the app</h3>
          <p className="opacity-90 font-body-md">Get real-time kitchen timers, how-to videos, and manage your deliveries anywhere.</p>
        </div>
        <div className="flex items-center gap-8 bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/20">
          <div className="bg-white p-2 rounded-lg">
            <img alt="QR Code" className="w-20 h-20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGcXovIxvpnGLh-3ahPR4MdBqJj20BHI_w1zjdg0fMCl4kWssPFH3IhVTkkGREn0nOBsDZs12ZuLcJldlkFQnw2dLV-upjr2HfyX_q5-DKGoe7ZSK6QYTDizCkzXpZVTXhtll_jpAGQJWGd5VP_6DWI9U1FC-ZTK8a7gduYLFi062I22z54th3mnN_rQA2t27Utl2eDkS1fxttNnAhkJ1vDHfe-xsLjqQf6zgzrh7Pc2hkMXSQoAktSjn_H2PXo6bzCEcPn5mg7hN_" />
          </div>
          <div className="text-white">
            <p className="font-label-bold text-xs uppercase tracking-wider mb-2">Scan to download</p>
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-3xl">phone_iphone</span>
              <span className="material-symbols-outlined text-3xl">phone_android</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
