"use client";

import { useState } from "react";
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
import { PayPalCheckout } from "@/components/payment/PayPalCheckout";
import { formatCredits } from "@/lib/utils";
import { Check } from "lucide-react";

const creditPackages = [
  { credits: 500, price: 5, savings: 0 },
  { credits: 1000, price: 9, savings: 10 },
  { credits: 5000, price: 40, savings: 20 },
  { credits: 10000, price: 70, savings: 30 },
];

export default function DashboardPricingPage() {
  const api = useAPI();
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);

  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: () => api.getCurrentUser(),
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Pricing & Credits</h1>
        <p className="text-muted-foreground">
          Purchase credits or subscribe to a plan
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current Balance</CardTitle>
          <CardDescription>Your available verification credits</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">
            {formatCredits(user?.credits || 0)} credits
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Plan: {user?.plan || "Free"}
          </p>
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-6 text-2xl font-bold">Buy Credits</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {creditPackages.map((pkg) => (
            <Card
              key={pkg.credits}
              className={
                selectedPackage === pkg.credits ? "border-primary" : ""
              }
            >
              <CardHeader>
                <CardTitle>{formatCredits(pkg.credits)} Credits</CardTitle>
                <CardDescription>
                  <span className="text-2xl font-bold">${pkg.price}</span>
                  {pkg.savings > 0 && (
                    <span className="ml-2 text-sm text-green-600">
                      Save {pkg.savings}%
                    </span>
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary" />
                    <span>${(pkg.price / pkg.credits * 1000).toFixed(2)} per 1,000 emails</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary" />
                    <span>Never expires</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary" />
                    <span>All verification features</span>
                  </li>
                </ul>

                {selectedPackage === pkg.credits ? (
                  <div className="pt-4">
                    <PayPalCheckout
                      credits={pkg.credits}
                      amount={pkg.price}
                      onSuccess={() => setSelectedPackage(null)}
                    />
                  </div>
                ) : (
                  <Button
                    onClick={() => setSelectedPackage(pkg.credits)}
                    className="w-full"
                  >
                    Buy Now
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

    </div>
  );
}
