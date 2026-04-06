import { useCallback, useEffect, useState } from "react";
import type { ReconstructionJob } from "../types";

const STORAGE_KEY = "ruin-jobs";

function loadJobsFromStorage(): ReconstructionJob[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ReconstructionJob[];
  } catch {
    return [];
  }
}

function saveJobsToStorage(jobs: ReconstructionJob[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  } catch {
    // ignore storage errors
  }
}

export function useJobs() {
  const [jobs, setJobs] = useState<ReconstructionJob[]>(() =>
    loadJobsFromStorage(),
  );

  useEffect(() => {
    saveJobsToStorage(jobs);
  }, [jobs]);

  const addJob = useCallback((job: ReconstructionJob) => {
    setJobs((prev) => [job, ...prev]);
  }, []);

  const updateJob = useCallback(
    (id: string, updates: Partial<ReconstructionJob>) => {
      setJobs((prev) =>
        prev.map((j) => (j.id === id ? { ...j, ...updates } : j)),
      );
    },
    [],
  );

  const deleteJob = useCallback((id: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
  }, []);

  const getJob = useCallback(
    (id: string) => jobs.find((j) => j.id === id) ?? null,
    [jobs],
  );

  return { jobs, addJob, updateJob, deleteJob, getJob };
}
