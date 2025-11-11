import React from 'react';
import { Metadata } from 'next';
import { Section, Card } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Press & Testimonials — Nicole',
  description: 'What directors, colleagues, and critics are saying about Nicole\'s work.',
};

// Type definitions for testimonials and press
interface Testimonial {
  quote: string;
  source: string;
  role_or_title: string;
  year: number;
  link?: string;
}

interface PressItem {
  headline: string;
  publication: string;
  date: string;
  excerpt: string;
  link?: string;
}

interface PressData {
  testimonials: Testimonial[];
  press: PressItem[];
}

function getPressData(): PressData {
  // For now, return the press data directly
  return {
    testimonials: [
      {
        quote: "Nicole brings an extraordinary combination of technical skill and emotional authenticity to every performance. Her Wendla was both vulnerable and powerful.",
        source: "Jane Director",
        role_or_title: "Director, Spring Awakening",
        year: 2024,
      },
      {
        quote: "A charismatic performer with impeccable timing and natural stage presence. Nicole's Roxie Hart was magnetic and completely committed.",
        source: "Theatre Review Weekly",
        role_or_title: "Review - Chicago Production",
        year: 2023,
        link: "https://theatrereviewweekly.com/chicago-review",
      },
      {
        quote: "Nicole is that rare performer who can seamlessly transition between genres while maintaining her unique artistic voice. Professional, prepared, and inspiring to work with.",
        source: "Michael Choreographer",
        role_or_title: "Choreographer/Director",
        year: 2023,
      },
    ],
    press: [
      {
        headline: "Rising Star Nicole Shines in Regional Theatre",
        publication: "Theatre Arts Magazine",
        date: "2024-03-15",
        excerpt: "Nicole's commanding stage presence and vocal versatility mark her as an artist to watch in the regional theatre scene.",
        link: "https://theatrearts.com/rising-stars-2024",
      },
      {
        headline: "Local Actor Makes Mark in Independent Film",
        publication: "NYC Arts Weekly",
        date: "2024-01-20",
        excerpt: "Nicole's transition from stage to screen demonstrates remarkable adaptability and natural screen presence.",
      },
    ],
  };
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="p-6 h-full">
      <blockquote className="space-y-4">
        <p className="text-lg italic text-gray-700 leading-relaxed">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
        <footer className="space-y-1">
          <cite className="font-semibold text-dark-umber not-italic">
            {testimonial.source}
          </cite>
          <div className="text-sm text-gray-600">
            {testimonial.role_or_title}
          </div>
          <div className="text-sm text-gray-500">
            {testimonial.year}
          </div>
          {testimonial.link && (
            <div className="pt-2">
              <a
                href={testimonial.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-persimmon hover:underline text-sm"
              >
                Read full review →
              </a>
            </div>
          )}
        </footer>
      </blockquote>
    </Card>
  );
}

function PressCard({ pressItem }: { pressItem: PressItem }) {
  const formatDate = (dateString: string): string => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  return (
    <Card className="p-6 h-full">
      <article className="space-y-4">
        <header>
          <h3 className="text-lg font-semibold text-dark-umber leading-tight">
            {pressItem.link ? (
              <a
                href={pressItem.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-persimmon transition-colors"
              >
                {pressItem.headline}
              </a>
            ) : (
              pressItem.headline
            )}
          </h3>
          <div className="flex flex-wrap gap-2 text-sm text-gray-600 mt-2">
            <span className="font-medium">{pressItem.publication}</span>
            <span>•</span>
            <time dateTime={pressItem.date}>
              {formatDate(pressItem.date)}
            </time>
          </div>
        </header>
        <p className="text-gray-700 leading-relaxed">
          {pressItem.excerpt}
        </p>
        {pressItem.link && (
          <footer>
            <a
              href={pressItem.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-persimmon hover:underline text-sm font-medium"
            >
              Read full article →
            </a>
          </footer>
        )}
      </article>
    </Card>
  );
}

export default function PressPage() {
  const pressData = getPressData();

  return (
    <>
      <Section padding="md">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-dark-umber mb-4">
              Press & Testimonials
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              What directors, colleagues, and critics are saying about Nicole&rsquo;s work.
            </p>
          </div>

          {/* Testimonials */}
          {pressData.testimonials && pressData.testimonials.length > 0 && (
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-dark-umber mb-8 text-center">
                Testimonials
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pressData.testimonials.map((testimonial, index) => (
                  <TestimonialCard key={index} testimonial={testimonial} />
                ))}
              </div>
            </div>
          )}

          {/* Press Coverage */}
          {pressData.press && pressData.press.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-dark-umber mb-8 text-center">
                Press Coverage
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pressData.press.map((pressItem, index) => (
                  <PressCard key={index} pressItem={pressItem} />
                ))}
              </div>
            </div>
          )}

          {/* Empty State */}
          {(!pressData.testimonials || pressData.testimonials.length === 0) &&
           (!pressData.press || pressData.press.length === 0) && (
            <div className="text-center py-16">
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-gray-900">
                  Press & Testimonials Coming Soon
                </h2>
                <p className="text-gray-600 max-w-lg mx-auto">
                  We&rsquo;re working on gathering testimonials and press coverage to showcase here.
                  Check back soon for updates on Nicole&rsquo;s latest projects and reviews.
                </p>
              </div>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}