"use client";

import { useState } from "react";
import { Mail, Check, AlertCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const NewsletterSignup = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const isValidEduEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.edu$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setStatus("error");
      setMessage("Please enter your email address");
      return;
    }

    if (!isValidEduEmail(email)) {
      setStatus("error");
      setMessage("Please use your .edu email address");
      return;
    }

    setStatus("loading");
    
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setMessage("Welcome to campus! Check your email for confirmation & student discount 🎓");
    }, 1500);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-background border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-foreground">Get the latest campus buzz</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Weekly newsletter with student stories, new features, and campus trends
            </p>
          </div>
          <Sparkles className="h-5 w-5 text-accent flex-shrink-0 opacity-60" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              type="email"
              placeholder="your.email@university.edu"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              disabled={status === "loading"}
              className={`font-mono text-sm ${
                status === "error" ? "ring-1 ring-red-500/20 border-red-500/50" : ""
              }`}
              prefix={Mail}
            />
            
            {status === "error" && message && (
              <div className="flex items-center gap-1 mt-2 text-sm text-red-600">
                <AlertCircle className="h-3.5 w-3.5" />
                {message}
              </div>
            )}

            {status === "success" && (
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
                <Check className="h-3.5 w-3.5" />
                <span>{message}</span>
              </div>
            )}
          </div>

          <Button 
            type="submit" 
            disabled={status === "loading"}
            className="w-full h-10 text-sm font-medium"
          >
            {status === "loading" ? (
              <>
                <div className="animate-spin rounded-full h-3 w-3 border-2 border-current border-t-transparent mr-2" />
                Joining...
              </>
            ) : status === "success" ? (
              <>
                <Check className="h-3.5 w-3.5 mr-2" />
                Subscribed!
              </>
            ) : (
              "Join campus newsletter"
            )}
          </Button>
        </form>

        <div className="mt-6 pt-4 border-t border-border/60">
          <div className="bg-accent/5 rounded-lg p-3 text-center">
            <p className="text-xs text-foreground">
              🎓 <strong>Student discount unlocked</strong>
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Get 50% off premium features with your .edu email
            </p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4">
          We respect your privacy • Unsubscribe anytime • No spam, period
        </p>
      </div>
    </div>
  );
};