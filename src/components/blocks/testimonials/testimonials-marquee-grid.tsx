"use client";
import React from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Marquee from "react-fast-marquee";

export function TestimonialsMarqueeGrid() {
  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 md:px-8 py-20 lg:py-32 overflow-hidden">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-semibold tracking-tight text-[var(--color-foreground)] md:text-5xl">
          Real students, real connections
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-foreground-secondary)]">
          See how students across the country are building meaningful friendships and finding their perfect study groups
        </p>
      </div>

      <div className="relative">
        <div className="relative [mask-image:linear-gradient(to_right,transparent_0%,white_10%,white_90%,transparent_100%)]">
          <Marquee direction="left" pauseOnHover speed={40} className="py-4">
            {testimonials.slice(0, 7).map((testimonial, index) => (
              <Card key={`testimonial-${index}`} className="group">
                <Quote className="text-[var(--color-foreground)]">{testimonial.quote}</Quote>  
                <div className="flex items-center gap-3 mt-6">
                  <div className="relative">                    
                    <Image
                      src={testimonial.src}
                      alt={testimonial.name}
                      width={44}
                      height={44}
                      className="rounded-full border-2 border-[var(--color-surface-soft)] shadow-sm"
                    />
                    <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-dark)] rounded-full opacity-20 blur-sm group-hover:opacity-30 transition-opacity duration-300"/>
                  </div>
                  <div className="space-y-1">
                    <QuoteDescription className="font-semibold text-[var(--color-foreground)]">{testimonial.name}</QuoteDescription>
                    <QuoteDescription className="text-sm text-[var(--color-foreground-secondary)]">{testimonial.designation}</QuoteDescription>
                  </div>
                </div>
              </Card>
            ))}
          </Marquee>
          
          <Marquee direction="right" pauseOnHover speed={50} className="mt-8 py-4" delay={0.5}>
            {testimonials.slice(7, 14).map((testimonial, index) => (
              <Card key={`testimonial-${index + 7}`} className="group">
                <Quote className="text-[var(--color-foreground)]">{testimonial.quote}</Quote>  
                <div className="flex items-center gap-3 mt-6">
                  <div className="relative">                    
                    <Image
                      src={testimonial.src}
                      alt={testimonial.name}
                      width={44}
                      height={44}
                      className="rounded-full border-2 border-[var(--color-surface-soft)] shadow-sm"
                    />
                    <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-dark)] rounded-full opacity-20 blur-sm group-hover:opacity-30 transition-opacity duration-300"/>
                  </div>
                  <div className="space-y-1">
                    <QuoteDescription className="font-semibold text-[var(--color-foreground)]">{testimonial.name}</QuoteDescription>
                    <QuoteDescription className="text-sm text-[var(--color-foreground-secondary)]">{testimonial.designation}</QuoteDescription>
                  </div>
                </div>
              </Card>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "p-6 rounded-2xl min-h-[280px] min-w-[320px] mx-4",
        "bg-gradient-to-br from-[var(--color-surface)]/80 to-[var(--color-surface)]/60",
        "border border-[var(--color-border)]/50 shadow-sm",
        "backdrop-blur-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
        className
      )}
    >
      <div className="relative">
        <div className="absolute -inset-4 bg-gradient-to-br from-[var(--color-accent)]/10 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-300" />
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
};

export const Quote = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <blockquote
      className={cn(
        "text-[15px] leading-relaxed italic font-medium text-[var(--color-foreground-secondary)]",
        "before:content-['“'] before:text-4xl before:text-[var(--color-accent)]/60 before:mr-1 before:-ml-1",
        "after:content-['”'] after:text-4xl after:text-[var(--color-accent)]/60 after:ml-1 after:-mb-1",
        className
      )}
    >
      {children}
    </blockquote>
  );
};

export const QuoteDescription = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p className={cn("text-sm font-medium", className)}>{children}</p>
  );
};

interface Testimonial {
  src: string;
  quote: string;
  name: string;
  designation?: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Emma Rodriguez",
    quote: "This app completely changed my college experience! Found my entire study group and we're all getting A's together. The verification is what makes it feel safe.",
    src: "https://i.pravatar.cc/150?img=16",
    designation: "UCLA '25, Biochemistry",
  },
  {
    name: "Jake Chen",
    quote: "Finally met people who actually get what it's like being a pre-med. My organic chemistry study group became my family - we even do karaoke between study sessions!",
    src: "https://i.pravatar.cc/150?img=17",
    designation: "Harvard '26, Neuroscience",
  },
  {
    name: "Sarah Park",
    quote: "Transferred schools and this literally saved me. Found my best friend through a chemistry study group. Everyone feels genuine, probably because we're all verified students.",
    src: "https://i.pravatar.cc/150?img=18",
    designation: "Stanford '25, Psychology",
  },
  {
    name: "Carlos Martinez",
    quote: "Met my perfect roommate here! We're both CS majors and now we have this amazing friend group of 12 students. Way less awkward than other apps I've tried.",
    src: "https://i.pravatar.cc/150?img=19",
    designation: "MIT '26, Computer Science",
  },
  {
    name: "Sophia Wright",
    quote: "I'm usually super anxious but everyone here is so welcoming! Found my psychology study group and they've been my anchor through exam stress. The app feels like a safe space.",
    src: "https://i.pravatar.cc/150?img=20",
    designation: "Berkeley '24, Psychology",
  },
  {
    name: "David Kim",
    quote: "As an international student, this helped me find my community. Everyone wants to help each other succeed. Made friends across 6 different majors and they're all brilliant!",
    src: "https://i.pravatar.cc/150?img=21",
    designation: "Columbia '26, Economics",
  },
  {
    name: "Lisa Thompson",
    quote: "Honestly the best decision I made freshman year! Met my calculus tutor here - she's now my best friend. The course matching is scarily accurate for finding compatible personalities.",
    src: "https://i.pravatar.cc/150?img=22",
    designation: "Princeton '25, Physics",
  },
  {
    name: "Marcus Washington",
    quote: "Rushed fraternity and found my whole pledge class through this! We're all engineering majors who started as strangers and now we're brothers for life. Absolutely wild.",
    src: "https://i.pravatar.cc/150?img=23",
    designation: "Georgia Tech '26, Mech Engineering",
  },
  {
    name: "Nina Garcia",
    quote: "Love how thoughtful this app is! The safety features for women are excellent - I always feel protected. Found my economics project team and they're killing it!",
    src: "https://i.pravatar.cc/150?img=24",
    designation: "Yale '25, Economics",
  },
  {
    name: "Ethan Johnson",
    quote: "This app just gets it. Filtered by major and immediately found my people. My programming study group became my entire social circle - code reviews and coffee runs!",
    src: "https://i.pravatar.cc/150?img=25",
    designation: "Carnegie Mellon '26, CS",
  },
  {
    name: "Zoe Patel",
    quote: "Best response rate out of any app I've used! Everyone's eager to actually meet up. Found my bio lab partner and we're both pre-med - she's like the Hermione to my Harry!",
    src: "https://i.pravatar.cc/150?img=26",
    designation: "Northwestern '25, Biology",
  },
  {
    name: "Alex Rivera",
    quote: "Met my girlfriend on here! We were both in computer science and started DMing about data structures. Now we're planning our senior project together!",
    src: "https://i.pravatar.cc/150?img=27",
    designation: "UT Austin '25, Computer Science",
  },
  {
    name: "Chloe Davis",
    quote: "The AI matching for clubs is spot on! Found my entire debate team through this. We started as random connections and now we're winning competitions together.",
    src: "https://i.pravatar.cc/150?img=28",
    designation: "Duke '24, Political Science",
  },
  {
    name: "Ryan Mitchell",
    quote: "Completely transformed my freshman year! I went from knowing nobody to having this amazing crew of 8 friends across different colleges. We all meet up for study sessions!",
    src: "https://i.pravatar.cc/150?img=29",
    designation: "University of Michigan '26, Engineering",
  },
];