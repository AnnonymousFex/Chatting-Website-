"use client";

import React from "react";
import Link from "next/link";
import { Twitter, Instagram, Mail, ShieldCheck, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CampusChatFooter() {
  const currentYear = new Date().getFullYear();

  const footerSections = {
    product: [
      { name: "Find Students", href: "/discover" },
      { name: "Premium Plans", href: "/premium" },
      { name: "Study Groups", href: "/groups" },
      { name: "Events", href: "/events" },
    ],
    company: [
      { name: "About CampusChat", href: "/about" },
      { name: "Campus Ambassadors", href: "/ambassadors" },
      { name: "Careers", href: "/careers" },
      { name: "Blog", href: "/blog" },
    ],
    support: [
      { name: "Help Center", href: "/help" },
      { name: "Contact Support", href: "/support" },
      { name: "Verify University", href: "/verification" },
      { name: "Report Issue", href: "/report" },
    ],
    legal: [
      { name: "Terms of Service", href: "/terms" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Safety Guidelines", href: "/safety" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  };

  return (
    <footer className="w-full border-t border-gray-200 bg-gray-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-blue-500" />
              <span className="text-xl font-bold text-gray-900">CampusChat</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-600">
              Where students connect, collaborate, and thrive together across
              campuses worldwide.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-blue-500" />
              <span className="text-sm font-medium text-gray-700">
                University Verified
              </span>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerSections).map(([title, links]) => (
            <div key={title} className="col-span-1">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
                {title}
              </h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 transition-colors hover:text-blue-500 hover:underline"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 py-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <Link
                href="https://twitter.com/campuschat"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-blue-500"
              >
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link
                href="https://instagram.com/campuschat"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-pink-500"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href="mailto:support@campuschat.app"
                className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-blue-500"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Link>
            </div>

            {/* Quick Contact */}
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
              <Button
                variant="ghost"
                size="sm"
                className="text-sm font-medium text-gray-600 hover:text-blue-500"
                asChild
              >
                <Link href="/help">Get Help</Link>
              </Button>
              <Button
                size="sm"
                className="bg-blue-500 text-white hover:bg-blue-600"
                asChild
              >
                <Link href="/contact">Email Support</Link>
              </Button>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-4 border-t border-gray-200 pt-6 sm:flex-row sm:justify-between">
            <p className="text-sm text-gray-500">
              © {currentYear} CampusChat. All rights reserved. Built for students,
              by students.
            </p>
            <div className="flex items-center gap-4 text-sm">
              <Link
                href="/terms"
                className="text-gray-500 transition-colors hover:text-blue-500"
              >
                Terms
              </Link>
              <span className="text-gray-300">·</span>
              <Link
                href="/privacy"
                className="text-gray-500 transition-colors hover:text-blue-500"
              >
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}