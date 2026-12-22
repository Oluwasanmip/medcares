"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import { getWhatsAppLink, type WhatsAppContext } from "@/lib/whatsapp";

/**
 * Reusable WhatsApp CTA.
 * - Configured: opens wa.me with a context-specific pre-filled message (works on mobile and desktop).
 * - Not configured: `fallback="hide"` renders nothing; `fallback="demo"` renders a clearly labelled inactive state.
 */
export function WhatsAppButton({
  context = "general",
  label = "Chat on WhatsApp",
  fallback = "hide",
  variant = "secondary",
  message,
}: {
  context?: WhatsAppContext;
  label?: string;
  fallback?: "hide" | "demo";
  variant?: "primary" | "secondary" | "ghost";
  message?: string;
}) {
  const href = getWhatsAppLink(context, message);
  if (!href) {
    if (fallback === "hide") return null;
    return (
      <div className="flex flex-col items-start gap-1.5">
        <Button variant="secondary" aria-disabled="true" disabled>
          <MessageCircle size={18} aria-hidden="true" /> {label}
        </Button>
        <p className="t-caption text-muted">Demo state: WhatsApp is not configured yet.</p>
      </div>
    );
  }
  return (
    <Button href={href} variant={variant} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { context })}>
      <MessageCircle size={18} aria-hidden="true" /> {label}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </Button>
  );
}
