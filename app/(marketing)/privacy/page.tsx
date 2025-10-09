export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-muted-foreground mb-8">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
            <p className="text-muted-foreground leading-relaxed">
              Welcome to our Email Verification Service ("Service"). We respect
              your privacy and are committed to protecting your personal data.
              This privacy policy explains how we collect, use, and safeguard
              your information when you use our Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              2. Information We Collect
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-medium mb-2">
                  2.1 Information You Provide
                </h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>
                    <strong>Account Information:</strong> Name, email address,
                    password, and company information
                  </li>
                  <li>
                    <strong>Payment Information:</strong> Processed securely
                    through PayPal (we do not store credit card details)
                  </li>
                  <li>
                    <strong>Email Lists:</strong> Email addresses you upload
                    for verification purposes
                  </li>
                  <li>
                    <strong>Communication Data:</strong> Messages sent through
                    our contact forms or support channels
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-medium mb-2">
                  2.2 Information Collected Automatically
                </h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>
                    <strong>Usage Data:</strong> How you interact with our
                    Service, features used, and verification statistics
                  </li>
                  <li>
                    <strong>Technical Data:</strong> IP address, browser type,
                    device information, and operating system
                  </li>
                  <li>
                    <strong>Cookies:</strong> We use essential cookies for
                    authentication and session management
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              3. How We Use Your Information
            </h2>
            <p className="text-muted-foreground mb-4">
              We use your information for the following purposes:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Service Delivery:</strong> Process email verifications,
                manage your account, and provide customer support
              </li>
              <li>
                <strong>Communication:</strong> Send verification results,
                account notifications, and respond to inquiries
              </li>
              <li>
                <strong>Improvement:</strong> Analyze usage patterns to improve
                our Service and develop new features
              </li>
              <li>
                <strong>Security:</strong> Detect and prevent fraud, abuse, and
                security incidents
              </li>
              <li>
                <strong>Legal Compliance:</strong> Comply with legal
                obligations and enforce our Terms of Service
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              4. Data Processing and Verification
            </h2>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                When you upload email lists for verification:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>
                  Email addresses are processed through our verification system
                  (DNS lookups, SMTP checks)
                </li>
                <li>
                  Verification results are stored temporarily (default: 7 days)
                  for download
                </li>
                <li>
                  Original email lists are automatically deleted after 7 days
                  (configurable)
                </li>
                <li>
                  We do not sell, share, or use your email lists for any
                  purpose other than verification
                </li>
                <li>
                  All data is encrypted in transit (TLS/SSL) and at rest
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              5. Data Sharing and Disclosure
            </h2>
            <p className="text-muted-foreground mb-4">
              We do not sell your personal information. We may share your
              information only in the following circumstances:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Service Providers:</strong> Third-party services that
                help us operate (Clerk for authentication, PayPal for payments)
              </li>
              <li>
                <strong>Legal Requirements:</strong> When required by law,
                court order, or to protect our rights
              </li>
              <li>
                <strong>Business Transfers:</strong> In the event of a merger,
                acquisition, or sale of assets
              </li>
              <li>
                <strong>With Your Consent:</strong> When you explicitly
                authorize us to share your information
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Data Retention</h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Account Data:</strong> Retained for the duration of
                your account plus 90 days after deletion
              </li>
              <li>
                <strong>Verification Results:</strong> Default retention is 7
                days, automatically deleted afterward
              </li>
              <li>
                <strong>Payment Records:</strong> Retained for 7 years for tax
                and accounting purposes
              </li>
              <li>
                <strong>Support Communications:</strong> Retained for 3 years
                for quality assurance
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Your Rights</h2>
            <p className="text-muted-foreground mb-4">
              You have the following rights regarding your personal data:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Access:</strong> Request a copy of your personal data
              </li>
              <li>
                <strong>Correction:</strong> Update or correct inaccurate
                information
              </li>
              <li>
                <strong>Deletion:</strong> Request deletion of your account and
                associated data
              </li>
              <li>
                <strong>Export:</strong> Download your verification history and
                results
              </li>
              <li>
                <strong>Objection:</strong> Object to processing of your
                personal data
              </li>
              <li>
                <strong>Portability:</strong> Receive your data in a
                machine-readable format
              </li>
            </ul>
            <p className="text-muted-foreground mt-4">
              To exercise these rights, contact us at{" "}
              <a
                href="mailto:support@verfmail.com"
                className="text-primary hover:underline"
              >
                support@verfmail.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Security</h2>
            <p className="text-muted-foreground mb-4">
              We implement industry-standard security measures to protect your
              data:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>TLS/SSL encryption for all data in transit</li>
              <li>Encryption at rest for sensitive data</li>
              <li>Regular security audits and vulnerability assessments</li>
              <li>Access controls and authentication (Clerk)</li>
              <li>Secure password hashing (bcrypt)</li>
              <li>Regular backups with encryption</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              9. Third-Party Services
            </h2>
            <p className="text-muted-foreground mb-4">
              Our Service uses the following third-party providers:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Clerk:</strong> Authentication and user management
              </li>
              <li>
                <strong>PayPal:</strong> Payment processing
              </li>
              <li>
                <strong>Vercel:</strong> Frontend hosting and CDN
              </li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Each provider has their own privacy policy governing their use of
              your information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              10. International Data Transfers
            </h2>
            <p className="text-muted-foreground">
              Your data may be processed in countries outside your country of
              residence. We ensure appropriate safeguards are in place to
              protect your data in compliance with applicable data protection
              laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              11. Children's Privacy
            </h2>
            <p className="text-muted-foreground">
              Our Service is not intended for users under the age of 18. We do
              not knowingly collect personal information from children. If you
              believe we have collected information from a child, please contact
              us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              12. Changes to This Policy
            </h2>
            <p className="text-muted-foreground">
              We may update this Privacy Policy from time to time. We will
              notify you of significant changes via email or through the
              Service. Your continued use of the Service after changes become
              effective constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">13. Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have questions about this Privacy Policy or our data
              practices, please contact us:
            </p>
            <div className="rounded-lg border bg-card p-6">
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
                <strong>Response Time:</strong> We aim to respond within 48
                hours
              </p>
            </div>
          </section>

          <section className="border-t pt-8">
            <p className="text-sm text-muted-foreground">
              This Privacy Policy is effective as of{" "}
              {new Date().toLocaleDateString()} and applies to all users of our
              Service.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
