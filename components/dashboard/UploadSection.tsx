"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAPI } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Upload, FileText, X } from "lucide-react";
import { toast } from "sonner";

export function UploadSection() {
  const [file, setFile] = useState<File | null>(null);
  const [jobName, setJobName] = useState("");
  const [notifyEmail, setNotifyEmail] = useState("");
  const api = useAPI();
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: async () => {
      if (!file) throw new Error("No file selected");
      if (!notifyEmail) throw new Error("Notification email required");

      const formData = new FormData();
      formData.append("file", file);
      if (jobName) formData.append("jobName", jobName);
      formData.append("notifyEmail", notifyEmail);

      return api.createJob(formData);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      queryClient.invalidateQueries({ queryKey: ["user"] });
      setFile(null);
      setJobName("");
      setNotifyEmail("");
      toast.success("Job created successfully!", {
        description: "You'll receive an email when verification is complete.",
      });
    },
    onError: (error: Error) => {
      toast.error("Upload failed", {
        description: error.message,
      });
    },
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles[0]) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "text/csv": [".csv"] },
    maxFiles: 1,
  });

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Job Name (Optional)
        </label>
        <input
          type="text"
          value={jobName}
          onChange={(e) => setJobName(e.target.value)}
          placeholder="e.g., Marketing Campaign Q1"
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Notification Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          value={notifyEmail}
          onChange={(e) => setNotifyEmail(e.target.value)}
          placeholder="you@example.com"
          required
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          You'll receive an email when verification is complete
        </p>
      </div>

      <div
        {...getRootProps()}
        className={`cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-muted-foreground/25 hover:border-primary"
        }`}
      >
        <input {...getInputProps()} />
        {file ? (
          <div className="flex items-center justify-center gap-2">
            <FileText className="h-8 w-8 text-primary" />
            <span className="font-medium">{file.name}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
              }}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="space-y-2">
            <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="text-sm font-medium">
              {isDragActive
                ? "Drop your CSV file here"
                : "Drag & drop your CSV file here"}
            </p>
            <p className="text-xs text-muted-foreground">
              or click to browse files
            </p>
          </div>
        )}
      </div>

      <Button
        onClick={() => uploadMutation.mutate()}
        disabled={!file || !notifyEmail || uploadMutation.isPending}
        className="w-full"
      >
        {uploadMutation.isPending ? "Uploading..." : "Start Verification"}
      </Button>

      {uploadMutation.isError && (
        <p className="text-sm text-red-500">
          {uploadMutation.error?.message || "Upload failed"}
        </p>
      )}
    </div>
  );
}
