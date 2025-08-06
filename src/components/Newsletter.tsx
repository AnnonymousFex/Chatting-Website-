"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Mail, Lock, Check, Send, Users, Sparkles, Heart } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setIsSuccess(true);
    setEmail("");
    toast.success("Welcome to the orchids community! 🎓");
  };

  const benefits = [
    { icon: <Sparkles className="w-4 h-4" />, text: "Exclusive discounts" },
    { icon: <Users className="w-4 h-4" />, text: "Feature updates" },
    { icon: <Heart className="w-4 h-4" />, text: "College dating tips" }
  ];

  return (
    <section className="w-full py-24 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="relative overflow-hidden border-0 p-12 bg-background/50 backdrop-blur-sm ring-1 ring-border/10">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-purple-50/50 dark:from-blue-950/20 dark:to-purple-950/20" />
          
          <div className="relative">
            <div className="text-center space-y-4 mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                Join 50,000+ Students Already Chatting 🎓✨
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-md mx-auto">
                Get the latest updates, exclusive offers, and tips for better connections
              </p>
            </div>

            <div className="flex justify-center gap-6 mb-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-muted-foreground animate-in fade-in slide-in-from-bottom-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-blue-500">{benefit.icon}</div>
                  <span>{benefit.text}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={cn(
                    "w-full h-14 px-4 text-md transition-all duration-300",
                    "border border-border/50 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20",
                    "hover:border-border/80",
                    isSuccess && "border-green-500 focus:border-green-500 focus:ring-green-500/20"
                  )}
                  disabled={isLoading || isSuccess}
                />
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>

              <Button
                type="submit"
                disabled={isLoading || isSuccess}
                className={cn(
                  "w-full h-14 text-md font-semibold transition-all duration-300",
                  "bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 hover:from-blue-700 hover:to-purple-700",
                  "hover:shadow-lg hover:shadow-blue-500/25 active:scale-[0.98]",
                  isLoading && "animate-pulse",
                  isSuccess && "bg-gradient-to-r from-green-600 to-green-700"
                )}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Subscribing...
                  </div>
                ) : isSuccess ? (
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5" />
                    Success! Welcome aboard 🎉
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    Subscribe
                    <Send className="w-4 h-4" />
                  </div>
                )}
              </Button>
            </form>

            <div className="flex items-center justify-center gap-2 mt-6 text-sm">
              <Lock className="w-4 h-4 text-green-600" />
              <span className="text-muted-foreground">100% privacy, no spam</span>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}