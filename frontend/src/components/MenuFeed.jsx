import React from 'react';

export default function MenuFeed() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-headline-md text-headline-md text-primary mb-2">On the Menu This Week</h2>
            <p className="text-on-surface-variant font-body-md">Discover seasonal flavors curated for every palate.</p>
          </div>
          <a className="text-primary-container font-label-bold border-b border-primary-container pb-1 hover:opacity-70 transition-opacity" href="#">View full menu</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Meal Card 1 */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-[#EAE6D8] group relative">
            <div className="absolute top-4 left-4 z-10 bg-[#F9F7F0] text-[#002684] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Customer Favorite</div>
            <div className="h-72 overflow-hidden">
              <img className="w-full h-full object-cover" data-alt="miso-glazed salmon on a bed of seasoned sushi rice with pickled ginger and fresh avocado slices" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA21gg0ImingDzOqgI1lnUkTgeQ61EzjXrBM2zxjjDwRxNJZVHwBA4tOpEXfJhcJ9akbxGOiY0GmR-je4ERwEdM6GbGjoVl1fxTcQrEanElk4Vv3jbw9vKbBCw84wAwBDqTJtd3SW9gVkMK_A0BqMOdBul95ehY8wDPAPSzLi4c5bLNr2NvA_bZ5dscCYJNzdZqCU-cZRZCjVKkn5uOI4va00wi2hnFyTezkt1UerqD_14nIKVUb1Eq1RjKRePPNXvyGfnckIR_5FvK" alt=""/>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-headline-sm text-[20px] text-primary leading-tight">Salmon Sushi Rice Bowls</h4>
                <button className="bg-primary-container text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-on-tertiary-container transition-colors active:scale-90">
                  <span className="material-symbols-outlined text-sm">add</span>
                </button>
              </div>
              <p className="text-primary-container font-bold text-sm mb-4">$13.59/serv</p>
              <div className="flex gap-4 text-xs text-on-surface-variant font-label-bold border-t border-slate-100 pt-4">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 25 min</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">restaurant</span> WF</span>
              </div>
            </div>
          </div>
          {/* Meal Card 2 */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-[#EAE6D8] group relative">
            <div className="absolute top-4 left-4 z-10 bg-[#F9F7F0] text-[#002684] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Customer Favorite</div>
            <div className="h-72 overflow-hidden">
              <img className="w-full h-full object-cover" data-alt="savory beef and broccoli stir-fry with a rich dark sauce and sesame seeds over jasmine rice" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbY6hKT-l1e0x3VMI1X7pV0SvZSieebFF4uDfao4-eQCCqws5yH8ESXnPxf4W1614hF-e77MrpimHQPq6qzX-aoSEQ9OwC9f-2tRnb5ImzmYdg9em0jnnOkxvYh_FUeI6HCL5kcM0PGSNhQBTF7C4Agzwt3ZKA24s-i28Jb1-Z1rke0PoIJtTp0to_82ieV3uxY67nKWeZ_QA1TvJgYv7Zf1rUdU_pjIwGNUhLOyxeKRWTnB5SKK6yJEpS55deKTXsenxjK51Uv-XI" alt=""/>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-headline-sm text-[20px] text-primary leading-tight">Hoisin-Glazed Beef Stir-fry</h4>
                <button className="bg-primary-container text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-on-tertiary-container transition-colors active:scale-90">
                  <span className="material-symbols-outlined text-sm">add</span>
                </button>
              </div>
              <p className="text-primary-container font-bold text-sm mb-4">$11.99/serv</p>
              <div className="flex gap-4 text-xs text-on-surface-variant font-label-bold border-t border-slate-100 pt-4">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 30 min</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">restaurant</span> Protein+</span>
              </div>
            </div>
          </div>
          {/* Meal Card 3 */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-[#EAE6D8] group relative">
            <div className="absolute top-4 left-4 z-10 bg-[#F9F7F0] text-[#002684] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Customer Favorite</div>
            <div className="h-72 overflow-hidden">
              <img className="w-full h-full object-cover" data-alt="creamy roasted red pepper pasta with toasted walnuts and fresh parsley in a stone bowl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMrJThzqnH-H_0BJWLR5J8nzrgUkGCtE0ndczl067LZgM1yEmOUw-J3aQQggMTa_CoS2A8loO82_m0nLkM39xZA2CXZGJoL2a_zQ6p4-WRCJKKSpy3eQ5X6CB0DeQww1oOguZ85bThyufMmXbq25ef01sNUrZTfF2Ip-DcP5n9aEpfolSNwTdEIWlHJqLd3qOhZgNOKm5KS-gdXl5pnJcZhVLgXeZfiB_dcfM0oLX3xGfntMvF_y6_FCTU-xNIgHwVlaiPdtgREdcj" alt=""/>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-headline-sm text-[20px] text-primary leading-tight">Roasted Pepper Cavatappi</h4>
                <button className="bg-primary-container text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-on-tertiary-container transition-colors active:scale-90">
                  <span className="material-symbols-outlined text-sm">add</span>
                </button>
              </div>
              <p className="text-primary-container font-bold text-sm mb-4">$10.49/serv</p>
              <div className="flex gap-4 text-xs text-on-surface-variant font-label-bold border-t border-slate-100 pt-4">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 20 min</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">eco</span> Vegetarian</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
