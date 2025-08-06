"use client";
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQs = [
  {
    question: "How do you verify university students?",
    answer:
      "We use your .edu email address to instantly verify your student status. No lengthy verification process - just sign up with your school email and you're ready to connect with other verified students. It's quick, secure, and ensures everyone you meet is genuinely part of the academic community.",
  },
  {
    question: "Is my personal information safe?",
    answer:
      "Absolutely. We take privacy seriously with end-to-end encryption, strict data policies, and your email is only used for verification. You control exactly what information is visible to other users, and we never share data with third parties. Your safety is our top priority.",
  },
  {
    question: "Can I report inappropriate behavior?",
    answer:
      "Yes, and we encourage you to do so. Every profile has an easy-to-find report button, and our team reviews reports within 24 hours. We have zero tolerance for harassment, inappropriate content, or any behavior that compromises the safe environment we've created for students.",
  },
  {
    question: "What universities are supported?",
    answer:
      "We support all accredited universities and colleges that provide .edu email addresses - that includes community colleges, state universities, private institutions, and Ivy League schools across the US. If you have a valid .edu email, you're welcome to join our growing community.",
  },
  {
    question: "Is the app really free for students?",
    answer:
      "Yes, it's completely free for students with valid .edu emails. We believe in making quality connections accessible to all students, so there are no hidden fees, premium tiers, or subscriptions. Just verify your student status and enjoy unlimited connections.",
  },
  {
    question: "How do you match me with compatible people?",
    answer:
      "Our intelligent matching considers your university, major, study preferences, interests, and learning styles. Whether you're looking for someone in your major for exam prep, or someone with complementary skills for collaborative learning, we find connections that genuinely enhance your college experience.",
  },
  {
    question: "What if I want to study with someone?",
    answer:
      "Perfect! Our platform is designed for both social connections and study partnerships. You can filter for study buddies in specific classes, create study groups for upcoming exams, or find someone to keep you accountable for that big project. It's like having a support system built into your academic journey.",
  },
  {
    question: "Can I use this to make friends, not just study partners?",
    answer:
      "Absolutely! While academic connections are central, we know college is about building meaningful friendships too. Many of our users find their closest friends through the app - whether it's finding someone to grab coffee with between classes, a gym buddy, or friends for life. The best part? You already have college life in common.",
  },
];

export function FrequentlyAskedQuestionsAccordion() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-20 md:grid-cols-5 md:px-8 md:py-40">
      <div className="md:col-span-2">
        <h2 className="text-center text-3xl font-bold tracking-tight text-[var(--color-foreground)] md:text-left md:text-5xl">
          Got questions?
        </h2>
        <p className="mt-4 text-center text-base text-[var(--color-foreground-secondary)] md:text-left">
          Everything you need to know about connecting with fellow students safely and meaningfully.
        </p>
      </div>
      <div className="divide-y divide-[var(--color-border)] md:col-span-3">
        {FAQs.map((faq, index) => (
          <FAQItem
            key={index}
            question={faq.question}
            answer={faq.answer}
            open={open}
            setOpen={setOpen}
          />
        ))}
      </div>
    </div>
  );
}

const FAQItem = ({
  question,
  answer,
  setOpen,
  open,
}: {
  question: string;
  answer: string;
  open: string | null;
  setOpen: (open: string | null) => void;
}) => {
  const isOpen = open === question;

  return (
    <div
      className="cursor-pointer py-6 transition-colors hover:bg-[var(--color-background-secondary)]/50 first:pt-0 last:pb-0 rounded-lg px-4 -mx-4"
      onClick={() => {
        if (isOpen) {
          setOpen(null);
        } else {
          setOpen(question);
        }
      }}
    >
      <div className="flex items-start">
        <div className="relative mr-4 mt-1 h-5 w-5 flex-shrink-0">
          <div className={cn(
            "flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-accent)]/10 transition-all duration-200",
            isOpen && "bg-[var(--color-accent)]/20"
          )}>
            <ChevronDown
              className={cn(
                "h-3 w-3 transform text-[var(--color-accent)] transition-all duration-200",
                isOpen && "rotate-180"
              )}
            />
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-medium text-[var(--color-foreground)]">
            {question}
          </h3>
          <AnimatePresence mode="wait">
            {isOpen && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden text-[var(--color-foreground-secondary)]"
              >
                <p className="mt-3 text-base leading-relaxed">{answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};