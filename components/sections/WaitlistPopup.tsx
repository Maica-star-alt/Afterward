"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function WaitlistPopup() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Show after 8 seconds if not already dismissed this session
    if (sessionStorage.getItem("waitlist_dismissed")) return;

    const timer = setTimeout(() => setVisible(true), 8000);

    // Also show on exit intent (mouse leaving top of window)
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !dismissed) setVisible(true);
    };
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [dismissed]);

  function dismiss() {
    setVisible(false);
    setDismissed(true);
    sessionStorage.setItem("waitlist_dismissed", "1");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: wire to your email provider (Resend, Mailchimp, ConvertKit, etc.)
    setSubmitted(true);
    setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("waitlist_dismissed", "1");
    }, 2800);
  }

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={dismiss}
            className="fixed inset-0 z-[60] bg-ink/30 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="waitlist-title"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 z-[70] w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-bg-elevated p-8 shadow-soft-lg"
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:text-ink"
            >
              <X size={16} />
            </button>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-4 text-center"
                >
                  <CheckCircle2 size={36} className="mx-auto text-positive" strokeWidth={1.5} />
                  <p className="mt-4 font-display text-xl text-ink">You&apos;re on the list.</p>
                  <p className="mt-2 text-sm text-ink-muted">
                    We&apos;ll email you when Afterward opens. One email, no spam.
                  </p>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-text">
                    Early access
                  </span>
                  <h2
                    id="waitlist-title"
                    className="mt-3 font-display text-2xl leading-snug text-ink"
                  >
                    Be first to know when Afterward opens.
                  </h2>
                  <p className="mt-2 text-sm text-ink-muted">
                    Join the waitlist — one email when we launch, nothing else.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="flex-1 rounded-full border border-border bg-bg px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent placeholder:text-ink-muted/50"
                    />
                    <Button type="submit" size="sm">
                      <ArrowRight size={15} />
                    </Button>
                  </form>

                  <p className="mt-3 text-center font-mono text-[10px] text-ink-muted">
                    No spam. Unsubscribe any time.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
