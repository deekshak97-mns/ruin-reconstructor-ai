export interface ReconstructionJob {
  id: string;
  siteName: string;
  location: string;
  notes: string;
  originalHash: string;
  reconstructedHash: string | null;
  status: "pending" | "processing" | "complete" | "failed";
  createdAt: number;
  aiPrompt?: string;
  originalImageDataUrl?: string; // For demo: store image as data URL
  error?: string;
}

export type ActiveView = "home" | "upload" | "archive" | "comparison";

export interface ProcessingStep {
  label: string;
  duration: number;
}
