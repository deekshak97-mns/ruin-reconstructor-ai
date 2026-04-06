import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { ImageIcon, Loader2, Upload, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import type { ReconstructionJob } from "../types";

const PROCESSING_STEPS = [
  { label: "Analyzing structural remains...", duration: 800 },
  { label: "Identifying architectural patterns...", duration: 900 },
  { label: "Cross-referencing historical records...", duration: 700 },
  { label: "Generating AI reconstruction...", duration: 1200 },
  { label: "Applying historical context...", duration: 800 },
  { label: "Finalizing digital model...", duration: 600 },
];

interface UploadSectionProps {
  onJobCreated: (job: ReconstructionJob) => void;
  onViewResult: (job: ReconstructionJob) => void;
}

export default function UploadSection({
  onJobCreated,
  onViewResult,
}: UploadSectionProps) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [siteName, setSiteName] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [currentStepLabel, setCurrentStepLabel] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((f: File) => {
    if (!f.type.match(/^image\/(jpeg|jpg|png|webp)$/)) {
      toast.error("Please upload a JPG, PNG, or WEBP image.");
      return;
    }
    if (f.size > 20 * 1024 * 1024) {
      toast.error("File must be under 20MB.");
      return;
    }
    setFile(f);
    const url = URL.createObjectURL(f);
    setPreviewUrl(url);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) handleFile(dropped);
    },
    [handleFile],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => setIsDragging(false), []);

  const clearFile = useCallback(() => {
    setFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
  }, [previewUrl]);

  const simulateReconstruction = async (
    job: ReconstructionJob,
    imageDataUrl: string,
  ) => {
    setIsProcessing(true);
    setProcessingProgress(0);

    const totalDuration = PROCESSING_STEPS.reduce(
      (acc, s) => acc + s.duration,
      0,
    );
    let elapsed = 0;

    for (let i = 0; i < PROCESSING_STEPS.length; i++) {
      const step = PROCESSING_STEPS[i];
      setProcessingStep(i);
      setCurrentStepLabel(step.label);
      await new Promise((res) => setTimeout(res, step.duration));
      elapsed += step.duration;
      setProcessingProgress(Math.round((elapsed / totalDuration) * 100));
    }

    const completedJob: ReconstructionJob = {
      ...job,
      reconstructedHash: job.originalHash,
      status: "complete",
      originalImageDataUrl: imageDataUrl,
    };

    onJobCreated(completedJob);
    setIsProcessing(false);
    setProcessingProgress(0);
    setProcessingStep(0);
    toast.success("Reconstruction complete!");
    onViewResult(completedJob);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please select an image to upload.");
      return;
    }
    if (!siteName.trim()) {
      toast.error("Please enter a site name.");
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const imageDataUrl = reader.result as string;

      const job: ReconstructionJob = {
        id: `job-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        siteName: siteName.trim(),
        location: location.trim(),
        notes: notes.trim(),
        originalHash:
          `sha256:demo${Math.random().toString(36).slice(2)}`.padEnd(71, "0"),
        reconstructedHash: null,
        status: "processing",
        createdAt: Date.now(),
        aiPrompt:
          "Ancient architecture fully restored, photorealistic, architectural reconstruction",
        originalImageDataUrl: imageDataUrl,
      };

      await simulateReconstruction(job, imageDataUrl);

      setSiteName("");
      setLocation("");
      setNotes("");
      clearFile();
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="upload" className="py-24 px-6" data-ocid="upload.section">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-sans text-copper text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            Digital Archaeology
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-parchment uppercase tracking-wide">
            Upload & Reconstruct
          </h2>
          <div className="mt-4 w-16 h-0.5 bg-copper mx-auto" />
        </motion.div>

        {/* Demo mode banner */}
        <div className="mb-8 p-3 rounded border border-copper/30 bg-copper/5 text-center">
          <p className="font-sans text-xs text-parchment-muted">
            <span className="text-copper font-semibold">Demo Mode</span> — AI
            simulation active. Connect a Hugging Face API key for full AI
            reconstruction.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Dropzone */}
          <label
            htmlFor="fileUploadInput"
            className={`relative rounded-lg border-2 border-dashed transition-all cursor-pointer block ${
              isDragging
                ? "border-copper bg-copper/10"
                : "border-border hover:border-copper/50 bg-card"
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            data-ocid="upload.dropzone"
          >
            <AnimatePresence mode="wait">
              {file && previewUrl ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative"
                >
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent rounded-lg" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-copper" />
                      <span className="font-sans text-sm text-parchment truncate max-w-xs">
                        {file.name}
                      </span>
                      <span className="font-sans text-xs text-parchment-muted">
                        ({(file.size / 1024 / 1024).toFixed(2)} MB)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        clearFile();
                      }}
                      className="p-1.5 rounded-full bg-background/60 hover:bg-background/80 text-parchment-muted hover:text-parchment transition-colors"
                      data-ocid="upload.close_button"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-16 px-8 text-center"
                >
                  <div className="w-16 h-16 rounded-full border border-border bg-surface-medium flex items-center justify-center mb-5">
                    <Upload className="w-7 h-7 text-copper" />
                  </div>
                  <p className="font-sans text-parchment font-medium mb-2">
                    Drag & Drop your ruin image here
                  </p>
                  <p className="font-sans text-parchment-muted text-sm mb-4">
                    or click to browse
                  </p>
                  <p className="font-sans text-xs text-parchment-muted/60">
                    Supported: JPG, PNG, WEBP · Max size: 20MB
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </label>

          <input
            ref={fileInputRef}
            id="fileUploadInput"
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            className="hidden"
            onChange={(e) =>
              e.target.files?.[0] && handleFile(e.target.files[0])
            }
            data-ocid="upload.upload_button"
          />

          {/* Form fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label
                htmlFor="siteName"
                className="font-sans text-xs font-semibold tracking-widest uppercase text-parchment-muted"
              >
                Site Name *
              </Label>
              <Input
                id="siteName"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                placeholder="e.g. Parthenon, Athens"
                className="bg-card border-border focus:border-copper text-parchment placeholder:text-parchment-muted/50 font-sans"
                required
                data-ocid="upload.input"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="location"
                className="font-sans text-xs font-semibold tracking-widest uppercase text-parchment-muted"
              >
                Location
              </Label>
              <Input
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Athens, Greece"
                className="bg-card border-border focus:border-copper text-parchment placeholder:text-parchment-muted/50 font-sans"
                data-ocid="upload.input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="notes"
              className="font-sans text-xs font-semibold tracking-widest uppercase text-parchment-muted"
            >
              Archaeological Notes
            </Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe the site, known history, architectural period..."
              className="bg-card border-border focus:border-copper text-parchment placeholder:text-parchment-muted/50 font-sans resize-none h-24"
              data-ocid="upload.textarea"
            />
          </div>

          {/* Processing state */}
          <AnimatePresence>
            {isProcessing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="rounded-lg border border-copper/30 bg-copper/5 p-6 space-y-4"
                data-ocid="upload.loading_state"
              >
                <div className="flex items-center gap-3">
                  <Loader2 className="w-5 h-5 text-copper animate-spin" />
                  <span className="font-sans text-sm text-parchment font-medium">
                    {currentStepLabel}
                  </span>
                </div>
                <Progress
                  value={processingProgress}
                  className="h-1.5 bg-surface-medium [&>div]:bg-copper"
                />
                <div className="flex justify-between font-sans text-xs text-parchment-muted">
                  <span>
                    Step {processingStep + 1} of {PROCESSING_STEPS.length}
                  </span>
                  <span>{processingProgress}%</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Button
            type="submit"
            disabled={isProcessing || !file}
            data-ocid="upload.submit_button"
            className="w-full bg-copper hover:bg-copper/90 text-background font-sans text-sm font-semibold tracking-widest uppercase rounded-full h-12 transition-all disabled:opacity-50"
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing...
              </span>
            ) : (
              "RECONSTRUCT NOW"
            )}
          </Button>
        </form>
      </div>
    </section>
  );
}
