"use client";

import { PayPalButtons } from "@paypal/react-paypal-js";
import { useAPI } from "@/lib/api";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

interface PayPalCheckoutProps {
  credits: number;
  amount: number;
  onSuccess?: () => void;
}

export function PayPalCheckout({
  credits,
  amount,
  onSuccess,
}: PayPalCheckoutProps) {
  const api = useAPI();
  const queryClient = useQueryClient();
  const [error, setError] = useState<string | null>(null);

  return (
    <div>
      <PayPalButtons
        style={{ layout: "vertical", label: "pay" }}
        createOrder={async () => {
          try {
            const { orderId } = await api.createPaymentOrder({
              amount,
              currency: "USD",
              credits,
            });
            return orderId;
          } catch (err: any) {
            setError(err.message);
            throw err;
          }
        }}
        onApprove={async (data) => {
          try {
            await api.capturePayment(data.orderID);
            await queryClient.invalidateQueries({ queryKey: ["user"] });
            await queryClient.invalidateQueries({ queryKey: ["credits"] });
            if (onSuccess) onSuccess();
          } catch (err: any) {
            setError(err.message);
          }
        }}
        onError={(err) => {
          console.error("PayPal error:", err);
          setError("Payment failed. Please try again.");
        }}
      />
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
}
