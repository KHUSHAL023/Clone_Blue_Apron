import React from 'react';
import Hero from '../components/Hero';
import ProductTiers from '../components/ProductTiers';
import MenuFeed from '../components/MenuFeed';
import SocialProof from '../components/SocialProof';
import MembershipUpsell from '../components/MembershipUpsell';
import AppQRBanner from '../components/AppQRBanner';

export default function Landing() {
  return (
    <>
      <Hero />
      <ProductTiers />
      <MenuFeed />
      <SocialProof />
      <MembershipUpsell />
      <AppQRBanner />
    </>
  );
}
