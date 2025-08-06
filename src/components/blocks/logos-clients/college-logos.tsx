"use client";

import React from "react";

const universities = [
  { name: "MIT", logo: "/logos/mit.svg", alt: "Massachusetts Institute of Technology" },
  { name: "Stanford", logo: "/logos/stanford.svg", alt: "Stanford University" },
  { name: "Harvard", logo: "/logos/harvard.svg", alt: "Harvard University" },
  { name: "Yale", logo: "/logos/yale.svg", alt: "Yale University" },
  { name: "Berkeley", logo: "/logos/berkeley.svg", alt: "University of California, Berkeley" },
  { name: "Princeton", logo: "/logos/princeton.svg", alt: "Princeton University" },
  { name: "Columbia", logo: "/logos/columbia.svg", alt: "Columbia University" },
  { name: "UChicago", logo: "/logos/uchicago.svg", alt: "University of Chicago" },
  { name: "Northwestern", logo: "/logos/northwestern.svg", alt: "Northwestern University" },
  { name: "MIT", logo: "/logos/mit.svg", alt: "Massachusetts Institute of Technology" },
  { name: "Stanford", logo: "/logos/stanford.svg", alt: "Stanford University" },
  { name: "Harvard", logo: "/logos/harvard.svg", alt: "Harvard University" },
  { name: "Yale", logo: "/logos/yale.svg", alt: "Yale University" },
  { name: "Berkeley", logo: "/logos/berkeley.svg", alt: "University of California, Berkeley" },
];

export default function UniversityShowcase() {
  return (
    <section className="w-full py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-sans text-gray-900 mb-4">
            Trusted by universities nationwide
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of students from the world's leading institutions who power their academic journey with our platform.
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-gray-50 via-gray-50/80 to-transparent z-10"></div>
          <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-gray-50 via-gray-50/80 to-transparent z-10"></div>
          
          <div className="flex animate-marquee group">
            {universities.map((university, index) => (
              <div
                key={`${university.name}-${index}`}
                className="flex-shrink-0 w-40 h-24 mx-8 flex items-center justify-center"
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute inset-0 bg-white/50 rounded-xl shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    {university.logo && university.logo !== "/logos/fallback.svg" ? (
                      <img
                        src={university.logo}
                        alt={`${university.name} logo`}
                        className="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110 filter brightness-100 hover:brightness-110"
                        onError={(e) => {
                          e.currentTarget.src = "/logos/fallback.svg";
                        }}
                      />
                    ) : (
                      <div className="h-12 w-32 flex items-center justify-center">
                        <span className="text-lg font-bold text-gray-600 font-sans">
                          {university.name}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex animate-marquee group mt-8" style={{ animationDelay: '2s' }}>
            {universities.slice(6, 15).map((university, index) => (
              <div
                key={`${university.name}-second-${index}`}
                className="flex-shrink-0 w-40 h-24 mx-8 flex items-center justify-center"
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute inset-0 bg-white/50 rounded-xl shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    {university.logo && university.logo !== "/logos/fallback.svg" ? (
                      <img
                        src={university.logo}
                        alt={`${university.name} logo`}
                        className="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110 filter brightness-100 hover:brightness-110"
                        onError={(e) => {
                          e.currentTarget.src = "/logos/fallback.svg";
                        }}
                      />
                    ) : (
                      <div className="h-12 w-32 flex items-center justify-center">
                        <span className="text-lg font-bold text-gray-600 font-sans">
                          {university.name}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 30s linear infinite;
          will-change: transform;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}