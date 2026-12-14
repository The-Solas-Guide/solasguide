import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  isNextTableUpcoming,
  nextTableComingSoonDetail,
  nextTableComingSoonTitle,
  nextTableEvent,
  SOLAS_LETTER_SIGNUP_FORM_URL,
  SOLAS_TABLE_BOOKING_FORM_URL,
} from "@/lib/membership-content";
import { cn } from "@/lib/utils";

export function SolasTableBooking({ now = new Date() }: { now?: Date }) {
  if (!isNextTableUpcoming(now)) {
    return (
      <>
        <p className="review-label rd-label-on-dark">Next table</p>
        <h3 className="mt-4 font-display text-3xl leading-tight">{nextTableComingSoonTitle}</h3>
        <p className="rd-copy-on-dark mt-4 max-w-sm text-sm leading-7">{nextTableComingSoonDetail}</p>
        <div className="mt-8">
          <a
            href={SOLAS_LETTER_SIGNUP_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "w-full border-[var(--brand-ivory)] bg-[var(--brand-ivory)] text-[var(--brand-pebble)] hover:border-[var(--brand-oat)] hover:bg-[var(--brand-oat)] sm:w-auto")}
          >
            Subscribe to the newsletter <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </>
    );
  }

  return (
    <>
      <p className="review-label rd-label-on-dark">Next table</p>
      <p className="mt-4 font-display text-3xl leading-tight">
        {nextTableEvent.when}, {nextTableEvent.time}
      </p>
      <p className="rd-copy-on-dark mt-3 text-sm leading-6">{nextTableEvent.venue}</p>
      <p className="rd-copy-on-dark mt-4 max-w-sm text-sm leading-7">{nextTableEvent.price}</p>
      <p className="rd-copy-on-dark mt-3 max-w-sm text-sm leading-7">{nextTableEvent.proceeds}</p>
      <p className="rd-copy-on-dark mt-3 max-w-sm text-sm leading-7">{nextTableEvent.welcome}</p>
      <div className="mt-8">
        <a
          href={SOLAS_TABLE_BOOKING_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "lg" }), "w-full border-[var(--brand-ivory)] bg-[var(--brand-ivory)] text-[var(--brand-pebble)] hover:border-[var(--brand-oat)] hover:bg-[var(--brand-oat)] sm:w-auto")}
        >
          Book your place <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
