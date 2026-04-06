import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <button
          type="button"
          className="flex items-center gap-2.5 group"
          onClick={() => onNavigate("home")}
          data-ocid="nav.link"
        >
          <div className="w-8 h-8 rounded bg-copper/20 border border-copper/40 flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="none"
              stroke="oklch(58% 0.1 55)"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <span className="font-serif text-parchment text-lg tracking-wide">
            Arch<span className="text-copper">Aeology</span> AI
          </span>
        </button>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { id: "upload", label: "RECONSTRUCT" },
            { id: "archive", label: "ARCHIVE" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              data-ocid={`nav.${item.id}.link`}
              className={`font-sans text-xs font-semibold tracking-widest uppercase transition-colors ${
                activeSection === item.id
                  ? "text-copper border-b border-copper pb-0.5"
                  : "text-parchment-muted hover:text-parchment"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <Button
          onClick={() => onNavigate("upload")}
          data-ocid="nav.primary_button"
          className="bg-copper hover:bg-copper/90 text-background font-sans text-xs font-semibold tracking-widest uppercase rounded-full px-5"
        >
          START NOW
        </Button>
      </div>
    </header>
  );
}

export type { NavbarProps };
