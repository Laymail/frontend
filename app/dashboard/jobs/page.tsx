"use client";

import { useQuery } from "@tanstack/react-query";
import { useAPI } from "@/lib/api";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Clock, CheckCircle, XCircle, Loader2 } from "lucide-react";

export default function JobsPage() {
  const api = useAPI();
  const { data: jobs, isLoading } = useQuery({
    queryKey: ["jobs"],
    queryFn: () => api.getJobs(),
    refetchInterval: (query) => {
      const data = query.state.data;
      const hasRunningJobs = data?.some(
        (job: any) => job.state === "running" || job.state === "queued"
      );
      return hasRunningJobs ? 3000 : false;
    },
  });

  console.log({jobs})

  const getStatusIcon = (state: string) => {
    switch (state) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "failed":
        return <XCircle className="h-5 w-5 text-red-500" />;
      case "running":
        return <Loader2 className="h-5 w-5 text-blue-500 animate-spin" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusText = (state: string) => {
    return state.charAt(0).toUpperCase() + state.slice(1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Verification Jobs</h1>
          <p className="text-muted-foreground mt-1">
            View and manage your email verification jobs
          </p>
        </div>
        <Link href="/dashboard">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : jobs && jobs.length > 0 ? (
        <div className="space-y-4">
          {jobs.map((job: any) => (
            <Link
              key={job.id}
              href={`/dashboard/jobs/${job.id}`}
              className="block"
            >
              <div className="rounded-lg border bg-card p-6 hover:bg-accent transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getStatusIcon(job.state)}
                      <h3 className="font-semibold">
                        {job.name || `Job ${job.id.slice(0, 8)}`}
                      </h3>
                      <span className="text-sm text-muted-foreground">
                        {getStatusText(job.state)}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Total:</span>{" "}
                        <span className="font-medium">{job.total_count}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Processed:</span>{" "}
                        <span className="font-medium">{job.processed_count}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Valid:</span>{" "}
                        <span className="font-medium text-green-600">
                          {job.valid_count}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Invalid:</span>{" "}
                        <span className="font-medium text-red-600">
                          {job.invalid_count}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      Created: {new Date(job.created_at).toLocaleString()}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm">
                    View Details →
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border rounded-lg">
          <Clock className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No jobs yet</h3>
          <p className="text-muted-foreground mb-4">
            Upload a CSV file to start verifying email addresses
          </p>
          <Link href="/dashboard">
            <Button>Upload CSV</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
