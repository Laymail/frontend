import type { Metadata } from "next";
import { Inter, Pacifico } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { Toaster as ShadcnToaster } from "@/components/ui/toaster";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });
export const brittany = Pacifico({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-brittany"
});

export const metadata: Metadata = {
  title: "VerfMail - Professional Email Validation Service",
  description:
    "Verify email addresses with advanced deliverability checks, DNSBL validation, and ESP-specific rules",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${inter.className} ${brittany.variable}`}>
          <Providers>{children}</Providers>
          <Toaster />
          <ShadcnToaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
