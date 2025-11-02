import React from 'react';

export function ReelEmbed() {
  // TODO: Nicole - Replace with your actual reel URL
  // const reelUrl = "https://vimeo.com/123456789"; // Placeholder URL
  // const posterImage = "/reel-poster.jpg"; // TODO: Add actual poster image

  return (
    <div className="container mx-auto px-4">
      <div className="text-center space-y-4 mb-8">
        <h2 className="section-title">Demo Reel</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Recent work showcasing range and versatility across genres
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl bg-gray-100">
          {/* Placeholder for video player */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-dark-umber to-oxide">
            <div className="text-center text-white space-y-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <div>
                <p className="text-lg font-medium">Demo Reel Coming Soon</p>
                <p className="text-sm text-white/80">
                  Contact for specific scene requests
                </p>
              </div>
            </div>
          </div>
          
          {/* TODO: Replace with actual video embed when ready */}
          {/* 
          <iframe
            src={`${reelUrl}?background=1&autoplay=0&loop=0&muted=1`}
            title="Nicole Demo Reel"
            className="w-full h-full"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
          */}
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Full scenes and additional material available upon request
          </p>
        </div>
      </div>
    </div>
  );
}