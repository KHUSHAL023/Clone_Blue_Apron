import React from 'react';

export default function SocialProof() {
  return (
    <section className="py-24 bg-[#F9F7F0]">
      <div className="max-w-7xl mx-auto px-12">
        <h2 className="font-headline-md text-headline-md text-primary text-center mb-16">Loved by 1 Million+ Home Cooks</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="flex justify-center mb-4 text-secondary-container">
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
            </div>
            <p className="font-body-md italic text-on-surface mb-6">"The ingredients are consistently fresh and the recipes are easy enough for my busy weeknights."</p>
            <p className="font-label-bold text-primary uppercase">— Sarah J., New York</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-4 text-secondary-container">
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
            </div>
            <p className="font-body-md italic text-on-surface mb-6">"Blue Apron has completely changed our dinner routine. We're actually cooking together now!"</p>
            <p className="font-label-bold text-primary uppercase">— Mark T., Chicago</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-4 text-secondary-container">
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
            </div>
            <p className="font-body-md italic text-on-surface mb-6">"I've learned so many new techniques. It’s like having a culinary school delivered to my kitchen."</p>
            <p className="font-label-bold text-primary uppercase">— Elena R., Austin</p>
          </div>
        </div>
      </div>
    </section>
  );
}
