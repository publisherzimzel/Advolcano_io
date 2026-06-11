import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Youtube } from "lucide-react";
import { COMPANY } from "@/lib/company";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Platform: ["Ad Formats", "Features", "Pricing", "Documentation"],
    Company: ["About Us", "Careers", "Blog", "Press Kit"],
    Resources: ["Help Center", "API Docs", "Case Studies", "Webinars"],
    Legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms and Conditions", href: "/terms" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="relative border-t border-border overflow-hidden">
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -translate-x-1/2" />

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">
              <span className="gradient-text">AdVolcano</span>
            </h3>
            <p className="text-muted-foreground mb-6">
              Next-gen ad network connecting advertisers with premium publishers worldwide.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg glass-card flex items-center justify-center hover:border-primary/50 transition-all hover:scale-110"
                >
                  <social.icon className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => {
                  const label = typeof link === "string" ? link : link.label;
                  const href = typeof link === "string" ? "#" : link.href;

                  return (
                    <li key={label}>
                      {href.startsWith("/") ? (
                        <Link
                          to={href}
                          className="text-muted-foreground hover:text-primary transition-colors text-sm"
                        >
                          {label}
                        </Link>
                      ) : (
                        <a
                          href={href}
                          className="text-muted-foreground hover:text-primary transition-colors text-sm"
                        >
                          {label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8">
          <div className="mb-6 text-center">
            <p className="text-muted-foreground text-sm font-medium mb-1">
              {COMPANY.tagline}
            </p>
            <address className="text-muted-foreground text-sm not-italic">
              <span className="block font-medium text-foreground/90 mb-1">
                {COMPANY.legalName}
              </span>
              {COMPANY.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="text-muted-foreground text-sm mt-3">
              <a href={`mailto:${COMPANY.email}`} className="hover:text-primary transition-colors">
                {COMPANY.email}
              </a>
              {" · "}
              <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="hover:text-primary transition-colors">
                {COMPANY.phone}
              </a>
            </p>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              © {currentYear} AdVolcano.io. All rights reserved.
            </p>
            <p className="text-muted-foreground text-sm">
              Powered by advanced RTB technology · 99.9% uptime guaranteed
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
