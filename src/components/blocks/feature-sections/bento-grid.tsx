"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { ShieldCheck, UsersRound, Heart, Sparkles, Bot, Globe } from "lucide-react";

export function FeaturesSectionBentoGrid() {
  const features = [
    {
      title: "University Email Verification",
      description: "Secure authentication with .edu addresses only. Connect with verified students from your campus and beyond.",
      icon: ShieldCheck,
      className: "col-span-1 lg:col-span-2 bg-gradient-to-br from-indigo-50/80 via-white to-violet-50/80",
    },
    {
      title: "Study Group Matching", 
      description: "Find classmates for collaborative learning. Match based on courses, study preferences, and availability.",
      icon: UsersRound,
      className: "col-span-1 lg:col-span-2 bg-gradient-to-br from-blue-50/80 via-white to-sky-50/80",
    },
    {
      title: "Campus Safety First",
      description: "Verified users only with comprehensive reporting tools. Your safety is our top priority in every interaction.",
      icon: Heart,
      className: "col-span-1 lg:col-span-2 bg-gradient-to-br from-pink-50/80 via-white to-red-50/80",
    },
    {
      title: "Interest-Based Connections",
      description: "Match with students who share your hobbies, clubs, and academic interests. Build meaningful relationships based on what you love.",
      icon: Sparkles,
      className: "col-span-1 lg:col-span-3 bg-gradient-to-br from-purple-50/80 via-white to-indigo-50/80",
    },
    {
      title: "24/7 Moderation",
      description: "Safe environment with AI and human oversight. Real-time monitoring ensures respectful interactions across all campuses.",
      icon: Bot,
      className: "col-span-1 lg:col-span-3 bg-gradient-to-br from-emerald-50/80 via-white to-green-50/80",
    },
    {
      title: "Cross-Campus Networking",
      description: "Connect with students from universities nationwide. Expand your network beyond your campus and discover new opportunities.",
      icon: Globe,
      className: "col-span-1 lg:col-span-6 bg-gradient-to-br from-slate-50/80 via-white to-gray-50/80",
    },
  ];
  
  return (
    <div className="relative z-20 mx-auto max-w-7xl py-20 lg:py-32">
      <div className="px-4 md:px-8 mb-12 md:mb-16">
        <h2 className="mx-auto max-w-4xl text-center text-4xl font-semibold tracking-tight text-[var(--color-foreground)] md:text-5xl">
          Built for students, by students
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-center text-lg leading-relaxed text-[var(--color-foreground-secondary)]">
          Every feature is designed to make your college experience safer, more connected, and more meaningful.
        </p>
      </div>

      <div className="relative px-4 md:px-8">
        <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-6 lg:gap-8">
          {features.map((feature, index) => (
            <FeatureCard 
              key={feature.title} 
              className={feature.className}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm border border-white/20">
                  <feature.icon className="h-6 w-6 text-[var(--color-accent)]" />
                </div>
                <FeatureTitle>{feature.title}</FeatureTitle>
              </div>
              <FeatureDescription className="!text-sm leading-relaxed">{feature.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </div>
        <div className="absolute inset-0 h-full w-full bg-[var(--color-background-soft)] -z-10 blur-3xl opacity-50"/>
      </div>
    </div>
  );
}

const FeatureCard = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div 
      className={cn(
        `relative group overflow-hidden rounded-2xl border border-[var(--color-border)]/50 p-6 shadow-sm
        hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white/80 backdrop-blur-sm`,
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[var(--color-accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

const FeatureTitle = ({ children }: { children?: React.ReactNode }) => {
  return (
    <p className="text-xl font-semibold leading-tight text-[var(--color-foreground)]">{children}</p>
  );
};

const FeatureDescription = ({ children, className }: { children?: React.ReactNode; className?: string }) => {
  return (
    <p className={cn(
      "text-base leading-relaxed text-[var(--color-foreground-secondary)]",
      "max-w-xs opacity-90",
      className
    )}>
      {children}
    </p>
  );
};