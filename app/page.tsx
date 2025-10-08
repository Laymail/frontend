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
  Mail,
  BarChart,
  Upload,
  Clock,
  DollarSign,
  FileText,
  TrendingDown,
  AlertCircle,
  Check,
  X,
} from "lucide-react";
import { Footer } from "@/components/Footer";

export default function NewHomePage() {
  const { isSignedIn } = useAuth();

  const comparisonData = [
    {
      feature: "Price per 10K emails",
      us: "$70",
      millionVerifier: "$180",
      zeroBounce: "$250",
    },
    {
      feature: "Detailed failure reasons",
      us: true,
      millionVerifier: false,
      zeroBounce: false,
    },
    {
      feature: "Comprehensive reports",
      us: true,
      millionVerifier: "Basic",
      zeroBounce: "Basic",
    },
    {
      feature: "Processing speed",
      us: "50 emails/sec",
      millionVerifier: "30 emails/sec",
      zeroBounce: "20 emails/sec",
    },
    {
      feature: "Credits expiration",
      us: "Never",
      millionVerifier: "90 days",
      zeroBounce: "180 days",
    },
    {
      feature: "Free trial credits",
      us: "100",
      millionVerifier: "100",
      zeroBounce: "100",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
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
                  <Button>Get Started Free</Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-blue-50 to-white py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-5xl font-bold mb-6 leading-tight">
                  Premium Email Verification
                  <br />
                  <span className="text-primary">For a Fraction of the Price</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                  Get enterprise-grade email validation with detailed insights at
                  up to 72% less cost. We don't just say it's invalid—we tell you why.
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium">Up to 72% Cheaper</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium">Detailed Reports</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium">99.9% Accuracy</span>
                  </div>
                </div>
                <Link href="/sign-up">
                  <Button size="lg" className="text-lg px-8">
                    Start Free Trial
                    <span className="ml-2">→</span>
                  </Button>
                </Link>
                <p className="text-sm text-muted-foreground mt-4">
                  100 free credits • No credit card required
                </p>
              </div>

              <div className="relative">
                <div className="rounded-lg border-2 border-primary/20 bg-white p-8 shadow-2xl">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                      <div className="flex-1">
                        <p className="font-medium">user@example.com</p>
                        <p className="text-sm text-green-600">Valid - Deliverable</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
                      <X className="h-6 w-6 text-red-600" />
                      <div className="flex-1">
                        <p className="font-medium">fake@nonexistent.com</p>
                        <p className="text-sm text-red-600">
                          Invalid - Domain has no MX records
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <AlertCircle className="h-6 w-6 text-yellow-600" />
                      <div className="flex-1">
                        <p className="font-medium">temp@10minutemail.com</p>
                        <p className="text-sm text-yellow-600">
                          Risky - Disposable email provider
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-primary text-white px-6 py-3 rounded-lg shadow-lg">
                  <p className="font-bold text-2xl">$0.007</p>
                  <p className="text-sm">per email</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">
                Register. Upload. Chill.
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Three simple steps to clean your email list. No complexity, no
                waiting around.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <span className="text-3xl font-bold text-primary">1</span>
                  </div>
                  <CardTitle>Register</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Sign up in seconds with your email. Get 100 free credits to
                    test our service.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <span className="text-3xl font-bold text-primary">2</span>
                  </div>
                  <CardTitle>Upload</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Drop your CSV file with email addresses. We'll process
                    thousands per second.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <span className="text-3xl font-bold text-primary">3</span>
                  </div>
                  <CardTitle>Chill</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Grab a coffee. We'll email you when it's ready. Download your
                    cleaned list anytime.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why We're Better */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">
                Why Choose EmailVerifier?
              </h2>
              <p className="text-xl text-muted-foreground">
                Premium features without the premium price tag
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <Card>
                <CardHeader>
                  <DollarSign className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Up to 72% Cheaper</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Pay $70 for 10,000 verifications vs $180-$250 with competitors.
                    Same quality, massive savings.
                  </p>
                  <p className="text-sm font-medium text-primary">
                    Save up to $180 per 10K emails
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <FileText className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Detailed Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    We don't just say "invalid." Get specific reasons: No MX
                    records, SMTP reject, disposable domain, and more.
                  </p>
                  <p className="text-sm font-medium text-primary">
                    20+ failure reason categories
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Zap className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Lightning Fast</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Process 50 emails per second with parallel verification.
                    10,000 emails done in under 4 minutes.
                  </p>
                  <p className="text-sm font-medium text-primary">
                    50 emails/second
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Clock className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Credits Never Expire</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Buy once, use forever. No 90-day expiration like competitors.
                    Perfect for occasional users.
                  </p>
                  <p className="text-sm font-medium text-primary">
                    Lifetime validity
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Shield className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>99.9% Accuracy</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Multi-layer verification: syntax, DNS, SMTP, disposable
                    detection, and catch-all testing.
                  </p>
                  <p className="text-sm font-medium text-primary">
                    Enterprise-grade accuracy
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <BarChart className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Comprehensive Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Get detailed breakdowns: valid count, reasons for failures,
                    domain health, and actionable insights.
                  </p>
                  <p className="text-sm font-medium text-primary">
                    JSON + CSV reports
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">
                How We Stack Up Against the Competition
              </h2>
              <p className="text-xl text-muted-foreground">
                Same features, better price. The choice is clear.
              </p>
            </div>

            <div className="max-w-5xl mx-auto overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2">
                    <th className="text-left p-4 font-semibold">Feature</th>
                    <th className="p-4 bg-primary/5">
                      <div className="font-bold text-primary text-lg">
                        EmailVerifier
                      </div>
                      <div className="text-sm text-muted-foreground">(Us)</div>
                    </th>
                    <th className="p-4">
                      <div className="font-semibold">MillionVerifier</div>
                    </th>
                    <th className="p-4">
                      <div className="font-semibold">ZeroBounce</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index} className="border-b">
                      <td className="p-4 font-medium">{row.feature}</td>
                      <td className="p-4 text-center bg-primary/5">
                        {typeof row.us === "boolean" ? (
                          row.us ? (
                            <Check className="h-6 w-6 text-green-600 mx-auto" />
                          ) : (
                            <X className="h-6 w-6 text-red-600 mx-auto" />
                          )
                        ) : (
                          <span className="font-bold text-primary">{row.us}</span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {typeof row.millionVerifier === "boolean" ? (
                          row.millionVerifier ? (
                            <Check className="h-6 w-6 text-green-600 mx-auto" />
                          ) : (
                            <X className="h-6 w-6 text-gray-400 mx-auto" />
                          )
                        ) : (
                          <span className="text-muted-foreground">
                            {row.millionVerifier}
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {typeof row.zeroBounce === "boolean" ? (
                          row.zeroBounce ? (
                            <Check className="h-6 w-6 text-green-600 mx-auto" />
                          ) : (
                            <X className="h-6 w-6 text-gray-400 mx-auto" />
                          )
                        ) : (
                          <span className="text-muted-foreground">
                            {row.zeroBounce}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-center mt-12">
              <div className="inline-block bg-green-50 border border-green-200 rounded-lg p-6">
                <p className="text-2xl font-bold text-green-600 mb-2">
                  Save up to 72% on email verification costs
                </p>
                <p className="text-muted-foreground">
                  That's $180 saved per 10,000 emails verified
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Failure Reasons */}
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">
                  We Tell You Exactly Why Emails Fail
                </h2>
                <p className="text-xl text-muted-foreground">
                  Most services just say "invalid." We give you actionable insights.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <X className="h-5 w-5 text-red-600" />
                      Other Services
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-gray-50 rounded">
                        <p className="font-medium">user@example.com</p>
                        <p className="text-sm text-red-600">Status: Invalid</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded">
                        <p className="font-medium">test@fake.com</p>
                        <p className="text-sm text-red-600">Status: Invalid</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded">
                        <p className="font-medium">temp@tempmail.com</p>
                        <p className="text-sm text-red-600">Status: Invalid</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      ❌ No explanation of what went wrong
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white border-2 border-primary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      EmailVerifier
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-red-50 rounded border border-red-200">
                        <p className="font-medium">user@example.com</p>
                        <p className="text-sm text-red-600">
                          Invalid - SMTP server rejected: Mailbox not found
                        </p>
                      </div>
                      <div className="p-3 bg-red-50 rounded border border-red-200">
                        <p className="font-medium">test@fake.com</p>
                        <p className="text-sm text-red-600">
                          Invalid - Domain has no MX records
                        </p>
                      </div>
                      <div className="p-3 bg-yellow-50 rounded border border-yellow-200">
                        <p className="font-medium">temp@tempmail.com</p>
                        <p className="text-sm text-yellow-600">
                          Risky - Known disposable email provider
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-green-600 font-medium mt-4">
                      ✓ Clear reasons help you improve your lists
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-8">
                <h3 className="text-2xl font-bold mb-4">
                  20+ Specific Failure Reasons
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    "Invalid syntax",
                    "Domain has no MX records",
                    "SMTP mailbox not found",
                    "Disposable email provider",
                    "Role-based email (sales@, info@)",
                    "Catch-all domain",
                    "Greylisted by server",
                    "DNS lookup failed",
                    "SMTP timeout",
                    "Spam trap detected",
                    "Domain recently created",
                    "No SPF/DMARC records",
                  ].map((reason) => (
                    <div key={reason} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-blue-600" />
                      <span className="text-sm">{reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Save Up to 72% on Email Verification?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Join thousands of businesses who switched to affordable, premium email
              validation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/sign-up">
                <Button size="lg" variant="secondary" className="text-lg px-8">
                  Start Free Trial
                </Button>
              </Link>
              <Link href="/pricing">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 bg-transparent text-white border-white hover:bg-white/10"
                >
                  View Pricing
                </Button>
              </Link>
            </div>
            <p className="text-sm mt-6 opacity-80">
              100 free credits • No credit card required • 14-day money-back
              guarantee
            </p>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">
                Simple, Transparent Pricing
              </h2>
              <p className="text-xl text-muted-foreground">
                Pay only for what you use. Credits never expire.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                {
                  name: "Starter",
                  price: "$5",
                  credits: "500",
                  per: "$0.01 per email",
                },
                {
                  name: "Pro",
                  price: "$9",
                  credits: "1,000",
                  per: "$0.009 per email",
                  popular: true,
                },
                {
                  name: "Business",
                  price: "$40",
                  credits: "5,000",
                  per: "$0.008 per email",
                },
              ].map((plan) => (
                <Card
                  key={plan.name}
                  className={plan.popular ? "border-primary border-2" : ""}
                >
                  {plan.popular && (
                    <div className="bg-primary text-white text-center py-2 rounded-t-lg font-medium">
                      Most Popular
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle>{plan.name}</CardTitle>
                    <CardDescription>
                      <span className="text-3xl font-bold text-foreground">
                        {plan.price}
                      </span>
                    </CardDescription>
                    <p className="text-sm text-muted-foreground">
                      {plan.credits} credits
                    </p>
                    <p className="text-xs text-muted-foreground">{plan.per}</p>
                  </CardHeader>
                  <CardContent>
                    <Link href="/dashboard/pricing">
                      <Button
                        className="w-full"
                        variant={plan.popular ? "default" : "outline"}
                      >
                        Buy Now
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/pricing" className="text-primary hover:underline">
                View all pricing options →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
