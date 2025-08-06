"use client";

import { useState } from 'react';
import { Check, Star, Users, Zap, Shield, BookOpen, Heart, ArrowRight, DollarSign, BookCopy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { motion } from 'framer-motion';

const tiers = [
  {
    name: 'Free Student',
    price: { monthly: 0, yearly: 0 },
    description: 'Perfect for students just getting started',
    features: [
      'Unlimited matches',
      'Student verification',
      'Basic profile filters',
      'Ad-supported experience',
      'Message read receipts',
      'Profile boosts'
    ],
    cta: 'Get Started Free',
    popular: false,
    badge: 'FREE FOREVER'
  },
  {
    name: 'Campus Life',
    price: { monthly: 4.99, yearly: 2.49 },
    description: 'Upgrade your social experience',
    features: [
      'Everything in Free',
      'No ads',
      'Advanced filters',
      'See who likes you',
      'Unlimited swipes',
      'Profile verification badge',
      'Rewind last swipe',
      'Travel mode'
    ],
    cta: 'Start Free Trial',
    popular: true,
    badge: '50% OFF WITH .EDU'
  },
  {
    name: 'University+',
    price: { monthly: 9.99, yearly: 4.99 },
    description: 'Maximize your college experience',
    features: [
      'Everything in Campus Life',
      'Priority messages',
      'Read receipts for all messages',
      'Advanced profile analytics',
      'Incognito mode',
      'See who viewed your profile',
      'Boost credits monthly',
      'Verified badge'
    ],
    cta: 'Go Premium',
    popular: false,
    badge: '50% OFF WITH .EDU'
  }
];

const testimonials = [
  {
    name: 'Sarah M.',
    school: 'UCLA Class of 2024',
    testimonial: 'The free tier was perfect to start, but Campus Life was totally worth it to see who liked me!',
    avatar: '👩‍🎓'
  },
  {
    name: 'Marcus L.',
    school: 'Michigan State Class of 2025',
    testimonial: '50% off with my .edu email made University+ super affordable. Best upgrade ever!',
    avatar: '👨‍🎓'
  }
];

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [currency, setCurrency] = useState('USD');

  const formatPrice = (price: number) => {
    if (currency === 'EUR') {
      return `€${(price * 0.85).toFixed(2)}`;
    }
    return `$${price.toFixed(2)}`;
  };

  const getDiscountPrice = (monthlyPrice: number) => {
    const discountedPrice = isYearly ? monthlyPrice * 0.5 : monthlyPrice;
    return formatPrice(discountedPrice);
  };

  const getPeriodPrice = (monthlyPrice: number) => {
    if (monthlyPrice === 0) return formatPrice(0);
    
    const price = isYearly ? monthlyPrice * 12 * 0.5 : monthlyPrice * 0.5;
    return formatPrice(price);
  };

  const getPeriodText = () => {
    return isYearly ? '/year' : '/month';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Student-Friendly Pricing
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Designed for college budgets. No hidden fees, ever.
          </p>
          
          {/* Trust Badges */}
          <div className="flex justify-center items-center gap-8 mt-8 flex-wrap">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-slate-600">Student Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-slate-600">500K+ Students</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-slate-600">EDU Approved</span>
            </div>
          </div>
        </motion.div>

        {/* Toggles */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center items-center gap-6 mb-12"
        >
          <div className="flex items-center gap-4 bg-white dark:bg-slate-800 rounded-full p-2 shadow-lg">
            <Button
              variant={!isYearly ? "default" : "ghost"}
              size="sm"
              onClick={() => setIsYearly(false)}
              className="rounded-full px-6"
            >
              Monthly
            </Button>
            <Button
              variant={isYearly ? "default" : "ghost"}
              size="sm"
              onClick={() => setIsYearly(true)}
              className="rounded-full px-6 relative"
            >
              Yearly
              <Badge variant="secondary" className="absolute -top-2 -right-2 text-xs bg-green-500 text-white">
                Save 50%
              </Badge>
            </Button>
          </div>
          
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm"
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
            >
              <Card className={`relative overflow-hidden transition-all duration-300 border-2 ${
                tier.popular 
                  ? 'border-blue-500 transform scale-105 shadow-2xl' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600'
              } ${tier.price.monthly === 0 ? 'bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/20 dark:to-slate-800' : ''}`}>
                
                {tier.popular && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-green-500 text-white">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="space-y-2 pt-6">
                  <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">
                    {tier.name}
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    {tier.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="text-4xl font-bold text-slate-900 dark:text-white">
                      {getDiscountPrice(tier.price[isYearly ? 'yearly' : 'monthly'])}
                      <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                        {getPeriodText()}
                      </span>
                    </div>
                    
                    {tier.price.monthly > 0 && (
                      <div className="space-y-1">
                        <p className="text-sm text-slate-500 dark:text-slate-400">50% off with .edu email</p>
                        <p className="text-sm text-slate-400 dark:text-slate-500 line-through">
                          {formatPrice(tier.price[isYearly ? 'yearly' : 'monthly'])}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {tier.badge && (
                    <Badge variant="secondary" className="w-full justify-center bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300">
                      {tier.badge}
                    </Badge>
                  )}
                  
                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm">
                        <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                        <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                <CardFooter>
                  <Button 
                    className={`w-full ${tier.popular 
                      ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                      : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white'
                    } transition-all duration-200`}
                    size="lg"
                  >
                    {tier.cta}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Student Testimonials */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900 dark:text-white">
            What Students Are Saying
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <p className="text-slate-700 dark:text-slate-300 mb-2">
                      "{testimonial.testimonial}"
                    </p>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {testimonial.school}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-2">Ready to meet your campus crush?</h3>
            <p className="text-blue-100 mb-6">Join 500,000+ students already finding their perfect match.</p>
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50">
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}