import React from 'react';
import { HeadshotHero } from '@/components/content/HeadshotHero';
import { ActingTiles } from '@/components/content/ActingTiles';
import { ReelEmbed } from '@/components/content/ReelEmbed';
import { Section } from '@/components/ui';

export default function HomePage() {
  return (
    <>
      {/* Above the fold: Hero with headshot and logline */}
      <Section padding="xl" className="bg-gradient-to-b from-gray-50 to-white">
        <HeadshotHero />
      </Section>

      {/* Acting Category Tiles */}
      <Section padding="lg">
        <ActingTiles />
      </Section>

      {/* Optional Reel Section */}
      <Section padding="lg" className="bg-gray-50">
        <ReelEmbed />
      </Section>
    </>
  );
}