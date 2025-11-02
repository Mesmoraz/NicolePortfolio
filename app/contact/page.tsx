import React from 'react';
import { ContactForm } from '@/components/content/ContactForm';
import { Section } from '@/components/ui';

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Section padding="xl">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="section-title mb-4">Get In Touch</h1>
              <p className="text-lg text-gray-600">
                Ready for your next production
              </p>
            </div>
            
            <ContactForm />
          </div>
        </div>
      </Section>
    </div>
  );
}