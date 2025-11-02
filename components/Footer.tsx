import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui';

export function Footer() {
  return (
    <footer className="bg-dark-umber text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8">
          {/* Main CTA */}
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold">
              Open to Representation & Bookings
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Ready to bring charisma and reliability to your next production.
            </p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="primary" 
              size="lg" 
              asChild
            >
              <Link href="/contact">Email Nicole</Link>
            </Button>
            <Button 
              variant="secondary" 
              size="lg"
              asChild
            >
              <Link href="/resume">View Résumé</Link>
            </Button>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link 
              href="/bio" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Bio
            </Link>
            <Link 
              href="/resume" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Resume
            </Link>
            <Link 
              href="/contact" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Contact
            </Link>
            <Link 
              href="/press" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Press
            </Link>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-gray-600">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} Nicole. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}