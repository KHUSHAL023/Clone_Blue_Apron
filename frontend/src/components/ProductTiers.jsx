import React from 'react';

export default function ProductTiers() {
  return (
    <section className="py-24 bg-[#F9F7F0]">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Meal Kits */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0px_4px_20px_rgba(0,38,132,0.04)] border border-[#EAE6D8] group hover:shadow-[0px_8px_30px_rgba(0,38,132,0.08)] transition-shadow">
            <div className="h-64 overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="vibrant gourmet plate with perfectly seared steak and seasonal roasted vegetables on a white ceramic plate" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPzgJpb-USHGOYjD-Cvm5I55PHR-Sc7BFzWAAQQ8qybQDbJa7afQtbCC7GkmV4mie-f1yRTu_OcfMboovcmJm3cjsUWIX19nu-obqbXpfuGXG2fABD1AptC0FJmQatsp-7LpOV2hbBi9b4AZOb3lBmT8KpfTmVdLX823QfKCMe7m5741NMSVg11E-UDB93GI8P6DlLVPWkJE2UsecEM2cXo2flv7GUrpN5QudMfHJ_a3x4AlFY2dzFZrkaIPh-igoArZ__HjBbuQHj" alt=""/>
            </div>
            <div className="p-8">
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Meal Kits</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">Chef-prepared recipes with pre-portioned ingredients for the curious cook.</p>
              <button className="w-full border border-primary-container text-primary-container py-3 rounded-full font-label-bold hover:bg-primary-container hover:text-white transition-colors">Shop</button>
            </div>
          </div>
          {/* Dish by Blue Apron */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0px_4px_20px_rgba(0,38,132,0.04)] border border-[#EAE6D8] group hover:shadow-[0px_8px_30px_rgba(0,38,132,0.08)] transition-shadow">
            <div className="h-64 overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="overhead view of a vibrant mediterranean salad with feta, olives, and fresh cherry tomatoes in a minimalist bowl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYdk3USJgrdXroTwritMcZf4VDqciKTYrq-PYpw3hgs4eH_z5ueNFMUBq0EQvtKBHavqjXfegmHcTTJ64dAeS_y46XtQszuLPwu03M1NoR1sEh87KYFRaCKoHX76N6MwGf5xrkXSlwIDRp8x2l2-ZA2a3O4xKc5BptZspz3iNp_QsUrk9QFv1Y8DleYLJd1DIv4VFOd8tI5k2Vjmr1FKIq0bzEFbE93Rf46fxOLl1IQN4mLkdCnjV4ox-XgkN3PC2wQEiYIc3dX5YK" alt=""/>
            </div>
            <div className="p-8">
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Dish by Blue Apron</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">Ready-to-eat meals designed by our master chefs for your busiest nights.</p>
              <button className="w-full border border-primary-container text-primary-container py-3 rounded-full font-label-bold hover:bg-primary-container hover:text-white transition-colors">Shop</button>
            </div>
          </div>
          {/* Assemble & Bake */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0px_4px_20px_rgba(0,38,132,0.04)] border border-[#EAE6D8] group hover:shadow-[0px_8px_30px_rgba(0,38,132,0.08)] transition-shadow">
            <div className="h-64 overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="hearty oven-baked pasta with melted golden mozzarella and fresh basil leaves in a ceramic baking dish" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpOSzqvqNhE9Jv90wnbKjODrvo24GEE_3Tr7kboRuxn1Jrvdg6_y_kqgHvCd8avuQ1go246ShwF6qEJnOxzs46TH08RfTdIw42h8TJAdn1q8_tX3gF3v-1XHfDU9fttPQSSxowW-wW-JGQnQdGoHJ2u1I_G7lynAKSFO8_rbrPBXlncWD5Ek2oeq032H6QDdsb8Zv15H0sy1SdMyU8mg8rJWllvTLimuB15zep975DBEa5a264kKvcsVcI-HqvnWZSnph0afoWswKj" alt=""/>
            </div>
            <div className="p-8">
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Assemble & Bake</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">The ease of a tray-bake with the quality of a chef-curated dinner.</p>
              <button className="w-full border border-primary-container text-primary-container py-3 rounded-full font-label-bold hover:bg-primary-container hover:text-white transition-colors">Shop</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
