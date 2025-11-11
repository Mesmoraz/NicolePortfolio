import React from 'react';
import { Metadata } from 'next';
import { Section, Grid, Card } from '@/components/ui';
import { readFileSync } from 'fs';
import { join } from 'path';

export const metadata: Metadata = {
  title: 'Résumé — Nicole',
  description: 'Professional acting résumé showcasing theatre, film, television, and dance credits.',
};

// Type definitions for the resume data
interface ResumeCredit {
  production: string;
  role: string;
  company_or_venue: string;
  director?: string;
  year?: number | string;
  notes?: string;
}

interface ResumeTraining {
  instructor?: string;
  discipline: string;
  org: string;
  year?: number | string;
}

interface ResumeData {
  personal: {
    name: string;
    union_status?: string;
    location: string;
    height?: string;
    vocal_range?: string;
  };
  representation: {
    agency_name?: string;
    agent_name?: string;
    contact_email: string;
    website?: string;
  };
  credits: {
    theatre?: ResumeCredit[];
    musical_theatre?: ResumeCredit[];
    film_tv?: ResumeCredit[];
    dance?: ResumeCredit[];
  };
  training: {
    [key: string]: ResumeTraining[];
  };
  skills: {
    [key: string]: string[];
  };
}

function getResumeData(): ResumeData {
  // For now, return the resume data directly until we add yaml parsing
  return {
    personal: {
      name: 'Nicole',
      union_status: 'Non-Union',
      location: 'New York, NY',
      height: '5\'6"',
      vocal_range: 'Mezzo-Soprano (G3-G5)',
    },
    representation: {
      agency_name: 'Seeking Representation',
      contact_email: 'nicole.actor@email.com',
      website: 'https://nicole-portfolio.com',
    },
    credits: {
      theatre: [
        {
          production: 'Spring Awakening',
          role: 'Wendla Bergmann',
          company_or_venue: 'Regional Theatre Collective',
          director: 'Jane Director',
          year: 2024,
          notes: 'Lead role, contemporary movement choreography',
        },
        {
          production: 'Chicago',
          role: 'Roxie Hart',
          company_or_venue: 'City Theatre Company',
          director: 'Michael Choreographer',
          year: 2023,
          notes: 'Principal role, tap and jazz featured',
        },
      ],
      musical_theatre: [
        {
          production: 'Into the Woods',
          role: 'Baker\'s Wife',
          company_or_venue: 'Summer Stock Theatre',
          director: 'Robert Johnson',
          year: 2024,
          notes: 'Lead role, Sondheim repertoire',
        },
        {
          production: 'Rent',
          role: 'Mimi Marquez',
          company_or_venue: 'University Theatre',
          director: 'Lisa Brown',
          year: 2022,
          notes: 'Principal role, rock musical styling',
        },
      ],
      film_tv: [
        {
          production: 'Urban Stories',
          role: 'Maya',
          company_or_venue: 'Independent Film',
          director: 'Alex Rivera',
          year: 2024,
          notes: 'Supporting role, dramatic feature',
        },
      ],
      dance: [
        {
          production: 'Contemporary Collective',
          role: 'Principal Dancer',
          company_or_venue: 'NYC Dance Project',
          director: 'Maria Fernandez',
          year: 2024,
          notes: 'Original choreography, modern technique',
        },
      ],
    },
    training: {
      acting: [
        {
          discipline: 'Method Technique',
          org: 'Lee Strasberg Theatre Institute',
          instructor: 'Method Acting Studio',
          year: 2023,
        },
        {
          discipline: 'Classical Technique',
          org: 'Classical Acting Academy',
          instructor: 'Shakespeare Workshop',
          year: 2022,
        },
      ],
      musical_theatre: [
        {
          discipline: 'Musical Theatre Performance',
          org: 'Broadway Workshop Intensive',
          instructor: 'Voice & Movement',
          year: 2024,
        },
      ],
      dance: [
        {
          discipline: 'Classical Ballet',
          org: 'American Ballet Theatre',
          instructor: 'Ballet Fundamentals',
          year: 2021,
        },
        {
          discipline: 'Modern Dance',
          org: 'Martha Graham School',
          instructor: 'Contemporary Movement',
          year: 2022,
        },
      ],
    },
    skills: {
      dance_styles: ['Contemporary', 'Jazz', 'Ballet', 'Hip-Hop', 'Tap', 'Commercial'],
      vocal_styles: ['Musical Theatre', 'Pop/Rock', 'Contemporary', 'Classical'],
      dialects: ['Standard American', 'British RP', 'Southern American', 'New York'],
      other: ['Stage Combat', 'Piano (intermediate)', 'Guitar (basic)', 'Valid Driver\'s License', 'Passport Ready'],
    },
  };
}

function CreditSection({ title, credits }: { title: string; credits: ResumeCredit[] }) {
  if (!credits || credits.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-dark-umber border-b border-gray-200 pb-2">
        {title}
      </h3>
      <div className="space-y-3">
        {credits.map((credit, index) => (
          <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-2 py-2 border-b border-gray-100 last:border-b-0">
            <div>
              <div className="font-medium text-dark-umber">{credit.production}</div>
              <div className="text-sm text-gray-600">{credit.role}</div>
            </div>
            <div>
              <div className="text-sm">{credit.company_or_venue}</div>
              {credit.director && (
                <div className="text-sm text-gray-600">Dir: {credit.director}</div>
              )}
            </div>
            <div className="text-right">
              {credit.year && (
                <div className="text-sm font-medium">{credit.year}</div>
              )}
              {credit.notes && (
                <div className="text-xs text-gray-500 mt-1">{credit.notes}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrainingSection({ title, training }: { title: string; training: ResumeTraining[] }) {
  if (!training || training.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-dark-umber border-b border-gray-200 pb-2">
        {title.charAt(0).toUpperCase() + title.slice(1).replace('_', ' ')}
      </h3>
      <div className="space-y-2">
        {training.map((item, index) => (
          <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-2 py-1">
            <div>
              <div className="font-medium text-dark-umber">{item.discipline}</div>
              <div className="text-sm text-gray-600">{item.org}</div>
            </div>
            <div className="text-right">
              {item.year && (
                <div className="text-sm">{item.year}</div>
              )}
              {item.instructor && (
                <div className="text-xs text-gray-500">{item.instructor}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillsSection({ title, skills }: { title: string; skills: string[] }) {
  if (!skills || skills.length === 0) return null;

  return (
    <div className="space-y-2">
      <h4 className="font-medium text-dark-umber">
        {title.charAt(0).toUpperCase() + title.slice(1).replace('_', ' ')}
      </h4>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ResumePage() {
  const resumeData = getResumeData();

  return (
    <>
      <Section padding="md">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-dark-umber mb-4">
              {resumeData.personal.name} — Résumé
            </h1>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
              <span>{resumeData.personal.location}</span>
              {resumeData.personal.height && <span>{resumeData.personal.height}</span>}
              {resumeData.personal.vocal_range && <span>{resumeData.personal.vocal_range}</span>}
              {resumeData.personal.union_status && <span>{resumeData.personal.union_status}</span>}
            </div>
            <div className="mt-4">
              <a
                href={`mailto:${resumeData.representation.contact_email}`}
                className="text-persimmon hover:underline"
              >
                {resumeData.representation.contact_email}
              </a>
            </div>
          </div>

          {/* Credits */}
          <div className="space-y-12">
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-dark-umber mb-8">Professional Credits</h2>
              <div className="space-y-8">
                <CreditSection title="Theatre" credits={resumeData.credits.theatre || []} />
                <CreditSection title="Musical Theatre" credits={resumeData.credits.musical_theatre || []} />
                <CreditSection title="Film & Television" credits={resumeData.credits.film_tv || []} />
                <CreditSection title="Dance" credits={resumeData.credits.dance || []} />
              </div>
            </Card>

            {/* Training */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-dark-umber mb-8">Training & Education</h2>
              <div className="space-y-8">
                {Object.entries(resumeData.training).map(([category, training]) => (
                  <TrainingSection key={category} title={category} training={training} />
                ))}
              </div>
            </Card>

            {/* Skills */}
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-dark-umber mb-8">Special Skills</h2>
              <div className="space-y-6">
                {Object.entries(resumeData.skills).map(([category, skills]) => (
                  <SkillsSection key={category} title={category} skills={skills} />
                ))}
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}