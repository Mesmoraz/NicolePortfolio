import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { getAssetPath } from '@/lib/utils';

export function HeadshotHero() {
  return (
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[500px]">
        {/* Headshot */}
        <div className="order-2 lg:order-1">
          <div className="relative aspect-[3/4] max-w-md mx-auto">
            <Image
              src={getAssetPath("headshots/nicole-blue.jpg")}
              alt="Nicole - Professional Headshot"
              fill
              className="object-cover rounded-2xl shadow-xl"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Content */}
        <div className="order-1 lg:order-2 text-center lg:text-left space-y-6">
          <div className="space-y-2">
            <h1 className="text-4xl lg:text-5xl font-bold text-dark-umber">
              Nicole
            </h1>
            <p className="tagline text-sand">
              Actor • Musical Theatre • Dance
            </p>
          </div>

          <div className="space-y-4">
            <p className="logline text-lg lg:text-xl max-w-lg">
              New York–based actor and dancer—charismatic, reliable, and ready to work.
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button variant="primary" size="lg" asChild>
              <Link href="/resume">View Résumé</Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact">Email Nicole</Link>
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-persimmon rounded-full"></span>
              <span>New York, NY</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-persimmon rounded-full"></span>
              <span>Available for Representation</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-persimmon rounded-full"></span>
              <span>Union Eligible</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}