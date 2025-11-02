import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Grid } from '@/components/ui';

const actingCategories = [
  {
    title: 'Theatre',
    description: 'Classical and contemporary dramatic works',
    highlights: ['Spring Awakening', 'The Wild Party', 'Shakespeare'],
    href: '/resume?filter=theatre',
    icon: '🎭',
  },
  {
    title: 'Musical Theatre',
    description: 'Vocal performance and musical storytelling',
    highlights: ['Into the Woods', 'Chicago', 'Rent'],
    href: '/resume?filter=musical_theatre',
    icon: '🎵',
  },
  {
    title: 'Dance',
    description: 'Contemporary, jazz, and movement-based work',
    highlights: ['Contemporary', 'Jazz', 'Commercial'],
    href: '/resume?filter=dance',
    icon: '💃',
  },
];

export function ActingTiles() {
  return (
    <div className="container mx-auto px-4">
      <div className="text-center space-y-4 mb-12">
        <h2 className="section-title">Performance Expertise</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Versatile performer with extensive training across multiple disciplines
        </p>
      </div>

      <Grid cols={3} gap="lg" responsive>
        {actingCategories.map((category) => (
          <Link key={category.title} href={category.href} className="block group">
            <Card className="h-full transition-all duration-200 group-hover:shadow-xl group-hover:scale-105 group-focus:ring-2 group-focus:ring-persimmon">
              <CardHeader className="text-center">
                <div className="text-4xl mb-3">{category.icon}</div>
                <CardTitle className="group-hover:text-persimmon transition-colors">
                  {category.title}
                </CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-700">Recent Work:</p>
                  <ul className="space-y-1">
                    {category.highlights.map((highlight) => (
                      <li key={highlight} className="text-sm text-gray-600 flex items-center">
                        <span className="w-1.5 h-1.5 bg-sand rounded-full mr-2"></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </Grid>

      <div className="text-center mt-12">
        <Link 
          href="/resume" 
          className="inline-flex items-center text-persimmon hover:text-brick font-medium transition-colors"
        >
          See Complete Résumé
          <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}