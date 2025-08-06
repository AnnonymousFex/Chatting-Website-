"use client";
import { cn } from "@/lib/utils";
import React, { useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";

export function StatsWithNumberTicker() {
  const items = [
    {
      value: 500000,
      suffix: "+",
      description: "Verified Students",
      subtext: "enrolled and verified",
    },
    {
      value: 2500,
      suffix: "+",
      description: "Universities",
      subtext: "across North America",
    },
    {
      value: 15000000,
      suffix: "+",
      description: "Video Calls",
      subtext: "and counting",
    },
    {
      value: 4.8,
      suffix: "/5",
      description: "Average Rating",
      subtext: "from app stores",
    },
  ];
  return (
    <section className="group/container relative mx-auto w-full max-w-7xl overflow-hidden rounded-3xl p-10 py-20 bg-background">
      <div className="relative z-20">
        <h2 className="text-center text-xl font-bold text-foreground md:text-3xl">
          Trusted by students across campuses nationwide
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-muted-foreground md:text-base">
          Connecting students with mentors, opportunities, and each other through our dedicated college platform.
        </p>
        <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4">
          {items.map((item, index) => (
            <motion.div
              initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={"card" + index}
              className={cn("group/card relative overflow-hidden rounded-lg")}
            >
              <div className="flex items-center gap-1">
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  <AnimatedNumber value={item.value} />
                  {item.suffix}
                </p>
              </div>
              <p className="mt-2 text-base font-semibold text-foreground">
                {item.description}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.subtext}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AnimatedNumber({
  value,
  initial = 0,
}: {
  value: number;
  initial?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref);

  const spring = useSpring(initial, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) =>
    Math.round(current).toLocaleString()
  );

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    } else {
      spring.set(initial);
    }
  }, [isInView, spring, value, initial]);

  return <motion.span ref={ref}>{display}</motion.span>;
}