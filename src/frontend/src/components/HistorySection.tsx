import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin } from "lucide-react";
import { motion } from "motion/react";
import type { ReconstructionJob } from "../types";

const SAMPLE_JOBS: ReconstructionJob[] = [
  {
    id: "sample-1",
    siteName: "Parthenon, Athens",
    location: "Athens, Greece",
    notes: "Classical Greek temple dedicated to Athena, built 447–432 BC.",
    originalHash:
      "sha256:0000000000000000000000000000000000000000000000000000000000000001",
    reconstructedHash:
      "sha256:0000000000000000000000000000000000000000000000000000000000000001",
    status: "complete",
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
    originalImageDataUrl: "/assets/generated/archive-parthenon.dim_400x280.jpg",
  },
  {
    id: "sample-2",
    siteName: "Roman Forum",
    location: "Rome, Italy",
    notes:
      "Center of ancient Roman public life, forum with temples and basilicas.",
    originalHash:
      "sha256:0000000000000000000000000000000000000000000000000000000000000002",
    reconstructedHash:
      "sha256:0000000000000000000000000000000000000000000000000000000000000002",
    status: "complete",
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
    originalImageDataUrl:
      "/assets/generated/archive-roman-forum.dim_400x280.jpg",
  },
  {
    id: "sample-3",
    siteName: "Chichen Itza",
    location: "Yucatan, Mexico",
    notes:
      "Mayan city and UNESCO World Heritage Site. El Castillo pyramid site.",
    originalHash:
      "sha256:0000000000000000000000000000000000000000000000000000000000000003",
    reconstructedHash:
      "sha256:0000000000000000000000000000000000000000000000000000000000000003",
    status: "complete",
    createdAt: Date.now() - 9 * 24 * 60 * 60 * 1000,
    originalImageDataUrl:
      "/assets/generated/archive-mayan-temple.dim_400x280.jpg",
  },
];

const STATUS_STYLES: Record<ReconstructionJob["status"], string> = {
  complete: "bg-green-900/50 text-green-400 border-green-700",
  processing: "bg-blue-900/50 text-blue-400 border-blue-700",
  pending: "bg-amber-900/50 text-amber-400 border-amber-700",
  failed: "bg-red-900/50 text-red-400 border-red-700",
};

function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function JobCard({
  job,
  index,
  onClick,
}: {
  job: ReconstructionJob;
  index: number;
  onClick: (job: ReconstructionJob) => void;
}) {
  const imgSrc =
    job.originalImageDataUrl ??
    "/assets/generated/ruin-sample-original.dim_800x500.jpg";

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={() => onClick(job)}
      data-ocid={`archive.item.${index + 1}`}
      className="text-left rounded-lg overflow-hidden border border-border bg-card hover:border-copper/50 transition-all group w-full"
    >
      <div className="relative overflow-hidden h-44">
        <img
          src={imgSrc}
          alt={job.siteName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="absolute top-3 right-3">
          <Badge
            className={`font-sans text-xs uppercase tracking-wider ${STATUS_STYLES[job.status]}`}
          >
            {job.status}
          </Badge>
        </div>
      </div>
      <div className="p-4 space-y-2">
        <h3 className="font-serif text-parchment font-semibold group-hover:text-copper transition-colors">
          {job.siteName}
        </h3>
        {job.location && (
          <div className="flex items-center gap-1.5 text-parchment-muted">
            <MapPin className="w-3.5 h-3.5 text-copper/70" />
            <span className="font-sans text-xs">{job.location}</span>
          </div>
        )}
        <div className="flex items-center gap-1.5 text-parchment-muted">
          <Calendar className="w-3.5 h-3.5 text-copper/70" />
          <span className="font-sans text-xs">{formatDate(job.createdAt)}</span>
        </div>
      </div>
    </motion.button>
  );
}

interface HistorySectionProps {
  userJobs: ReconstructionJob[];
  onViewJob: (job: ReconstructionJob) => void;
}

export default function HistorySection({
  userJobs,
  onViewJob,
}: HistorySectionProps) {
  const allJobs = [
    ...userJobs.filter((j) => j.status === "complete"),
    ...SAMPLE_JOBS,
  ];

  return (
    <section
      id="archive"
      className="py-24 px-6 bg-surface-dark"
      data-ocid="archive.section"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-sans text-copper text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            Project History
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-parchment uppercase tracking-wide">
            Reconstructions Archive
          </h2>
          <div className="mt-4 w-16 h-0.5 bg-copper mx-auto" />
          <p className="font-sans text-parchment-muted mt-4 text-sm">
            {allJobs.length} site{allJobs.length !== 1 ? "s" : ""} reconstructed
          </p>
        </motion.div>

        {allJobs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
            data-ocid="archive.empty_state"
          >
            <Clock className="w-12 h-12 text-copper/30 mx-auto mb-4" />
            <p className="font-serif text-parchment-muted text-xl">
              No reconstructions yet
            </p>
            <p className="font-sans text-parchment-muted/60 text-sm mt-2">
              Upload your first ruin image to begin.
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allJobs.map((job, index) => (
              <JobCard
                key={job.id}
                job={job}
                index={index}
                onClick={onViewJob}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
