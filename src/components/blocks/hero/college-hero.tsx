"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, Shield, Users, MessageCircle, ChevronRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CampusChatHero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const floatingElements = [
    {
      id: 1,
      content: "Sarah, Stanford 🎓",
      avatar: "👩‍🎓",
      x: 15,
      y: 20,
      delay: 0.2,
    },
    {
      id: 2,
      content: "Alex, MIT 🚀",
      avatar: "👨‍💻",
      x: 80,
      y: 30,
      delay: 0.4,
    },
    {
      id: 3,
      content: "Emma, Yale 📚",
      avatar: "👩‍📚",
      x: 75,
      y: 70,
      delay: 0.6,
    },
    {
      id: 4,
      content: "Mike, UCLA 🏀",
      avatar: "👨‍🎤",
      x: 10,
      y: 65,
      delay: 0.8,
    },
  ];

  const universities = [
    { name: "Stanford", logo: "S" },
    { name: "MIT", logo: "M" },
    { name: "Yale", logo: "Y" },
    { name: "UCLA", logo: "U" },
    { name: "Harvard", logo: "H" },
    { name: "Berkeley", logo: "B" },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-100 via-blue-50 to-indigo-100 dark:from-purple-900/20 dark:via-blue-900/20 dark:to-indigo-900/20">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-blue-400/20 to-indigo-400/20 dark:from-purple-600/30 dark:via-blue-600/30 dark:to-indigo-600/30" />
      
      {/* Animated Background Elements */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-64 w-64 rounded-full bg-gradient-to-br from-purple-300/10 to-blue-300/10 dark:from-purple-500/20 dark:to-blue-500/20 blur-3xl"
            animate={{
              x: [0, 100, 50, 0],
              y: [0, -50, 100, 0],
              scale: [1, 1.5, 1.2, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              delay: i * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </motion.div>

      {/* Floating Elements */}
      {floatingElements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute hidden lg:block"
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: element.delay }}
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
          }}
        >
          <motion.div
            className="rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-3 shadow-lg flex items-center gap-2"
            animate={{
              y: [0, -10, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="text-2xl">{element.avatar}</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {element.content}
            </span>
          </motion.div>
        </motion.div>
      ))}

      {/* University Logos Floating */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {universities.map((uni, index) => (
          <motion.div
            key={uni.name}
            className="absolute rounded-full bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm w-16 h-16 flex items-center justify-center shadow-lg"
            style={{
              left: `${10 + index * 15}%`,
              top: index % 2 === 0 ? '15%' : '80%',
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: index * 0.5,
            }}
          >
            <span className="text-xl font-bold text-purple-600">{uni.logo}</span>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl py-20 sm:py-32 lg:py-48">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Main Content */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={isLoaded ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl lg:text-7xl">
                Meet{" "}
                <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  College Students
                </span>{" "}
                Worldwide
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300 sm:text-xl"
            >
              Connect instantly with students from{" "}
              <span className="font-semibold text-blue-600">4,000+ universities</span>.
              No creeps, just verified college students.
            </motion.p>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"
            >
              <div className="flex items-center gap-2 rounded-full bg-white/60 dark:bg-gray-800/60 px-4 py-2 backdrop-blur-sm">
                <Users className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Used by 500K+ students
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/60 dark:bg-gray-800/60 px-4 py-2 backdrop-blur-sm">
                <Shield className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  100% Verified
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/60 dark:bg-gray-800/60 px-4 py-2 backdrop-blur-sm">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Secure Chat
                </span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="xl"
                className="group relative overflow-hidden rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
              >
                <span className="relative z-10">Start Chatting Free</span>
                <Sparkles className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:rotate-180" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </Button>

              <Button
                size="xl"
                variant="outline"
                className="group rounded-full px-8 py-4 text-lg font-semibold shadow-lg backdrop-blur-sm"
              >
                <Play className="mr-2 h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                Watch How It Works
              </Button>
            </motion.div>

            {/* Chat Bubbles */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 flex justify-center gap-4"
            >
              <motion.div
                className="rounded-2xl bg-white/80 dark:bg-gray-800/80 px-4 py-3 shadow-lg backdrop-blur-sm"
                animate={{
                  y: [0, -5, 0],
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="flex items-start gap-2">
                  <MessageCircle className="h-4 w-4 text-purple-600 mt-0.5" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    "Found my study buddy in 30 seconds!"
                  </span>
                </div>
              </motion.div>

              <motion.div
                className="rounded-2xl bg-white/80 dark:bg-gray-800/80 px-4 py-3 shadow-lg backdrop-blur-sm"
                animate={{
                  y: [0, -5, 0],
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <div className="flex items-start gap-2">
                  <MessageCircle className="h-4 w-4 text-blue-600 mt-0.5" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    "Met someone from MIT yesterday!"
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CampusChatHero;