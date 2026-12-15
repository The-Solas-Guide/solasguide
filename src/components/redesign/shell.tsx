import type { ReactNode } from "react";
import { redesignFontClassName } from "@/components/redesign/fonts";
import { RedesignFooter } from "@/components/redesign/footer";
import { RedesignHeader } from "@/components/redesign/header";
import "./redesign.css";

export function RedesignShell({
  children,
  pairing = "a",
  showChrome = true,
}: {
  children: ReactNode;
  pairing?: "a" | "b" | "c" | "d";
  showChrome?: boolean;
}) {
  return (
    <div className={`solas-redesign ${redesignFontClassName}`} data-pairing={pairing}>
      <a href="#main-content" className="sr-only">
        Skip to main content
      </a>
      {showChrome ? <RedesignHeader /> : null}
      {children}
      {showChrome ? <RedesignFooter /> : null}
    </div>
  );
}
