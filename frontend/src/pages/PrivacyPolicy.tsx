import LegalPageLayout from "@/components/LegalPageLayout";
import { COMPANY } from "@/lib/company";

const PrivacyPolicy = () => {
  const contactBlock = (
    <>
      <p>
        Email:{" "}
        <a href={`mailto:${COMPANY.email}`} className="text-primary hover:underline">
          {COMPANY.email}
        </a>
      </p>
      <p>Phone: {COMPANY.phone}</p>
      <p>{COMPANY.legalName}</p>
      {COMPANY.addressLines.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </>
  );

  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle={`${COMPANY.brand} (${COMPANY.tagline}) · Effective Date: ${COMPANY.effectiveDate}`}
      sections={[
        {
          title: "1. About This Policy",
          content: (
            <p>
              This Privacy Policy explains how {COMPANY.brand}, operated by{" "}
              {COMPANY.legalName} (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or
              &ldquo;us&rdquo;), collects, uses, and protects your information. This policy applies
              to all users of the {COMPANY.brand} platform and related services.
            </p>
          ),
        },
        {
          title: "2. Information We Collect",
          content: (
            <>
              <p className="font-medium text-foreground">a. Personal Information</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Business/company details</li>
              </ul>
              <p className="font-medium text-foreground pt-2">b. Financial Information</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Billing details</li>
                <li>Payment transaction data (processed securely via third-party providers)</li>
              </ul>
              <p className="font-medium text-foreground pt-2">c. Technical Data</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>IP address</li>
                <li>Browser and device information</li>
                <li>Usage data and analytics</li>
              </ul>
            </>
          ),
        },
        {
          title: "3. How We Use Your Information",
          content: (
            <ul className="list-disc pl-5 space-y-1">
              <li>Provide and manage advertising services</li>
              <li>Process transactions and billing</li>
              <li>Communicate updates and support</li>
              <li>Improve platform performance</li>
              <li>Detect and prevent fraud</li>
              <li>Comply with legal obligations</li>
            </ul>
          ),
        },
        {
          title: "4. Legal Basis for Processing",
          content: (
            <ul className="list-disc pl-5 space-y-1">
              <li>User consent</li>
              <li>Contractual necessity</li>
              <li>Legal compliance</li>
              <li>Legitimate business interests</li>
            </ul>
          ),
        },
        {
          title: "5. Data Sharing & Disclosure",
          content: (
            <>
              <p>We may share data with:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Payment processors</li>
                <li>Hosting and IT service providers</li>
                <li>Legal authorities when required</li>
              </ul>
              <p>We do not sell or rent your personal data.</p>
            </>
          ),
        },
        {
          title: "6. Data Retention",
          content: (
            <ul className="list-disc pl-5 space-y-1">
              <li>As long as necessary for services</li>
              <li>To comply with legal obligations</li>
              <li>To resolve disputes and enforce agreements</li>
            </ul>
          ),
        },
        {
          title: "7. Data Security",
          content: (
            <>
              <p>We implement appropriate safeguards, including:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Secure infrastructure</li>
                <li>Controlled access</li>
                <li>Industry-standard protection measures</li>
              </ul>
            </>
          ),
        },
        {
          title: "8. Cookies & Tracking",
          content: (
            <>
              <p>We use cookies to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Enhance user experience</li>
                <li>Analyze traffic and performance</li>
                <li>Improve services</li>
              </ul>
              <p>You can disable cookies through browser settings.</p>
            </>
          ),
        },
        {
          title: "9. User Rights",
          content: (
            <>
              <p>You have the right to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Access your data</li>
                <li>Request correction or deletion</li>
                <li>Withdraw consent</li>
                <li>Object to processing</li>
              </ul>
              <p>Contact us to exercise these rights.</p>
            </>
          ),
        },
        {
          title: "10. Restricted Business Policy",
          content: (
            <>
              <p>{COMPANY.brand} strictly prohibits usage for:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Gambling or betting services</li>
                <li>Adult or explicit content</li>
                <li>Illegal financial activities</li>
                <li>Unauthorized cryptocurrency or misleading investment schemes</li>
              </ul>
              <p>
                We actively monitor compliance and enforce strict action on violations.
              </p>
            </>
          ),
        },
        {
          title: "11. Third-Party Services",
          content: (
            <p>
              Third-party integrations may be used. Their policies govern their own data
              practices.
            </p>
          ),
        },
        {
          title: "12. Children's Privacy",
          content: (
            <p>
              Our services are not intended for users under 18. We do not knowingly collect
              children&apos;s data.
            </p>
          ),
        },
        {
          title: "13. International Data Transfers",
          content: <p>Data may be processed outside India with appropriate safeguards.</p>,
        },
        {
          title: "14. Updates to Policy",
          content: (
            <p>
              We may update this Privacy Policy periodically. Updates will be posted on this
              page.
            </p>
          ),
        },
        {
          title: "15. Contact Information",
          content: contactBlock,
        },
      ]}
    />
  );
};

export default PrivacyPolicy;
