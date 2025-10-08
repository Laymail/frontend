"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAPI } from "@/lib/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2, Gift } from "lucide-react";

export default function AppSumoRedeemPage() {
  const api = useAPI();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [code, setCode] = useState("");

  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: () => api.getCurrentUser(),
  });

  const { data: appsumoStatus } = useQuery({
    queryKey: ["appsumo-status", user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/appsumo/status/${user.id}`
      );
      if (!response.ok) throw new Error("Failed to fetch AppSumo status");
      return response.json();
    },
    enabled: !!user?.id,
  });

  const redeemMutation = useMutation({
    mutationFn: async (codeToRedeem: string) => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/appsumo/redeem`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: codeToRedeem, userId: user?.id }),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to redeem code");
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Code Redeemed Successfully!",
        description: `You now have ${data.creditsPerMonth.toLocaleString()} credits per month.`,
      });
      setCode("");
      queryClient.invalidateQueries({ queryKey: ["user"] });
      queryClient.invalidateQueries({ queryKey: ["appsumo-status"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Redemption Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleRedeem = () => {
    if (!code.trim()) {
      toast({
        title: "Invalid Code",
        description: "Please enter a valid AppSumo code",
        variant: "destructive",
      });
      return;
    }
    redeemMutation.mutate(code.trim());
  };

  const tierInfo = [
    { codes: 1, credits: 1000, price: 19 },
    { codes: 2, credits: 10000, price: 49 },
    { codes: 3, credits: 50000, price: 99 },
    { codes: 4, credits: 100000, price: 149 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">AppSumo Redemption</h1>
        <p className="text-muted-foreground">
          Redeem your AppSumo lifetime deal codes
        </p>
      </div>

      {appsumoStatus && appsumoStatus.codesCount > 0 && (
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-700">
              <CheckCircle2 className="h-5 w-5" />
              Active AppSumo Subscription
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Codes Redeemed</p>
                <p className="text-2xl font-bold text-green-700">
                  {appsumoStatus.codesCount}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Credits Per Month
                </p>
                <p className="text-2xl font-bold text-green-700">
                  {appsumoStatus.appsumoCreditsLimit.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Current AppSumo Credits
                </p>
                <p className="text-2xl font-bold text-green-700">
                  {appsumoStatus.appsumoCredits.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last Reset</p>
                <p className="text-sm font-medium text-green-700">
                  {appsumoStatus.lastReset
                    ? new Date(appsumoStatus.lastReset).toLocaleDateString()
                    : "Never"}
                </p>
              </div>
            </div>

            {appsumoStatus.redeemedCodes &&
              appsumoStatus.redeemedCodes.length > 0 && (
                <div className="mt-4 border-t pt-4">
                  <p className="mb-2 text-sm font-medium">Redeemed Codes:</p>
                  <div className="space-y-2">
                    {appsumoStatus.redeemedCodes.map((rc: any, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded bg-white p-2 text-sm"
                      >
                        <span className="font-mono">{rc.code}</span>
                        <span className="text-muted-foreground">
                          {new Date(rc.redeemed_at).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="h-5 w-5" />
            Redeem Code
          </CardTitle>
          <CardDescription>
            Enter your AppSumo code to activate your lifetime deal
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Input
              placeholder="XXXXX-XXXXX-XXXXX"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === "Enter" && handleRedeem()}
              className="font-mono"
              disabled={redeemMutation.isPending}
            />
            <Button
              onClick={handleRedeem}
              disabled={redeemMutation.isPending || !code.trim()}
            >
              {redeemMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Redeeming...
                </>
              ) : (
                "Redeem"
              )}
            </Button>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Stack multiple codes to increase your monthly credit limit
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How It Works</CardTitle>
          <CardDescription>
            AppSumo Lifetime Deal - Monthly Recurring Credits
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="rounded-lg border bg-blue-50 p-4">
              <h3 className="mb-2 font-semibold text-blue-900">
                🔄 Monthly Credits Reset
              </h3>
              <p className="text-sm text-blue-800">
                Your AppSumo credits reset to the full amount every month.
                Unlike purchased credits, these don't accumulate - they refresh
                monthly based on how many codes you've redeemed.
              </p>
            </div>

            <div className="rounded-lg border bg-purple-50 p-4">
              <h3 className="mb-2 font-semibold text-purple-900">
                🎯 Stack Multiple Codes
              </h3>
              <p className="text-sm text-purple-800">
                You can redeem multiple AppSumo codes to increase your monthly
                credit allocation. Each additional code upgrades your tier.
              </p>
            </div>

            <div className="rounded-lg border bg-green-50 p-4">
              <h3 className="mb-2 font-semibold text-green-900">
                💳 Buy Extra Credits Anytime
              </h3>
              <p className="text-sm text-green-800">
                Need more than your monthly AppSumo credits? You can purchase
                additional credits that never expire. AppSumo credits are used
                first, then your purchased credits.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tier Breakdown</CardTitle>
          <CardDescription>
            Stack codes to unlock higher monthly credit limits
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tierInfo.map((tier) => (
              <div
                key={tier.codes}
                className={`flex items-center justify-between rounded-lg border p-4 ${
                  appsumoStatus?.codesCount === tier.codes
                    ? "border-primary bg-primary/5"
                    : ""
                }`}
              >
                <div>
                  <p className="font-semibold">
                    {tier.codes} {tier.codes === 1 ? "Code" : "Codes"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    ${tier.price} Lifetime Deal
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">
                    {tier.credits.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    credits/month
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
