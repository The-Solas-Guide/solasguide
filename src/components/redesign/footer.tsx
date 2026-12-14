import Image from "next/image";
import Link from "next/link";
import { WhatsAppMessage } from "@/components/contact/whatsapp-message";
import { discussProgrammeHref, programmeLinks, redesignContact, redesignInstagramHref } from "@/lib/redesign-content";

export function RedesignFooter() {
  return (
    <footer className="rd-footer">
      <div className="rd-frame rd-footer-grid">
        <div>
          <Image
            src="/brand/solas-logo-4-pebble.png"
            alt="The Solas Guide"
            width={1600}
            height={606}
            className="rd-logo brightness-0 invert"
          />
          <p className="rd-body" style={{ marginTop: "1rem", color: "inherit" }}>
            An independent guide to trusted practitioners and thoughtfully designed programmes.
          </p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            {programmeLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href === "/programmes" ? "/programmes" : link.href}>
                  {link.label === "Overview" ? "Programmes" : link.label === "Retreat organisers & travel partners" ? "Retreat organisers" : link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/practitioners">The Guide</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>The Solas Guide</h2>
          <ul>
            <li><Link href="/membership">Membership</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/about#standards">Editorial standards</Link></li>
            <li><Link href={discussProgrammeHref}>Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2>Connect</h2>
          <ul>
            <li>
              <a href={redesignInstagramHref} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href={redesignContact.newsletter} target="_blank" rel="noopener noreferrer">
                Newsletter
              </a>
            </li>
            <li>
              <a href={`mailto:${redesignContact.email}`}>{redesignContact.email}</a>
            </li>
            <li>
              <a href={redesignContact.call} target="_blank" rel="noopener noreferrer">
                Book a call
              </a>
            </li>
            <li>
              <WhatsAppMessage>Message us on WhatsApp</WhatsAppMessage>
            </li>
          </ul>
          <h2 style={{ marginTop: "1.5rem" }}>Legal</h2>
          <ul>
            <li><Link href="/privacy">Privacy policy</Link></li>
            <li><Link href="/terms">Website terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="rd-frame rd-footer-meta">
        <p style={{ margin: 0 }}>Bali · Southeast Asia</p>
      </div>
    </footer>
  );
}
