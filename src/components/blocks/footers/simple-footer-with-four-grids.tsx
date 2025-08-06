"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, Download } from "lucide-react";

export function SimpleFooterWithFourGrids() {
  const platformLinks = [
    { title: "About Us", href: "#" },
    { title: "Safety Center", href: "#" },
    { title: "Privacy Policy", href: "#" },
    { title: "Terms of Service", href: "#" },
  ];

  const featuresLinks = [
    { title: "University Verification", href: "#" },
    { title: "Study Groups", href: "#" },
    { title: "Video Chat", href: "#" },
    { title: "Safety Tools", href: "#" },
  ];

  const supportLinks = [
    { title: "Help Center", href: "#" },
    { title: "Contact Us", href: "#" },
    { title: "Report Issue", href: "#" },
    { title: "Community Guidelines", href: "#" },
  ];

  const connectLinks = [
    { title: "Download iOS App", href: "#", icon: Download },
    { title: "Download Android App", href: "#", icon: Download },
  ];

  const socialMedia = [
    { title: "Facebook", href: "#", icon: Facebook },
    { title: "Twitter", href: "#", icon: Twitter },
    { title: "Instagram", href: "#", icon: Instagram },
    { title: "LinkedIn", href: "#", icon: Linkedin },
  ];

  return (
    <div className="border-t border-neutral-100 dark:border-neutral-800/50 px-8 py-16 bg-background w-full">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <Logo />
            </div>
            <p className="text-sm text-nl-foreground-secondary mb-2 max-w-xs">
              Connecting college students safely since 2024
            </p>
            <div className="text-xs text-nl-foreground-tertiary mt-6">
              &copy; 2024 CampusConnect. All rights reserved.
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-nl-foreground">Platform</h3>
            <ul className="space-y-3">
              {platformLinks.map((link, idx) => (
                <li key={`platform-${idx}`}>
                  <Link
                    href={link.href}
                    className="text-sm text-nl-foreground-secondary hover:text-accent transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-nl-foreground">Features</h3>
            <ul className="space-y-3">
              {featuresLinks.map((link, idx) => (
                <li key={`features-${idx}`}>
                  <Link
                    href={link.href}
                    className="text-sm text-nl-foreground-secondary hover:text-accent transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-nl-foreground">Support</h3>
            <ul className="space-y-3">
              {supportLinks.map((link, idx) => (
                <li key={`support-${idx}`}>
                  <Link
                    href={link.href}
                    className="text-sm text-nl-foreground-secondary hover:text-accent transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-100 dark:border-neutral-800/50 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-nl-foreground mb-4">Connect</h3>
              <ul className="space-y-2">
                {connectLinks.map((link, idx) => (
                  <li key={`connect-${idx}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-nl-foreground-secondary hover:text-accent transition-colors flex items-center space-x-2"
                    >
                      <link.icon className="w-4 h-4" />
                      <span>{link.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <h4 className="font-medium text-nl-foreground mb-3">Follow Us</h4>
                <div className="flex space-x-4">
                  {socialMedia.map((social, idx) => (
                    <Link
                      key={`social-${idx}`}
                      href={social.href}
                      className="text-nl-foreground-secondary hover:text-accent transition-colors"
                      aria-label={social.title}
                    >
                      <social.icon className="w-5 h-5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-sm text-nl-foreground-secondary">
              <h3 className="font-semibold text-nl-foreground mb-3">Our Commitment</h3>
              <p className="leading-relaxed">
                CampusConnect is committed to maintaining the highest standards of student 
                safety and privacy. All interactions are encrypted and verified to ensure 
                a secure environment for college students to connect and learn together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const Logo = () => {
  return (
    <div className="flex items-center space-x-2">
      <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-dark rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-lg">CC</span>
      </div>
      <span className="font-semibold text-lg text-nl-foreground">CampusConnect</span>
    </div>
  );
};