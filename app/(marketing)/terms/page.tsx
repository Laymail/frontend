export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing and using our Email Verification Service ("Service"), you
              agree to be bound by these Terms of Service ("Terms"). If you do not
              agree to these Terms, please do not use the Service. We reserve the
              right to modify these Terms at any time, and your continued use
              constitutes acceptance of any changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Service Description</h2>
            <p className="text-muted-foreground mb-4">
              Our Service provides email verification tools that check:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Email syntax validity</li>
              <li>Domain DNS records (MX, SPF, DMARC)</li>
              <li>SMTP mailbox existence</li>
              <li>Disposable and temporary email detection</li>
              <li>Role-based email identification</li>
              <li>Catch-all domain detection</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              We provide results based on technical checks at the time of
              verification. Results are not guaranteed to be 100% accurate due to
              factors beyond our control (temporary server issues, greylisting,
              etc.).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Account Registration</h2>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                To use the Service, you must:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Be at least 18 years of age</li>
                <li>Provide accurate, current, and complete information</li>
                <li>Maintain the security of your account credentials</li>
                <li>Accept responsibility for all activities under your account</li>
                <li>Notify us immediately of any unauthorized access</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                You may not share your account, create multiple accounts for
                fraudulent purposes, or transfer your account without our written
                consent.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Acceptable Use Policy</h2>
            <div className="space-y-4">
              <h3 className="text-xl font-medium mb-2">4.1 Permitted Use</h3>
              <p className="text-muted-foreground">
                You may use the Service to verify email addresses you have legally
                obtained for legitimate business purposes, including:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Cleaning your own email marketing lists</li>
                <li>Validating user registrations</li>
                <li>Maintaining email database quality</li>
                <li>Reducing bounce rates for legitimate campaigns</li>
              </ul>

              <h3 className="text-xl font-medium mb-2 mt-6">4.2 Prohibited Use</h3>
              <p className="text-muted-foreground mb-4">You may NOT use the Service to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>
                  <strong>Spam:</strong> Send unsolicited emails or facilitate
                  spamming activities
                </li>
                <li>
                  <strong>Data Harvesting:</strong> Scrape, harvest, or collect
                  email addresses without consent
                </li>
                <li>
                  <strong>Illegal Activity:</strong> Engage in any illegal,
                  fraudulent, or malicious activities
                </li>
                <li>
                  <strong>Reverse Engineering:</strong> Attempt to reverse engineer,
                  decompile, or extract our algorithms
                </li>
                <li>
                  <strong>Service Abuse:</strong> Overload, disrupt, or attempt to
                  breach our systems
                </li>
                <li>
                  <strong>Reselling:</strong> Resell or redistribute our Service
                  without authorization
                </li>
                <li>
                  <strong>Non-Compliant Lists:</strong> Verify purchased, rented, or
                  non-permission-based email lists
                </li>
              </ul>
              <p className="text-muted-foreground mt-4">
                <strong>Violation of these terms may result in immediate account
                termination without refund.</strong>
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              5. Credits and Payment Terms
            </h2>
            <div className="space-y-4">
              <h3 className="text-xl font-medium mb-2">5.1 Credit System</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Each email verification consumes one credit</li>
                <li>Credits are deducted when a verification job is submitted</li>
                <li>Failed verifications (syntax errors, invalid domains) still consume credits</li>
                <li>Credits do not expire for paid plans</li>
                <li>Free trial credits expire after 30 days</li>
              </ul>

              <h3 className="text-xl font-medium mb-2 mt-6">5.2 Payments</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>All payments are processed securely through PayPal</li>
                <li>Prices are listed in USD unless otherwise specified</li>
                <li>One-time purchases are non-refundable except as required by law</li>
                <li>We reserve the right to change pricing with 30 days notice</li>
              </ul>

              <h3 className="text-xl font-medium mb-2 mt-6">5.3 AppSumo Lifetime Deal</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Lifetime access means credits never expire</li>
                <li>Includes all future updates and feature additions</li>
                <li>Subject to AppSumo's 60-day refund policy</li>
                <li>Stackable up to specified tier limits</li>
                <li>Priority support included</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Service Availability</h2>
            <p className="text-muted-foreground mb-4">
              We strive to provide reliable service but do not guarantee:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Uptime:</strong> We target 99.9% uptime but scheduled
                maintenance may occur
              </li>
              <li>
                <strong>Performance:</strong> Verification speed may vary based on
                email server response times
              </li>
              <li>
                <strong>Capacity:</strong> We may implement rate limits or queue
                management during high demand
              </li>
            </ul>
            <p className="text-muted-foreground mt-4">
              We are not liable for service interruptions due to factors beyond our
              control, including third-party failures, network issues, or force
              majeure events.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              7. Data Handling and Privacy
            </h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                Email lists you upload are processed solely for verification
                purposes
              </li>
              <li>
                Verification results are stored temporarily (default: 7 days) for
                download
              </li>
              <li>
                We automatically delete files after the retention period
              </li>
              <li>
                We do not sell, share, or use your email lists for any other
                purpose
              </li>
              <li>
                See our Privacy Policy for complete details on data handling
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              8. Intellectual Property
            </h2>
            <p className="text-muted-foreground mb-4">
              All intellectual property rights in the Service, including but not
              limited to software, algorithms, design, text, graphics, and logos,
              are owned by us or our licensors.
            </p>
            <p className="text-muted-foreground">
              You may not copy, modify, distribute, sell, or create derivative
              works from the Service without our express written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              9. Disclaimers and Limitations
            </h2>
            <div className="space-y-4">
              <h3 className="text-xl font-medium mb-2">9.1 Service "As Is"</h3>
              <p className="text-muted-foreground">
                THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND,
                EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO MERCHANTABILITY,
                FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
              </p>

              <h3 className="text-xl font-medium mb-2 mt-6">
                9.2 Verification Accuracy
              </h3>
              <p className="text-muted-foreground">
                While we employ industry-standard verification methods, we do not
                guarantee 100% accuracy. Factors affecting accuracy include:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Temporary email server issues</li>
                <li>Greylisting and anti-spam measures</li>
                <li>Catch-all domains that accept all emails</li>
                <li>Recent changes to email configurations</li>
              </ul>

              <h3 className="text-xl font-medium mb-2 mt-6">
                9.3 Limitation of Liability
              </h3>
              <p className="text-muted-foreground">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR
                ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
                DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, OR
                BUSINESS OPPORTUNITIES.
              </p>
              <p className="text-muted-foreground mt-4">
                OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID FOR THE
                SERVICE IN THE 12 MONTHS PRECEDING THE CLAIM.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">10. Indemnification</h2>
            <p className="text-muted-foreground">
              You agree to indemnify and hold us harmless from any claims, damages,
              losses, liabilities, and expenses (including legal fees) arising from:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Your use of the Service</li>
              <li>Your violation of these Terms</li>
              <li>Your violation of any third-party rights</li>
              <li>Your email lists or verification activities</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">11. Termination</h2>
            <div className="space-y-4">
              <h3 className="text-xl font-medium mb-2">11.1 By You</h3>
              <p className="text-muted-foreground">
                You may terminate your account at any time through your account
                settings. Upon termination:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Remaining credits are forfeited (non-refundable)</li>
                <li>Your data will be deleted within 90 days</li>
                <li>Download links will expire immediately</li>
              </ul>

              <h3 className="text-xl font-medium mb-2 mt-6">11.2 By Us</h3>
              <p className="text-muted-foreground">
                We may suspend or terminate your account immediately if:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>You violate these Terms</li>
                <li>You engage in fraudulent or illegal activities</li>
                <li>Your account is used for spam or abuse</li>
                <li>Required by law or legal process</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                Termination for cause results in forfeiture of all credits without
                refund.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">12. GDPR and CCPA Compliance</h2>
            <p className="text-muted-foreground mb-4">
              We are committed to compliance with data protection regulations:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Data Controller:</strong> You are the data controller for
                email lists you upload
              </li>
              <li>
                <strong>Data Processor:</strong> We act as a data processor on your
                behalf
              </li>
              <li>
                <strong>Your Obligations:</strong> Ensure you have legal basis to
                verify email addresses
              </li>
              <li>
                <strong>User Rights:</strong> See our Privacy Policy for data
                subject rights
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">13. Dispute Resolution</h2>
            <div className="space-y-4">
              <h3 className="text-xl font-medium mb-2">13.1 Informal Resolution</h3>
              <p className="text-muted-foreground">
                Before filing a formal dispute, please contact us at support@verfmail.com
                to attempt informal resolution. We commit to responding within 5
                business days.
              </p>

              <h3 className="text-xl font-medium mb-2 mt-6">13.2 Governing Law</h3>
              <p className="text-muted-foreground">
                These Terms are governed by the laws of [Your Jurisdiction], without
                regard to conflict of law provisions.
              </p>

              <h3 className="text-xl font-medium mb-2 mt-6">13.3 Arbitration</h3>
              <p className="text-muted-foreground">
                Any disputes not resolved informally shall be resolved through
                binding arbitration in accordance with applicable arbitration rules,
                except where prohibited by law.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">14. Changes to Terms</h2>
            <p className="text-muted-foreground">
              We may update these Terms at any time. Material changes will be
              communicated via email or Service notification at least 30 days before
              taking effect. Your continued use after changes become effective
              constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">15. Contact Information</h2>
            <div className="rounded-lg border bg-card p-6">
              <p className="text-muted-foreground mb-2">
                For questions about these Terms, please contact us:
              </p>
              <p className="text-muted-foreground">
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:support@verfmail.com"
                  className="text-primary hover:underline"
                >
                  support@verfmail.com
                </a>
              </p>
              <p className="text-muted-foreground mt-2">
                <strong>Response Time:</strong> We aim to respond within 48 hours
              </p>
            </div>
          </section>

          <section className="border-t pt-8">
            <p className="text-sm text-muted-foreground">
              By using our Service, you acknowledge that you have read, understood,
              and agree to be bound by these Terms of Service.
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
