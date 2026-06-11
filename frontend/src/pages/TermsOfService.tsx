import LegalPageLayout from "@/components/LegalPageLayout";
import { COMPANY } from "@/lib/company";

const TermsOfService = () => {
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
      title="Terms and Conditions"
      subtitle={`${COMPANY.brand} (${COMPANY.tagline}) · Effective Date: ${COMPANY.effectiveDate}`}
      sections={[
        {
          title: "Introduction",
          content: (
            <p>
              These Terms and Conditions (&ldquo;Terms&rdquo;) govern your use of the{" "}
              {COMPANY.brand} platform, owned and operated by {COMPANY.legalName}{" "}
              (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;).
              By accessing or using our website and services, you agree to comply with these Terms.
            </p>
          ),
        },
        {
          title: "1. About Us",
          content: (
            <p>
              {COMPANY.brand} is a digital platform operated by {COMPANY.legalName}, providing
              advertising, marketing, and related digital services.
            </p>
          ),
        },
        {
          title: "2. Eligibility",
          content: (
            <>
              <p>By using our services, you confirm that:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>You are at least 18 years of age</li>
                <li>You are legally capable of entering into binding contracts</li>
                <li>You provide accurate and complete information</li>
              </ul>
            </>
          ),
        },
        {
          title: "3. Scope of Services",
          content: (
            <>
              <p>{COMPANY.brand} offers:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Digital advertising services</li>
                <li>Campaign management solutions</li>
                <li>Traffic distribution and marketing tools</li>
              </ul>
              <p className="pt-2">We reserve the right to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Modify, suspend, or discontinue services at any time</li>
                <li>Reject or remove any campaign at our discretion</li>
              </ul>
            </>
          ),
        },
        {
          title: "4. User Responsibilities",
          content: (
            <>
              <p>You agree:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Not to misuse the platform</li>
                <li>Not to engage in unlawful or fraudulent activities</li>
                <li>Not to upload malicious code or harmful content</li>
              </ul>
              <p className="pt-2">You are responsible for:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>All content and campaigns submitted</li>
                <li>Ensuring compliance with applicable laws</li>
              </ul>
            </>
          ),
        },
        {
          title: "5. Prohibited Activities & Content Policy",
          content: (
            <>
              <p>{COMPANY.brand} maintains strict compliance standards. The following are strictly prohibited:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Gambling, betting, or gaming services</li>
                <li>Adult, pornographic, or explicit content</li>
                <li>Illegal financial services, Ponzi schemes, or scams</li>
                <li>Unauthorized cryptocurrency services, ICOs, or misleading financial promotions</li>
                <li>Any activity violating Indian law or international regulations</li>
              </ul>
              <p className="pt-2">We reserve the right to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Reject advertisements</li>
                <li>Suspend accounts</li>
                <li>Report violations to authorities</li>
              </ul>
            </>
          ),
        },
        {
          title: "6. Advertising Policy",
          content: (
            <ul className="list-disc pl-5 space-y-1">
              <li>All advertisements must comply with applicable laws and ethical standards</li>
              <li>Advertisers are solely responsible for their content</li>
              <li>Misleading, deceptive, or harmful ads are not allowed</li>
            </ul>
          ),
        },
        {
          title: "7. Payments, Billing & Refunds",
          content: (
            <ul className="list-disc pl-5 space-y-1">
              <li>All payments must be made as per agreed terms</li>
              <li>Payments are non-refundable, unless otherwise stated in writing</li>
              <li>Services may be suspended for non-payment</li>
              <li>Applicable taxes (including GST) will be charged</li>
            </ul>
          ),
        },
        {
          title: "8. Intellectual Property",
          content: (
            <>
              <p>
                All platform content, branding, and materials are owned by{" "}
                {COMPANY.legalName}.
              </p>
              <p>Unauthorized use, reproduction, or distribution is strictly prohibited.</p>
            </>
          ),
        },
        {
          title: "9. Third-Party Services",
          content: (
            <>
              <p>We may integrate third-party services. We are not responsible for:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Their content or practices</li>
                <li>Any losses arising from their use</li>
              </ul>
            </>
          ),
        },
        {
          title: "10. Disclaimer of Warranties",
          content: (
            <>
              <p>Services are provided &ldquo;as is&rdquo; without warranties of any kind.</p>
              <p>We do not guarantee:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Continuous service availability</li>
                <li>Specific advertising results</li>
              </ul>
            </>
          ),
        },
        {
          title: "11. Limitation of Liability",
          content: (
            <>
              <p>{COMPANY.legalName} shall not be liable for:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Indirect or consequential damages</li>
                <li>Loss of revenue, data, or business</li>
                <li>Campaign performance outcomes</li>
              </ul>
            </>
          ),
        },
        {
          title: "12. Indemnification",
          content: (
            <>
              <p>You agree to indemnify and hold harmless the Company against any claims arising from:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Your use of the platform</li>
                <li>Your violation of these Terms</li>
              </ul>
            </>
          ),
        },
        {
          title: "13. Termination",
          content: (
            <>
              <p>We may suspend or terminate access:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>For violations of these Terms</li>
                <li>For regulatory or legal reasons</li>
              </ul>
            </>
          ),
        },
        {
          title: "14. Force Majeure",
          content: (
            <p>
              We are not responsible for delays or failures due to events beyond our control,
              including natural disasters or technical failures.
            </p>
          ),
        },
        {
          title: "15. Governing Law & Jurisdiction",
          content: (
            <>
              <p>These Terms shall be governed by the laws of India.</p>
              <p>
                All disputes shall fall under the exclusive jurisdiction of courts in Bangalore,
                India.
              </p>
            </>
          ),
        },
        {
          title: "16. Changes to Terms",
          content: (
            <p>
              We reserve the right to update these Terms at any time. Continued use indicates
              acceptance of updated Terms.
            </p>
          ),
        },
        {
          title: "17. Contact Information",
          content: contactBlock,
        },
      ]}
    />
  );
};

export default TermsOfService;
