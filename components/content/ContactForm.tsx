'use client';

import React, { useState } from 'react';
import { Button, Card, CardHeader, CardTitle, CardContent } from '@/components/ui';

export function ContactForm() {
  const [copied, setCopied] = useState(false);
  
  // TODO: Nicole - Replace with your actual email
  const email = "nicole.actor@email.com";
  
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      {/* Primary Contact */}
      <Card variant="elevated" className="lg:col-span-2">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Professional Inquiries</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-6">
            {/* Email Contact */}
            <div className="space-y-4">
              <p className="text-lg text-gray-700">
                For representation, auditions, and booking inquiries:
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a 
                  href={`mailto:${email}`}
                  className="text-xl font-medium text-persimmon hover:text-brick transition-colors"
                >
                  {email}
                </a>
                
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={copyToClipboard}
                  className="flex items-center gap-2"
                >
                  {copied ? (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Email
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-persimmon/5 rounded-xl p-6 border border-persimmon/20">
              <h3 className="font-semibold text-dark-umber mb-2">
                For Agents & Casting Directors
              </h3>
              <p className="text-gray-700 mb-4">
                Headshots, résumé, reel, and additional materials available immediately. 
                Quick response guaranteed for time-sensitive opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button variant="primary" asChild>
                  <a href={`mailto:${email}?subject=Casting Inquiry`}>
                    Send Casting Inquiry
                  </a>
                </Button>
                <Button variant="secondary" asChild>
                  <a href="/resume" target="_blank">
                    Download Résumé
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Info */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Info</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Location:</span>
              <span className="font-medium">New York, NY</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Union Status:</span>
              <span className="font-medium">Non-Union</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Availability:</span>
              <span className="font-medium text-green-600">Available</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Travel:</span>
              <span className="font-medium">Passport Ready</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Response Time:</span>
              <span className="font-medium">24 hours</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Representation */}
      <Card>
        <CardHeader>
          <CardTitle>Representation</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-medium text-yellow-800 mb-2">
                Seeking Representation
              </h4>
              <p className="text-sm text-yellow-700">
                Open to working with agents and managers for theatre, film, and television opportunities.
              </p>
            </div>
            
            <p className="text-xs text-gray-500">
              Currently unrepresented. All inquiries welcome.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}