import { Toaster } from "@/components/ui/sonner";
import { useCallback, useState } from "react";
import ComparisonView from "./components/ComparisonView";
import HeroSection from "./components/HeroSection";
import HistorySection from "./components/HistorySection";
import MethodologySection from "./components/MethodologySection";
import Navbar from "./components/Navbar";
import UploadSection from "./components/UploadSection";
import { useJobs } from "./hooks/useJobs";
import type { ReconstructionJob } from "./types";

export default function App() {
  const { jobs, addJob, updateJob } = useJobs();
  const [selectedJob, setSelectedJob] = useState<ReconstructionJob | null>(
    null,
  );
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = useCallback((id: string) => {
    setActiveSection(id);
    setSelectedJob(null);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  }, []);

  const handleJobCreated = useCallback(
    (job: ReconstructionJob) => {
      const existing = jobs.find((j) => j.id === job.id);
      if (existing) {
        updateJob(job.id, job);
      } else {
        addJob(job);
      }
    },
    [jobs, addJob, updateJob],
  );

  const handleViewResult = useCallback((job: ReconstructionJob) => {
    setSelectedJob(job);
    setActiveSection("comparison");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleViewJob = useCallback(
    (job: ReconstructionJob) => {
      const latest = jobs.find((j) => j.id === job.id) ?? job;
      setSelectedJob(latest);
      setActiveSection("comparison");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [jobs],
  );

  const handleBack = useCallback(() => {
    setSelectedJob(null);
    setActiveSection("archive");
    setTimeout(() => {
      document
        .getElementById("archive")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        {selectedJob ? (
          <div className="pt-16">
            <ComparisonView job={selectedJob} onBack={handleBack} />
          </div>
        ) : (
          <>
            <HeroSection
              onStartReconstructing={() => scrollToSection("upload")}
            />

            <div id="upload">
              <UploadSection
                onJobCreated={handleJobCreated}
                onViewResult={handleViewResult}
              />
            </div>

            <HistorySection userJobs={jobs} onViewJob={handleViewJob} />

            <MethodologySection />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-border bg-surface-dark">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 rounded bg-copper/20 border border-copper/40 flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5"
                fill="none"
                stroke="oklch(58% 0.1 55)"
                strokeWidth="2"
                aria-hidden="true"
              >
                <title>ArchAeology AI</title>
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <span className="font-serif text-parchment text-sm">
              Arch<span className="text-copper">Aeology</span> AI
            </span>
          </div>
          <div className="flex justify-center gap-6 mb-5">
            {[
              { label: "Reconstruct", id: "upload" },
              { label: "Archive", id: "archive" },
              { label: "Methodology", id: "methodology" },
            ].map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                data-ocid={`footer.${link.id}.link`}
                className="font-sans text-xs text-parchment-muted hover:text-copper transition-colors uppercase tracking-wider"
              >
                {link.label}
              </button>
            ))}
          </div>
          <p className="font-sans text-xs text-parchment-muted/50">
            © {currentYear}. Built with <span className="text-copper">♥</span>{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-copper transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      <Toaster richColors position="bottom-right" />
    </div>
  );
}
