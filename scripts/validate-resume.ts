#!/usr/bin/env ts-node

import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'js-yaml';

// JSON Schema validation would go here
// For now, this is a basic structure validator

interface ResumeData {
  personal: {
    name: string;
    location: string;
    union_status?: string;
    height?: string;
    weight?: string;
    hair?: string;
    eyes?: string;
    representation?: {
      agent?: string;
      manager?: string;
    };
  };
  experience: {
    [category: string]: Array<{
      production: string;
      role: string;
      company_or_venue: string;
      director?: string;
      year?: string | number;
      notes?: string;
    }>;
  };
  training: Array<{
    instructor?: string;
    discipline: string;
    org: string;
    year?: string | number;
  }>;
  skills?: {
    special_skills?: string[];
    dialects?: string[];
    combat?: string[];
    sports?: string[];
  };
}

function validateResumeStructure(data: any): data is ResumeData {
  // Validate top-level structure
  if (!data.personal || !data.experience || !data.training) {
    console.error('❌ Missing required top-level sections: personal, experience, training');
    return false;
  }

  // Validate personal info
  const { personal } = data;
  if (!personal.name || !personal.location) {
    console.error('❌ Personal section missing required fields: name, location');
    return false;
  }

  // Validate experience categories
  const { experience } = data;
  if (typeof experience !== 'object') {
    console.error('❌ Experience must be an object with category keys');
    return false;
  }

  let hasAnyCredits = false;

  for (const category of Object.keys(experience)) {
    const credits = experience[category];
    
    if (!Array.isArray(credits)) {
      console.error(`❌ Experience category "${category}" must be an array`);
      return false;
    }

    if (credits.length > 0) {
      hasAnyCredits = true;
    }

    for (let index = 0; index < credits.length; index++) {
      const credit = credits[index];
      if (!credit.production || !credit.role || !credit.company_or_venue) {
        console.error(`❌ Credit ${index + 1} in "${category}" missing required fields`);
        return false;
      }
    }
  }

  if (!hasAnyCredits) {
    console.warn('⚠️ No credits found in any experience category');
  }

  // Validate training
  const { training } = data;
  if (!Array.isArray(training)) {
    console.error('❌ Training must be an array');
    return false;
  }

  if (training.length === 0) {
    console.warn('⚠️ No training entries found');
  } else {
    for (let index = 0; index < training.length; index++) {
      const trainingItem = training[index];
      if (!trainingItem.discipline || !trainingItem.org) {
        console.error(`❌ Training ${index + 1} missing required fields`);
        return false;
      }
    }
  }

  return true;
}

function validateResumeFile(filePath: string): boolean {
  try {
    console.log(`🔍 Validating resume file: ${filePath}`);
    
    if (!fs.existsSync(filePath)) {
      console.error(`❌ Resume file not found: ${filePath}`);
      return false;
    }

    const fileContent = fs.readFileSync(filePath, 'utf8');
    const resumeData = yaml.load(fileContent);

    if (!resumeData) {
      console.error('❌ Resume file is empty or invalid YAML');
      return false;
    }

    const isValid = validateResumeStructure(resumeData);
    
    if (isValid) {
      console.log('✅ Resume structure is valid');
      
      // Additional checks
      const data = resumeData as ResumeData;
      const totalCredits = Object.values(data.experience)
        .reduce((sum, credits) => sum + credits.length, 0);
      const totalTraining = data.training.length;
      
      console.log(`📊 Resume stats:`);
      console.log(`   • Total credits: ${totalCredits}`);
      console.log(`   • Training entries: ${totalTraining}`);
      console.log(`   • Experience categories: ${Object.keys(data.experience).length}`);
      
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`❌ Error validating resume: ${error}`);
    return false;
  }
}

// Main execution
function main() {
  const resumePath = path.join(process.cwd(), 'content', 'resume.yaml');
  
  console.log('🎬 Nicole Portfolio - Resume Validator');
  console.log('=====================================');
  
  const isValid = validateResumeFile(resumePath);
  
  if (!isValid) {
    console.log('\n❌ Resume validation failed');
    process.exit(1);
  }
  
  console.log('\n✅ Resume validation passed');
}

// Run if called directly
if (require.main === module) {
  main();
}

export { validateResumeFile, validateResumeStructure };