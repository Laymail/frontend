"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAPI } from "@/lib/api";
import { useEffect, useRef } from "react";

interface JobProgressBarProps {
  jobId: string;
  initialState: string;
  initialProcessed: number;
  initialTotal: number;
}

interface JobStatusResponse {
  id: string;
  user_id: string;
  name: string | null;
  state: "queued" | "running" | "completed" | "failed" | "canceled";
  notify_email: string;
  total_count: number;
  processed_count: number;
  valid_count: number;
  unverified_count: number;
  risky_count: number;
  unknown_count: number;
  invalid_count: number;
  created_at: string;
  started_at: string | null;
  finished_at: string | null;
  downloadUrls?: {
    all: string;
    verified: string;
    unverified: string;
    report: string;
  } | null;
}

export function JobProgressBar({
  jobId,
  initialState,
  initialProcessed,
  initialTotal,
}: JobProgressBarProps) {
  const api = useAPI();
  const queryClient = useQueryClient();
  const prevStateRef = useRef(initialState);

  const { data: statusData } = useQuery<JobStatusResponse>({
    queryKey: ["jobStatus", jobId],
    queryFn: async () => {
      console.log("Polling job status:", jobId);
      const result = await api.getJobStatus(jobId);
      console.log("Status data:", result);
      return result;
    },
    enabled: initialState === "running" || initialState === "queued",
    refetchInterval: (query) => {
      const data = query.state.data;
      const shouldRefetch =
        data?.state === "running" || data?.state === "queued";
      console.log("Progress bar refetch check:", {
        state: data?.state,
        shouldRefetch,
        processed_count: data?.processed_count,
        total_count: data?.total_count,
      });
      return shouldRefetch ? 3000 : false;
    },
  });

  const processed = statusData?.processed_count ?? initialProcessed;
  const total = statusData?.total_count ?? initialTotal;
  const state = statusData?.state ?? initialState;
  const progress = total > 0 ? (processed / total) * 100 : 0;

  useEffect(() => {
    if (statusData && prevStateRef.current !== statusData.state) {
      console.log("Job state changed:", {
        from: prevStateRef.current,
        to: statusData.state,
      });

      if (statusData.state === "completed" || statusData.state === "failed") {
        console.log("Job finished, invalidating main job query");
        queryClient.invalidateQueries({ queryKey: ["job", jobId] });
        queryClient.invalidateQueries({ queryKey: ["jobs"] });
      }

      prevStateRef.current = statusData.state;
    }
  }, [statusData, jobId, queryClient]);

  console.log("Progress bar render:", { processed, total, progress, state });

  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Progress</span>
          <span className="text-muted-foreground">
            {processed} / {total}
          </span>
        </div>
        <div className="w-full bg-secondary rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          {state === "queued" ? "Waiting to start..." : "Processing emails..."}
        </p>
      </div>
    </div>
  );
}
