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
        <p className="review-label text-background/55">Next table</p>
        <h3 className="mt-4 font-display text-3xl leading-tight">{nextTableComingSoonTitle}</h3>
        <p className="mt-4 max-w-sm text-sm leading-7 text-background/85">{nextTableComingSoonDetail}</p>
        <div className="mt-8">
          <a
            href={SOLAS_LETTER_SIGNUP_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "w-full border-background bg-background text-foreground hover:bg-background/85 sm:w-auto")}
          >
            Subscribe to the newsletter <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </>
    );
  }

  return (
    <>
      <p className="review-label text-background/55">Next table</p>
      <p className="mt-4 font-display text-3xl leading-tight">
        {nextTableEvent.when}, {nextTableEvent.time}
      </p>
      <p className="mt-3 text-sm leading-6 text-background/75">{nextTableEvent.venue}</p>
      <p className="mt-4 max-w-sm text-sm leading-7 text-background/85">{nextTableEvent.price}</p>
      <p className="mt-3 max-w-sm text-sm leading-7 text-background/85">{nextTableEvent.proceeds}</p>
      <p className="mt-3 max-w-sm text-sm leading-7 text-background/85">{nextTableEvent.welcome}</p>
      <div className="mt-8">
        <a
          href={SOLAS_TABLE_BOOKING_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "lg" }), "w-full border-background bg-background text-foreground hover:bg-background/85 sm:w-auto")}
        >
          Book your place <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
