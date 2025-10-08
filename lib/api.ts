import { useAuth } from "@clerk/nextjs";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface User {
  id: string;
  email: string;
  name: string | null;
  plan: "free" | "starter" | "pro" | "enterprise";
  credits: number;
  appsumo_credits: number;
  appsumo_credits_limit: number;
  appsumo_codes_count: number;
  subscription_status: string | null;
  created_at: string;
}

export interface CreditTransaction {
  id: string;
  user_id: string;
  amount: number;
  type: "credit" | "debit";
  description: string;
  job_id: string | null;
  created_at: string;
}

export interface Job {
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
  download_urls?: {
    all: string;
    verified: string;
    unverified: string;
    report: string;
  };
}

export interface PaymentOrder {
  paymentId: string;
  orderId: string;
  approveLink: string;
}

export interface Subscription {
  subscriptionId: string;
  paypalSubscriptionId: string;
  approveLink: string;
}

export const useAPI = () => {
  const { getToken } = useAuth();

  const api = async <T = any>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> => {
    const token = await getToken();

    const res = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options?.headers,
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({ error: "Request failed" }));
      throw new Error(error.error || `Request failed: ${res.statusText}`);
    }

    return res.json();
  };

  const apiFormData = async <T = any>(
    endpoint: string,
    formData: FormData
  ): Promise<T> => {
    const token = await getToken();

    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({ error: "Upload failed" }));
      throw new Error(error.error || `Upload failed: ${res.statusText}`);
    }

    return res.json();
  };

  return {
    getCurrentUser: () => api<User>("/api/v1/users/me"),

    updateUser: (data: { name: string }) =>
      api<User>("/api/v1/users/me", {
        method: "PATCH",
        body: JSON.stringify(data),
      }),

    getCredits: () =>
      api<{ current: number; history: CreditTransaction[] }>(
        "/api/v1/users/me/credits"
      ),

    createJob: (formData: FormData) =>
      apiFormData<{ jobId: string; id?: string }>("/api/v1/jobs/upload", formData),

    getJobs: () => api<Job[]>("/api/v1/jobs"),

    getJob: (jobId: string) => api<Job>(`/api/v1/jobs/${jobId}`),

    getJobStatus: (jobId: string) => api<Job>(`/api/v1/jobs/${jobId}/status`),

    createPaymentOrder: (data: {
      amount: number;
      currency?: string;
      credits: number;
    }) =>
      api<PaymentOrder>("/api/v1/payments/orders", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    capturePayment: (orderId: string) =>
      api(`/api/v1/payments/orders/${orderId}/capture`, {
        method: "POST",
      }),

    createSubscription: (planId: string) =>
      api<Subscription>("/api/v1/payments/subscriptions", {
        method: "POST",
        body: JSON.stringify({ planId }),
      }),

    getCurrentSubscription: () =>
      api("/api/v1/payments/subscriptions/current"),

    getPaymentHistory: () => api("/api/v1/payments/history"),
  };
};
