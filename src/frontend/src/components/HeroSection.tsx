import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onStartReconstructing: () => void;
}

export default function HeroSection({
  onStartReconstructing,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-ruins-bg.dim_1920x1080.jpg')",
        }}
      />
      {/* Dark vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="font-sans text-copper text-xs font-semibold tracking-[0.3em] uppercase mb-4">
            AI-Powered Archaeological Visualization
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-parchment leading-tight mb-6">
            Reconstruct
            <br />
            <span className="text-copper italic">History</span>
          </h1>
          <p className="font-sans text-parchment-muted text-lg md:text-xl leading-relaxed max-w-xl mb-10">
            Upload ruin images and witness AI breathe life back into ancient
            structures. Digital archaeology at the intersection of history and
            technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={onStartReconstructing}
              data-ocid="hero.primary_button"
              className="bg-copper hover:bg-copper/90 text-background font-sans text-sm font-semibold tracking-widest uppercase rounded-full px-8 py-3 h-auto transition-all hover:shadow-copper"
            >
              START RECONSTRUCTING
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                document
                  .getElementById("archive")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              data-ocid="hero.secondary_button"
              className="border-border text-parchment-muted hover:text-parchment hover:border-copper/50 font-sans text-sm font-semibold tracking-widest uppercase rounded-full px-8 py-3 h-auto bg-transparent"
            >
              VIEW ARCHIVE
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="font-sans text-xs text-parchment-muted tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <ChevronDown className="w-5 h-5 text-copper" />
        </motion.div>
      </motion.div>
    </section>
  );
}
