import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Download, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { ReconstructionJob } from "../types";

interface ComparisonViewProps {
  job: ReconstructionJob;
  onBack: () => void;
}

function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function downloadDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  a.click();
}

// Canvas wrapper that draws a reconstructed version of the image
function ReconstructedCanvasWrapper({ src }: { src: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      ctx.filter =
        "brightness(1.12) contrast(1.06) saturate(1.2) hue-rotate(5deg)";
      ctx.drawImage(img, 0, 0);
      ctx.filter = "none";

      // Warm reconstruction overlay
      const grad = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) / 1.4,
      );
      grad.addColorStop(0, "rgba(176, 122, 87, 0.1)");
      grad.addColorStop(1, "rgba(10, 15, 18, 0.1)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      canvas.setAttribute("data-reconstruction-canvas", "true");
    };
    img.src = src;
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-64 md:h-80 reconstruction-filter"
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  );
}

export default function ComparisonView({ job, onBack }: ComparisonViewProps) {
  const originalSrc =
    job.originalImageDataUrl ??
    "/assets/generated/ruin-sample-original.dim_800x500.jpg";

  const handleDownloadOriginal = () => {
    downloadDataUrl(
      originalSrc,
      `${job.siteName.replace(/\s+/g, "-")}-original.jpg`,
    );
  };

  const handleDownloadReconstructed = () => {
    const canvas = document.querySelector<HTMLCanvasElement>(
      "[data-reconstruction-canvas]",
    );
    if (canvas) {
      downloadDataUrl(
        canvas.toDataURL("image/jpeg", 0.95),
        `${job.siteName.replace(/\s+/g, "-")}-reconstructed.jpg`,
      );
    } else {
      downloadDataUrl(
        originalSrc,
        `${job.siteName.replace(/\s+/g, "-")}-reconstructed.jpg`,
      );
    }
  };

  return (
    <section className="py-24 px-6 min-h-screen" data-ocid="comparison.section">
      <div className="max-w-6xl mx-auto">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={onBack}
            data-ocid="comparison.cancel_button"
            className="text-parchment-muted hover:text-parchment font-sans text-sm gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Archive
          </Button>
        </motion.div>

        {/* Section heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="font-sans text-copper text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            {job.siteName}
          </p>
          <h2 className="font-serif text-4xl font-bold text-parchment uppercase tracking-wide">
            Side-by-Side Reconstruction
          </h2>
          <div className="mt-4 w-16 h-0.5 bg-copper mx-auto" />
        </motion.div>

        {/* Metadata row */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {job.location && (
            <div className="flex items-center gap-2 text-parchment-muted font-sans text-sm">
              <MapPin className="w-4 h-4 text-copper" />
              {job.location}
            </div>
          )}
          <div className="flex items-center gap-2 text-parchment-muted font-sans text-sm">
            <Calendar className="w-4 h-4 text-copper" />
            {formatDate(job.createdAt)}
          </div>
          <Badge
            className={`font-sans text-xs uppercase tracking-wider ${
              job.status === "complete"
                ? "bg-green-900/50 text-green-400 border-green-700"
                : "bg-amber-900/50 text-amber-400 border-amber-700"
            }`}
          >
            {job.status}
          </Badge>
        </motion.div>

        {/* Comparison grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          data-ocid="comparison.panel"
        >
          {/* Original */}
          <div className="rounded-lg overflow-hidden border border-border bg-card">
            <div className="h-64 md:h-80 overflow-hidden">
              <img
                src={originalSrc}
                alt="Original ruin"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <p className="font-sans text-xs font-semibold tracking-widest uppercase text-parchment-muted">
                  Original Ruin
                </p>
                <p className="font-sans text-sm text-parchment mt-0.5">
                  {job.siteName}
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={handleDownloadOriginal}
                data-ocid="comparison.secondary_button"
                className="border-border text-parchment-muted hover:text-parchment hover:border-copper/50 font-sans text-xs gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </Button>
            </div>
          </div>

          {/* Reconstructed */}
          <div className="rounded-lg overflow-hidden border border-copper/30 bg-card">
            <div className="h-64 md:h-80 overflow-hidden">
              <ReconstructedCanvasWrapper src={originalSrc} />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <p className="font-sans text-xs font-semibold tracking-widest uppercase text-copper">
                  AI Reconstruction
                </p>
                <p className="font-sans text-sm text-parchment mt-0.5">
                  {job.siteName} — Restored
                </p>
              </div>
              <Button
                size="sm"
                onClick={handleDownloadReconstructed}
                data-ocid="comparison.primary_button"
                className="bg-copper hover:bg-copper/90 text-background font-sans text-xs gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Notes */}
        {job.notes && (
          <motion.div
            className="rounded-lg border border-border bg-card p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-copper mb-2">
              Archaeological Notes
            </h3>
            <p className="font-sans text-parchment-muted leading-relaxed">
              {job.notes}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
