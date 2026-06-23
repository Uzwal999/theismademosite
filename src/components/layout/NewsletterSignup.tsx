"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/Button";

type NewsletterSignupProps = {
  compact?: boolean;
};

export function NewsletterSignup({ compact = false }: NewsletterSignupProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className={compact ? "grid gap-2" : "mx-auto mt-8 max-w-xl"}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
        setEmail("");
      }}
    >
      <div className={compact ? "flex flex-1 gap-2" : "flex flex-col gap-3 sm:flex-row"}>
        <label className="sr-only" htmlFor={compact ? "footer-email" : "newsletter-email"}>
          Email address
        </label>
        <input
          id={compact ? "footer-email" : "newsletter-email"}
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email address"
          className="min-h-12 flex-1 rounded-full border border-[#2F4A3D]/15 bg-white px-5 text-sm text-[#222222] outline-none transition focus:border-[#2F4A3D]"
        />
        <Button type="submit" className={compact ? "h-12 px-4" : ""}>
          {compact ? <ArrowRight size={18} /> : "Sign Up"}
        </Button>
      </div>
      {!compact ? (
        <p className="mt-3 text-center text-xs leading-5 text-[#222222]/55">
          We respect your inbox. Unsubscribe anytime.
        </p>
      ) : null}
      {submitted ? (
        <p
          className={`text-sm font-medium ${
            compact ? "text-white/80" : "mt-3 text-[#2F4A3D]"
          }`}
        >
          Thanks. You are signed up for THE ISMA updates.
        </p>
      ) : null}
    </form>
  );
}
