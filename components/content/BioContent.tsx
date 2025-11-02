'use client';

import React from 'react';
import { marked } from 'marked';

// This would normally read from content/bio.md
const bioContent = `# Bio Content for Nicole

## Short Bio (75-100 words)
Nicole is a New York–based actor and dancer—charismatic, reliable, and ready to work. With training in musical theatre, contemporary dance, and classical acting techniques, she brings versatility and depth to every role. Nicole's commitment to authentic storytelling and collaborative artistry has earned her recognition in regional theatre and independent film. She is not a cog in the machine, but an artist who believes in the transformative power of live performance.

## Long Bio (300-400 words)
Nicole is a dynamic performer based in New York City, where she has established herself as a versatile actor and dancer across theatre, film, and digital media. Her artistic journey began in childhood with dance training, evolving into a comprehensive performance education that encompasses musical theatre, contemporary movement, and method acting.

> "I believe theatre should challenge, comfort, and surprise audiences in equal measure."

Recent credits include leading roles in regional productions of *Spring Awakening*, *Chicago*, and *The Wild Party*, where her ability to seamlessly blend dramatic intensity with musical precision has garnered critical acclaim. Her dance background, spanning ballet, jazz, contemporary, and hip-hop, informs her physicality as an actor and makes her particularly sought after for movement-heavy productions.

              Nicole's approach to character development is deeply personal and method-driven. She draws from personal experience and extensive research to create authentic, three-dimensional portrayals that resonate with audiences. Directors frequently praise her professionalism, collaborative spirit, and ability to take direction while bringing her own creative insights to the rehearsal room.

In addition to stage work, Nicole has appeared in several independent films and web series, demonstrating her adaptability across mediums. Her on-camera work showcases the same commitment to authenticity that defines her theatrical performances, with a natural ease that translates beautifully to screen.

Nicole is not a cog in the machine of commercial entertainment, but rather an artist dedicated to meaningful storytelling. She seeks projects that challenge conventional narratives and explore the full spectrum of human experience. Whether performing Shakespeare, contemporary drama, or original musical works, she brings the same level of preparation, passion, and professional reliability.

Currently seeking representation for theatre, film, and television opportunities. Available for auditions, workshops, and collaborative projects that prioritize artistic integrity alongside commercial viability.`;

export function BioContent() {
  const htmlContent = marked(bioContent);

  return (
    <div className="grid lg:grid-cols-3 gap-12">
      {/* Main Bio Content */}
      <div className="lg:col-span-2">
        <div 
          className="prose prose-lg max-w-none prose-headings:text-dark-umber prose-p:text-gray-700 prose-blockquote:border-l-persimmon prose-blockquote:text-persimmon prose-strong:text-dark-umber prose-em:text-oxide"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </div>

      {/* Sidebar */}
      <div className="space-y-8">
        {/* Quick Facts */}
        <div className="bg-gray-50 rounded-2xl p-6">
          <h3 className="subsection-title mb-4">Quick Facts</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Based in:</span>
              <span className="font-medium">New York, NY</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Union Status:</span>
              <span className="font-medium">Non-Union</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Vocal Range:</span>
              <span className="font-medium">Mezzo-Soprano</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Height:</span>
              <span className="font-medium">5&apos;6&quot;</span>
            </div>
          </div>
        </div>

        {/* Special Skills */}
        <div className="bg-gray-50 rounded-2xl p-6">
          <h3 className="subsection-title mb-4">Special Skills</h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-dark-umber mb-2">Dance</h4>
              <div className="flex flex-wrap gap-2">
                {['Contemporary', 'Jazz', 'Ballet', 'Hip-Hop', 'Tap'].map((skill) => (
                  <span key={skill} className="px-2 py-1 bg-sand/20 text-dark-umber text-xs rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-medium text-dark-umber mb-2">Other</h4>
              <div className="flex flex-wrap gap-2">
                {['Stage Combat', 'Piano', 'Guitar', 'Valid License'].map((skill) => (
                  <span key={skill} className="px-2 py-1 bg-sand/20 text-dark-umber text-xs rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Representation Status */}
        <div className="bg-persimmon/10 rounded-2xl p-6 border border-persimmon/20">
          <h3 className="subsection-title mb-3 text-persimmon">Seeking Representation</h3>
          <p className="text-sm text-gray-700 mb-4">
            Open to working with agents and managers for theatre, film, and television opportunities.
          </p>
          <a 
            href="/contact" 
            className="inline-flex items-center text-sm font-medium text-persimmon hover:text-brick transition-colors"
          >
            Get in Touch
            <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}