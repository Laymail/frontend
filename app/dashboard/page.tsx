"use client";

import { useQuery } from "@tanstack/react-query";
import { useAPI } from "@/lib/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCredits } from "@/lib/utils";
import { Upload, FileText, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import { UploadSection } from "@/components/dashboard/UploadSection";

export default function DashboardPage() {
  const api = useAPI();

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["user"],
    queryFn: () => api.getCurrentUser(),
  });

  const { data: jobs, isLoading: jobsLoading } = useQuery({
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

  const recentJobs = jobs?.slice(0, 5) || [];
  const completedJobs = jobs?.filter((j) => j.state === "completed") || [];
  const totalProcessed = completedJobs.reduce(
    (sum, job) => sum + job.processed_count,
    0
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's your account overview.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Total Available Credits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {userLoading ? "..." : formatCredits((user?.credits || 0) + (user?.appsumo_credits || 0))}
            </div>
            <div className="mt-3 space-y-1">
              {(user?.appsumo_credits ?? 0) > 0 && (
                <p className="text-xs text-muted-foreground">
                  AppSumo: {formatCredits(user?.appsumo_credits ?? 0)} (resets monthly)
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                Purchased: {formatCredits(user?.credits || 0)}
              </p>
            </div>
            <Link href="/dashboard/pricing">
              <Button variant="link" className="mt-2 h-auto p-0 text-xs">
                Buy more credits →
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {jobsLoading ? "..." : jobs?.length || 0}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {completedJobs.length} completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Emails Verified
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {jobsLoading ? "..." : formatCredits(totalProcessed)}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload New Job</CardTitle>
          <CardDescription>
            Upload a CSV file with email addresses to verify
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UploadSection />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Jobs</CardTitle>
          <CardDescription>Your latest verification jobs</CardDescription>
        </CardHeader>
        <CardContent>
          {jobsLoading ? (
            <p className="text-sm text-muted-foreground">Loading...</p>
          ) : recentJobs.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No jobs yet. Upload a CSV to get started!
            </p>
          ) : (
            <div className="space-y-4">
              {recentJobs.map((job) => (
                <Link
                  key={job.id}
                  href={`/dashboard/jobs/${job.id}`}
                  className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50"
                >
                  <div className="flex items-center gap-4">
                    <FileText className="h-8 w-8 text-muted-foreground" />
                    <div>
                      <p className="font-medium">
                        {job.name || `Job ${job.id.slice(0, 8)}`}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {job.total_count} emails •{" "}
                        {job.state === "completed" &&
                          `${job.valid_count} valid`}
                        {job.state === "running" &&
                          `${job.processed_count}/${job.total_count} processed`}
                        {job.state === "queued" && "Queued"}
                      </p>
                    </div>
                  </div>
                  <div>
                    {job.state === "completed" && (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    )}
                    {job.state === "running" && (
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                    )}
                    {job.state === "failed" && (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                  </div>
                </Link>
              ))}
              {jobs && jobs.length > 5 && (
                <Link href="/dashboard/jobs">
                  <Button variant="outline" className="w-full">
                    View All Jobs
                  </Button>
                </Link>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
