import React from 'react';
import { Section } from '@/components/ui';
import { BioContent } from '@/components/content/BioContent';

export default function BioPage() {
  return (
    <div className="min-h-screen">
      <Section padding="xl">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="section-title mb-4">About Nicole</h1>
              <p className="text-lg text-gray-600">
                Actor, dancer, and collaborative artist
              </p>
            </div>
            
            <BioContent />
          </div>
        </div>
      </Section>
    </div>
  );
}