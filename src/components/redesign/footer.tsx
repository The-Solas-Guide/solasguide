import Link from "next/link";
import { WhatsAppMessage } from "@/components/contact/whatsapp-message";
import { discussProgrammeHref, redesignContact, redesignInstagramHref } from "@/lib/redesign-content";

export function RedesignFooter() {
  return (
    <footer className="rd-footer">
      <div className="rd-frame rd-footer-grid">
        <div>
          <span className="rd-logo-on-dark" role="img" aria-label="The Solas Guide" />
          <p className="rd-body" style={{ marginTop: "1rem", color: "inherit" }}>
            An independent guide to trusted practitioners and thoughtfully designed programmes.
          </p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            <li><Link href="/programmes">Programmes</Link></li>
            <li><Link href="/practitioners">The Guide</Link></li>
            <li><Link href="/membership">Membership</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href={discussProgrammeHref}>Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2>Connect</h2>
          <ul>
            <li>
              <a href={redesignInstagramHref} target="_blank" rel="noopener noreferrer">Instagram</a>
            </li>
            <li>
              <a href={redesignContact.newsletter} target="_blank" rel="noopener noreferrer">Newsletter</a>
            </li>
            <li>
              <a href={`mailto:${redesignContact.email}`}>{redesignContact.email}</a>
            </li>
            <li>
              <a href={redesignContact.call} target="_blank" rel="noopener noreferrer">Book a call</a>
            </li>
            <li>
              <WhatsAppMessage>Message us on WhatsApp</WhatsAppMessage>
            </li>
          </ul>
        </div>
        <div>
          <h2>Legal</h2>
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
