import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, Mail } from "lucide-react";

const plans = [
  {
    name: "Free Trial",
    price: "$0",
    credits: "100",
    features: [
      "100 verification credits",
      "All verification checks",
      "SMTP verification",
      "CSV upload",
      "Email support",
    ],
    cta: "Get Started",
    href: "/sign-up",
  },
  {
    name: "Starter",
    price: "$5",
    credits: "500",
    features: [
      "500 verification credits",
      "Never expires",
      "All verification features",
      "DNSBL checking",
      "Priority support",
      "API access",
    ],
    cta: "Buy Now",
    href: "/dashboard/pricing",
  },
  {
    name: "Pro",
    price: "$9",
    credits: "1,000",
    savings: "10",
    features: [
      "1,000 verification credits",
      "Never expires",
      "All verification features",
      "Save 10%",
      "Priority support",
      "API access",
    ],
    cta: "Buy Now",
    href: "/dashboard/pricing",
    popular: true,
  },
  {
    name: "Business",
    price: "$40",
    credits: "5,000",
    savings: "20",
    features: [
      "5,000 verification credits",
      "Never expires",
      "All verification features",
      "Save 20%",
      "Dedicated support",
      "Custom integrations",
    ],
    cta: "Buy Now",
    href: "/dashboard/pricing",
  },
  {
    name: "Enterprise",
    price: "$70",
    credits: "10,000",
    savings: "30",
    features: [
      "10,000 verification credits",
      "Never expires",
      "All verification features",
      "Save 30%",
      "Dedicated account manager",
      "Custom contracts",
    ],
    cta: "Buy Now",
    href: "/dashboard/pricing",
  },
];

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <Mail className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">EmailVerifier</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/sign-in">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 py-20">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold">
              Simple, Transparent Pricing
            </h1>
            <p className="mb-12 text-lg text-muted-foreground">
              Choose the plan that fits your needs. All plans include our
              advanced verification features.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={plan.popular ? "border-primary shadow-lg" : ""}
              >
                {plan.popular && (
                  <div className="rounded-t-xl bg-primary px-4 text-white py-2 text-center text-sm font-medium text-primary-foreground">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>
                    <span className="text-3xl font-bold">{plan.price}</span>
                  </CardDescription>
                  <p className="text-sm text-muted-foreground">
                    {plan.credits} credits
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href={plan.href} className="w-full">
                    <Button
                      variant={plan.popular ? "default" : "outline"}
                      className="w-full"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              Credits never expire • 14-day money-back guarantee • No credit card
              required for free trial
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 EmailVerifier. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
