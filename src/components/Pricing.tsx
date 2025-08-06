"use client";

import React, { useState } from "react";
import { Check, Sparkles, Zap, Heart, MessageCircle, Shield, Video, Filter, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const FEATURES = {
  free: [
    { text: "Basic random chat", icon: MessageCircle },
    { text: "Limited daily matches", icon: Clock },
    { text: "Standard support", icon: Heart },
    { text: "Ads included", icon: Sparkles },
  ],
  pro: [
    { text: "Unlimited daily matches", icon: Zap },
    { text: "Priority matching", icon: Star },
    { text: "Gender filters", icon: Filter },
    { text: "Location filters", icon: Filter },
    { text: "Ad-free experience", icon: Sparkles },
    { text: "Email support", icon: Heart },
  ],
  premium: [
    { text: "AI-powered matching", icon: Zap },
    { text: "Verified profiles", icon: Shield },
    { text: "Priority support", icon: Heart },
    { text: "Advanced filters", icon: Filter },
    { text: "Video chat preview", icon: Video },
  ],
};

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  const pricing = {
    free: { monthly: 0, yearly: 0 },
    pro: { monthly: 9.99, yearly: 7.99 },
    premium: { monthly: 19.99, yearly: 15.99 },
  };

  const getPrice = (tier: keyof typeof pricing) => {
    const period = isYearly ? "yearly" : "monthly";
    return period === "yearly" ? pricing[tier][period] * 12 : pricing[tier][period];
  };

  const getPeriodLabel = () => (isYearly ? "/year" : "/month");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Choose Your Plan
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mt-4 max-w-2xl mx-auto">
            Find the perfect plan to enhance your orchids.app experience. Start free and upgrade anytime.
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="relative bg-slate-100 dark:bg-slate-800 rounded-full p-1">
            <button
              onClick={() => setIsYearly(false)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                !isYearly
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 dark:text-slate-400"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                isYearly
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 dark:text-slate-400"
              )}
            >
              Yearly
              <span className="ml-1 text-emerald-500">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Free Tier */}
          <div className="relative">
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 h-full flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Free</h3>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-slate-900 dark:text-white">$0</span>
                  <span className="text-slate-600 dark:text-slate-400 ml-2">{getPeriodLabel()}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mt-2">Perfect for getting started</p>
              </div>
              <ul className="mt-8 space-y-4 flex-grow">
                {FEATURES.free.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300 ml-3">{feature.text}</span>
                  </li>
                ))}
              </ul>
              <Button
                variant="outline"
                className="w-full mt-8"
              >
                Get Started Free
              </Button>
            </div>
          </div>

          {/* Pro Tier */}
          <div className="relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-blue-500 text-white px-4 py-1">Most Popular</Badge>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl border-2 border-blue-500 dark:border-blue-400 p-8 h-full flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Pro</h3>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-slate-900 dark:text-white">
                    ${getPrice("pro").toFixed(2)}
                  </span>
                  <span className="text-slate-600 dark:text-slate-400 ml-2">{getPeriodLabel()}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mt-2">Unlock unlimited potential</p>
              </div>
              <ul className="mt-8 space-y-4 flex-grow">
                {FEATURES.free.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300 ml-3">{feature.text}</span>
                  </li>
                ))}
                {FEATURES.pro.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300 ml-3 font-medium">{feature.text}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full mt-8 bg-blue-500 hover:bg-blue-600">
                Upgrade to Pro
              </Button>
            </div>
          </div>

          {/* Premium Tier */}
          <div className="relative">
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 h-full flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Premium</h3>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-slate-900 dark:text-white">
                    ${getPrice("premium").toFixed(2)}
                  </span>
                  <span className="text-slate-600 dark:text-slate-400 ml-2">{getPeriodLabel()}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mt-2">The ultimate experience</p>
              </div>
              <ul className="mt-8 space-y-4 flex-grow">
                {[...FEATURES.free, ...FEATURES.pro].map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300 ml-3">{feature.text}</span>
                  </li>
                ))}
                {FEATURES.premium.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600 dark:text-slate-300 ml-3 font-medium">{feature.text}</span>
                  </li>
                ))}
              </ul>
              <Button
                variant="outline"
                className="w-full mt-8 border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white"
              >
                Go Premium
              </Button>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-600 dark:text-slate-400">
            All plans include full access to basic features. Cancel anytime.
          </p>
        </div>
      </div>
    </div>
  );
}