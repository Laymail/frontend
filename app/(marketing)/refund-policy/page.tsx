export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Refund Policy</h1>
        <p className="text-muted-foreground mb-8">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. General Refund Policy</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We stand behind the quality of our email verification service. If you're
              not satisfied with your purchase, we offer refunds under specific
              conditions outlined below.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              2. Refund Eligibility
            </h2>
            <p className="text-muted-foreground mb-4">
              Refund requests are evaluated on a case-by-case basis. Here are the
              general guidelines:
            </p>
            <div className="space-y-4">
              <h3 className="text-xl font-medium mb-2">2.1 Credit Purchases</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>
                  <strong>14-Day Window:</strong> Refund requests for unused credits
                  must be made within 14 days of purchase
                </li>
                <li>
                  <strong>No Refunds After Use:</strong> Once credits are used for
                  email verifications, they are non-refundable
                </li>
                <li>
                  <strong>Technical Issues:</strong> If you experience technical
                  problems preventing service use, contact us within 7 days for
                  resolution or refund
                </li>
              </ul>

              <h3 className="text-xl font-medium mb-2 mt-6">
                2.2 Refund Eligibility Criteria
              </h3>
              <p className="text-muted-foreground mb-4">
                We may grant refunds in the following circumstances:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>
                  <strong>Service Unavailability:</strong> Prolonged service outage
                  (&gt;48 hours) preventing access
                </li>
                <li>
                  <strong>Billing Errors:</strong> Duplicate charges or incorrect
                  amounts charged
                </li>
                <li>
                  <strong>Technical Failures:</strong> Verified bugs or errors
                  preventing core functionality
                </li>
                <li>
                  <strong>Account Issues:</strong> Unable to access account due to
                  system errors (not user error)
                </li>
              </ul>

              <h3 className="text-xl font-medium mb-2 mt-6">
                2.3 Non-Refundable Situations
              </h3>
              <p className="text-muted-foreground mb-4">
                Refunds will NOT be granted for:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Change of mind after using credits</li>
                <li>Dissatisfaction with verification results (not a guarantee of deliverability)</li>
                <li>Misunderstanding of service capabilities</li>
                <li>Failure to use credits before expiration (if applicable)</li>
                <li>Account termination due to Terms of Service violations</li>
                <li>User error or incorrect usage</li>
                <li>Third-party service issues (payment processors, etc.)</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Refund Process</h2>
            <div className="space-y-4">
              <h3 className="text-xl font-medium mb-2">3.1 How to Request a Refund</h3>
              <ol className="list-decimal pl-6 text-muted-foreground space-y-3">
                <li>
                  <strong>Contact Support:</strong> Email us at{" "}
                  <a
                    href="mailto:support@verfmail.com"
                    className="text-primary hover:underline"
                  >
                    support@verfmail.com
                  </a>{" "}
                  with subject line "Refund Request"
                </li>
                <li>
                  <strong>Provide Details:</strong> Include your account email, order
                  number, and reason for refund
                </li>
                <li>
                  <strong>Response Time:</strong> We'll review and respond within 2-3
                  business days
                </li>
                <li>
                  <strong>Approval:</strong> If approved, refund will be processed to
                  original payment method
                </li>
                <li>
                  <strong>Processing Time:</strong> Allow 5-10 business days for
                  refund to appear
                </li>
              </ol>

              <h3 className="text-xl font-medium mb-2 mt-6">
                3.2 Partial Refunds
              </h3>
              <p className="text-muted-foreground mb-4">
                In some cases, we may offer partial refunds:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>
                  <strong>Partial Usage:</strong> Refund for unused portion of credits
                  (at our discretion)
                </li>
                <li>
                  <strong>Service Credits:</strong> Issue additional credits instead of
                  monetary refund
                </li>
                <li>
                  <strong>Downgrade:</strong> Switch to lower tier and refund the
                  difference
                </li>
              </ul>

              <h3 className="text-xl font-medium mb-2 mt-6">
                3.3 Refund Method
              </h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>
                  Refunds are processed to the original payment method (PayPal)
                </li>
                <li>We cannot refund to a different payment method or account</li>
                <li>
                  If original payment method is unavailable, we'll contact you for
                  alternatives
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              4. Subscription Cancellations
            </h2>
            <p className="text-muted-foreground mb-4">
              If we offer subscription plans in the future:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Cancellation:</strong> Cancel anytime through account settings
              </li>
              <li>
                <strong>Access:</strong> Retain access until end of current billing
                period
              </li>
              <li>
                <strong>No Pro-rata Refunds:</strong> No refunds for partial months
              </li>
              <li>
                <strong>Remaining Credits:</strong> Credits remain available until
                expiration
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              5. Chargebacks and Disputes
            </h2>
            <div className="rounded-lg border bg-yellow-50 p-6">
              <h3 className="font-semibold text-yellow-900 mb-2">
                ⚠️ Please Contact Us Before Filing a Chargeback
              </h3>
              <p className="text-yellow-800 mb-4">
                Chargebacks are costly and may result in account suspension. Please
                contact us first to resolve any issues.
              </p>
              <ul className="list-disc pl-6 text-yellow-800 space-y-2">
                <li>We're committed to resolving disputes fairly and quickly</li>
                <li>Most issues can be resolved within 24-48 hours</li>
                <li>Chargebacks may result in immediate account termination</li>
                <li>Fraudulent chargebacks will be contested and may incur legal fees</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              6. Service Guarantee Clarifications
            </h2>
            <p className="text-muted-foreground mb-4">
              <strong>Important:</strong> Our service verifies email addresses using
              technical checks (syntax, DNS, SMTP). We do NOT guarantee:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>100% accuracy of verification results</li>
              <li>That verified emails will never bounce</li>
              <li>That recipients will engage with your emails</li>
              <li>Compliance with email service provider policies</li>
              <li>Protection against spam complaints</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Results marked as "valid" indicate the mailbox exists and accepts mail
              at the time of verification. Email deliverability depends on many
              factors beyond our control.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Exceptions and Limitations</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Force Majeure:</strong> No refunds for service disruptions due
                to events beyond our control
              </li>
              <li>
                <strong>Beta Features:</strong> Features marked as "beta" are provided
                as-is without refund guarantees
              </li>
              <li>
                <strong>Third-Party Issues:</strong> No refunds for issues caused by
                third-party services
              </li>
              <li>
                <strong>Account Violations:</strong> No refunds if account is
                terminated for Terms of Service violations
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Fair Usage Policy</h2>
            <p className="text-muted-foreground mb-4">
              To prevent abuse, we reserve the right to deny refunds if:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Multiple refund requests from the same user</li>
              <li>Evidence of service abuse or fraudulent activity</li>
              <li>Verification of prohibited email lists (purchased, scraped)</li>
              <li>Excessive usage beyond reasonable expectations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              9. Contact for Refund Requests
            </h2>
            <div className="rounded-lg border bg-card p-6">
              <p className="text-muted-foreground mb-4">
                For refund requests or questions about this policy:
              </p>
              <div className="space-y-2">
                <p className="text-muted-foreground">
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:support@verfmail.com"
                    className="text-primary hover:underline"
                  >
                    support@verfmail.com
                  </a>
                </p>
                <p className="text-muted-foreground">
                  <strong>Subject Line:</strong> "Refund Request - [Your Order
                  Number]"
                </p>
                <p className="text-muted-foreground">
                  <strong>Response Time:</strong> 2-3 business days
                </p>
                <p className="text-muted-foreground">
                  <strong>Required Information:</strong>
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-1 mt-2">
                  <li>Account email address</li>
                  <li>Order number or transaction ID</li>
                  <li>Date of purchase</li>
                  <li>Detailed reason for refund request</li>
                  <li>Any supporting documentation (screenshots, error logs, etc.)</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">10. Changes to This Policy</h2>
            <p className="text-muted-foreground">
              We reserve the right to modify this Refund Policy at any time. Changes
              will be posted on this page with an updated "Last Modified" date.
              Continued use of the service after changes constitutes acceptance of
              the updated policy.
            </p>
          </section>

          <section className="border-t pt-8">
            <div className="rounded-lg border bg-green-50 p-6">
              <h3 className="font-semibold text-green-900 mb-2">
                ✅ Our Commitment to You
              </h3>
              <p className="text-green-800">
                We're committed to your satisfaction. If you're unhappy with our
                service, please reach out. We'll do our best to resolve any issues
                and make things right. Your success is our success!
              </p>
            </div>
          </section>

          <section className="border-t pt-8 mt-8">
            <p className="text-sm text-muted-foreground">
              This Refund Policy is effective as of{" "}
              {new Date().toLocaleDateString()} and applies to all purchases.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
