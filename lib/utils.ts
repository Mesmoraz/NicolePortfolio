import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Utility function to handle asset paths for GitHub Pages deployment
 * Adds the basePath prefix when in production
 */
export function getAssetPath(path: string): string {
  // Remove leading slash if present to avoid double slashes
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  
  // In production (GitHub Pages), add the repository name as prefix
  const basePath = process.env.NODE_ENV === 'production' ? '/NicolePortfolio' : '';
  
  return `${basePath}/${cleanPath}`;
}