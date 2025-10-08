"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle,
  Shield,
  Zap,
  Globe,
  Mail,
  BarChart,
} from "lucide-react";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const { isSignedIn } = useAuth();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Mail className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">EmailVerifier</span>
          </div>
          <nav className="flex items-center gap-4">
            {isSignedIn ? (
              <Link href="/dashboard">
                <Button>Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link
                  href="/pricing"
                  className="text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  Pricing
                </Link>
                <Link
                  href="/contact"
                  className="text-sm font-medium text-muted-foreground hover:text-primary"
                >
                  Contact
                </Link>
                <Link href="/sign-in">
                  <Button variant="ghost">Sign In</Button>
                </Link>
                <Link href="/sign-up">
                  <Button>Get Started</Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 py-20 text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight">
            Professional Email Verification
            <br />
            <span className="text-primary">That Actually Works</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-xl text-muted-foreground">
            Advanced email validation with DNSBL checking, mailbox verification,
            ESP-specific rules, and spam trap detection. Ensure your emails
            reach real inboxes.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/sign-up">
              <Button size="lg">Start Free Trial</Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline">
                View Pricing
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            100 free credits on signup • No credit card required
          </p>
        </section>

        <section className="bg-muted/50 py-20">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center text-3xl font-bold">
              Why Choose EmailVerifier?
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CheckCircle className="mb-2 h-10 w-10 text-primary" />
                  <CardTitle>Advanced Verification</CardTitle>
                  <CardDescription>
                    15+ validation checks including SMTP, SPF, DMARC, catch-all
                    detection, and more
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Shield className="mb-2 h-10 w-10 text-primary" />
                  <CardTitle>DNSBL Protection</CardTitle>
                  <CardDescription>
                    Check against Spamhaus, SpamCop, Barracuda, and SORBS
                    blacklists
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Zap className="mb-2 h-10 w-10 text-primary" />
                  <CardTitle>Honeypot Detection</CardTitle>
                  <CardDescription>
                    Identify spam traps and honeypot addresses before they hurt
                    your sender reputation
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Globe className="mb-2 h-10 w-10 text-primary" />
                  <CardTitle>ESP-Specific Rules</CardTitle>
                  <CardDescription>
                    Tailored validation for Gmail, Outlook, Yahoo, and Apple
                    Mail requirements
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <BarChart className="mb-2 h-10 w-10 text-primary" />
                  <CardTitle>Detailed Reports</CardTitle>
                  <CardDescription>
                    Get comprehensive results with verification status, reason
                    codes, and suggestions
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Mail className="mb-2 h-10 w-10 text-primary" />
                  <CardTitle>Bulk Processing</CardTitle>
                  <CardDescription>
                    Upload CSV files and verify thousands of emails with
                    downloadable results
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-6 text-3xl font-bold">
              Ready to Clean Your Email List?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
              Start with 100 free credits. No credit card required.
            </p>
            <Link href="/sign-up">
              <Button size="lg">Get Started Now</Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
