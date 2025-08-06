'use client'

import React from 'react'

import WithPhoneMockup from '@/components/blocks/heros/with-phone-mockup'
import { FeaturesSectionBentoGrid } from '@/components/blocks/feature-sections/bento-grid'
import { TestimonialsMarqueeGrid } from '@/components/blocks/testimonials/testimonials-marquee-grid'
import { StatsWithNumberTicker } from '@/components/blocks/stats/stats-with-number-ticker'
import SimpleCenteredWithGradient from '@/components/blocks/ctas/simple-centered-with-gradient'
import { FrequentlyAskedQuestionsAccordion } from '@/components/blocks/faqs/faqs-with-accordion'
import { SimpleFooterWithFourGrids } from '@/components/blocks/footers/simple-footer-with-four-grids'

export default function Home() {
  return (
    <div className="relative">
      {/* Enhanced Orchids-Inspired Design System */}
      <style jsx global>{`
        :root {
          /* Primary orchids.app inspired colors */
          --color-accent: #6366f1;
          --color-accent-dark: #4f46e5;
          --color-surface: #ffffff;
          --color-surface-soft: #f8fafc;
          --color-surface-muted: #f1f5f9;
          
          /* Backgrounds - subtle gradients */
          --color-background: linear-gradient(to bottom right, #ffffff 0%, #f8fafc 100%);
          --color-background-soft: linear-gradient(to bottom, #f8fafc 0%, #f1f5f9 100%);
          
          /* Text colors */
          --color-foreground: #0f172a;
          --color-foreground-secondary: #475569;
          --color-foreground-tertiary: #94a3b8;
          
          /* Border colors */
          --color-border: #e2e8f0;
          --color-border-light: #f1f5f9;
          
          /* Shadow colors */
          --color-shadow: 0 0 0 1px rgba(99, 102, 241, 0.05), 0 1px 2px 0 rgba(15, 23, 42, 0.08);
          --color-shadow-lg: 0 0 0 1px rgba(99, 102, 241, 0.1), 0 4px 6px -1px rgba(15, 23, 42, 0.08), 0 2px 4px -1px rgba(15, 23, 42, 0.06);
        }

        .dark {
          --color-accent: #818cf8;
          --color-accent-dark: #6366f1;
          --color-surface: #1e293b;
          --color-surface-soft: #0f172a;
          --color-surface-muted: #334155;
          
          --color-background: linear-gradient(to bottom right, #0f172a 0%, #1e293b 100%);
          --color-background-soft: linear-gradient(to bottom, #0f172a 0%, #1e293b 100%);
          
          --color-foreground: #f8fafc;
          --color-foreground-secondary: #cbd5e1;
          --color-foreground-tertiary: #64748b;
          
          --color-border: #334155;
          --color-border-light: #475569;
          
          --color-shadow: 0 0 0 1px rgba(99, 102, 241, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.15);
          --color-shadow-lg: 0 0 0 1px rgba(99, 102, 241, 0.15), 0 4px 6px -1px rgba(0, 0, 0, 0.2), 0 2px 4px -1px rgba(0, 0, 0, 0.15);
        }

        /* Smooth animations */
        * {
          transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
          transition-timing-function: ease-in-out;
          transition-duration: 300ms;
        }

        /* Soft focus styles */
        :focus-visible {
          outline: none;
          box-shadow: 0 0 0 2px var(--color-accent), 0 0 0 4px rgba(99, 102, 241, 0.2);
        }

        /* Beautiful scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: var(--color-border-light);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: var(--color-accent);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: var(--color-accent-dark);
        }
      `}</style>
      
      <main style={{ background: 'var(--color-background)' }}>
        <WithPhoneMockup />
        <FeaturesSectionBentoGrid />
        <TestimonialsMarqueeGrid />
        <StatsWithNumberTicker />
        <SimpleCenteredWithGradient />
        <FrequentlyAskedQuestionsAccordion />
        <SimpleFooterWithFourGrids />
      </main>
    </div>
  )
}