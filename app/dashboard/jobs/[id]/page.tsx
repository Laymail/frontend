"use client";

import { useQuery } from "@tanstack/react-query";
import { useAPI } from "@/lib/api";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
  Download,
  Mail,
} from "lucide-react";
import { JobProgressBar } from "@/components/dashboard/JobProgressBar";

export default function JobDetailPage() {
  const params = useParams();
  const jobId = params.id as string;
  const api = useAPI();

  const { data: job, isLoading, error } = useQuery({
    queryKey: ["job", jobId],
    queryFn: async () => {
      console.log("Fetching job details:", jobId);
      const result = await api.getJob(jobId);
      console.log("Job data received:", result);
      return result;
    },
  });

  const { data: statusData } = useQuery({
    queryKey: ["jobStatus", jobId],
    queryFn: async () => {
      const result = await api.getJobStatus(jobId);
      return result;
    },
    enabled: job?.state === "running" || job?.state === "queued",
    refetchInterval: (query) => {
      const data = query.state.data;
      const shouldRefetch = data?.state === "running" || data?.state === "queued";
      return shouldRefetch ? 3000 : false;
    },
  });

  const currentJob = statusData || job;

  const getStatusIcon = (state: string) => {
    switch (state) {
      case "completed":
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case "failed":
        return <XCircle className="h-6 w-6 text-red-500" />;
      case "running":
        return <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />;
      default:
        return <Clock className="h-6 w-6 text-gray-500" />;
    }
  };

  const getStatusText = (state: string) => {
    return state.charAt(0).toUpperCase() + state.slice(1);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <XCircle className="mx-auto h-12 w-12 text-red-500 mb-4" />
        <h3 className="text-lg font-semibold mb-2">Error loading job</h3>
        <p className="text-muted-foreground mb-4">{(error as Error).message}</p>
        <Link href="/dashboard/jobs">
          <Button>Back to Jobs</Button>
        </Link>
      </div>
    );
  }

  if (!job || !jobId) {
    return (
      <div className="text-center py-12">
        <XCircle className="mx-auto h-12 w-12 text-red-500 mb-4" />
        <h3 className="text-lg font-semibold mb-2">Job not found</h3>
        <Link href="/dashboard/jobs">
          <Button>Back to Jobs</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {getStatusIcon(currentJob.state)}
          <div>
            <h1 className="text-3xl font-bold">
              {currentJob.name || `Job ${currentJob.id.slice(0, 8)}`}
            </h1>
            <p className="text-muted-foreground mt-1">
              {getStatusText(currentJob.state)}
            </p>
          </div>
        </div>
        <Link href="/dashboard/jobs">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Jobs
          </Button>
        </Link>
      </div>

      {(currentJob.state === "running" || currentJob.state === "queued") && (
        <JobProgressBar
          jobId={jobId}
          initialState={currentJob.state}
          initialProcessed={currentJob.processed_count}
          initialTotal={currentJob.total_count}
        />
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border bg-card p-6">
          <h3 className="font-semibold mb-4">Job Information</h3>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Job ID:</dt>
              <dd className="font-mono">{currentJob.jobId.slice(0, 12)}...</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Created:</dt>
              <dd>{new Date(currentJob.createdAt).toLocaleString()}</dd>
            </div>
            {currentJob.started_at && (
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Started:</dt>
                <dd>{new Date(currentJob.startedAt).toLocaleString()}</dd>
              </div>
            )}
            {currentJob.finished_at && (
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Finished:</dt>
                <dd>{new Date(currentJob.finishedAt).toLocaleString()}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Notification Email:</dt>
              <dd className="flex items-center gap-1">
                <Mail className="h-3 w-3" />
                {currentJob.notifyEmail}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <h3 className="font-semibold mb-4">Results</h3>
          <dl className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b">
              <dt className="text-muted-foreground text-sm">Total Emails:</dt>
              <dd className="text-2xl font-bold">{currentJob.totalCount}</dd>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-xs text-muted-foreground mb-1">Valid</dt>
                <dd className="text-2xl font-semibold text-green-600">
                  {currentJob.validCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground mb-1">Invalid</dt>
                <dd className="text-2xl font-semibold text-red-600">
                  {currentJob.invalidCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground mb-1">Risky</dt>
                <dd className="text-2xl font-semibold text-yellow-600">
                  {currentJob.riskyCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground mb-1">Unknown</dt>
                <dd className="text-2xl font-semibold text-gray-600">
                  {currentJob.unknownCount}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </div>

      {currentJob.state === "completed" && (
        <div className="rounded-lg border bg-card p-6">
          <h3 className="font-semibold mb-4">Download Results</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Download the verification results in CSV format. Download links are
            valid for 7 days. You'll also receive an email with these links.
          </p>
          {currentJob.downloadUrls ? (
            <div className="flex flex-wrap gap-3">
              <a href={currentJob.downloadUrls.all} download>
                <Button>
                  <Download className="mr-2 h-4 w-4" />
                  Download All Results
                </Button>
              </a>
              <a href={currentJob.downloadUrls.verified} download>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Valid Only
                </Button>
              </a>
              <a href={currentJob.downloadUrls.unverified} download>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Invalid Only
                </Button>
              </a>
              <a href={currentJob.downloadUrls.report} download>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  JSON Report
                </Button>
              </a>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Download links are being generated...
            </p>
          )}
        </div>
      )}

      {currentJob.state === "failed" && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-6">
          <h3 className="font-semibold text-red-900 mb-2">Job Failed</h3>
          <p className="text-sm text-red-700">
            This job encountered an error during processing. Please try again or
            contact support if the problem persists.
          </p>
        </div>
      )}
    </div>
  );
}
