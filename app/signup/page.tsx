"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/Button";

export default function Signup() {
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: wire to your auth provider (Clerk, Supabase, NextAuth, etc.)
    setDone(true);
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm"
      >
        <a href="/" className="font-display text-xl text-ink">Afterward</a>

        {done ? (
          <div className="mt-12 text-center">
            <CheckCircle2 size={40} className="mx-auto text-positive" strokeWidth={1.5} />
            <h2 className="mt-4 font-display text-2xl text-ink">Account created.</h2>
            <p className="mt-2 text-sm text-ink-muted">Check your email to verify and get started.</p>
          </div>
        ) : (
          <>
            <h1 className="mt-10 font-display text-3xl text-ink">Create your account</h1>
            <p className="mt-2 text-sm text-ink-muted">
              Already have one?{" "}
              <a href="#" className="text-accent-text hover:underline">Sign in</a>
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-ink">Email</label>
                <input
                  id="email" name="email" type="email" required autoComplete="email"
                  className="mt-2 w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
                />
              </div>
              <div>
                <label htmlFor="password" className="text-sm font-medium text-ink">Password</label>
                <input
                  id="password" name="password" type="password" required autoComplete="new-password"
                  className="mt-2 w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
                />
                <p className="mt-1.5 font-mono text-[10px] text-ink-muted">At least 8 characters</p>
              </div>

              <Button type="submit" className="w-full mt-2">
                Create account <ArrowRight size={15} />
              </Button>
            </form>

            <p className="mt-6 text-center font-mono text-[10px] text-ink-muted">
              By signing up you agree to our{" "}
              <a href="/terms" className="text-accent-text hover:underline">Terms</a>
              {" "}and{" "}
              <a href="/privacy" className="text-accent-text hover:underline">Privacy Policy</a>.
            </p>
          </>
        )}

        <div className="mt-10 text-center">
          <ButtonLink href="/" variant="ghost" className="text-xs">
            ← Back to home
          </ButtonLink>
        </div>
      </motion.div>
    </main>
  );
}
