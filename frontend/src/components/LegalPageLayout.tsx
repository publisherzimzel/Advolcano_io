import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

type Section = {
  title: string;
  content: React.ReactNode;
};

type LegalPageLayoutProps = {
  title: string;
  subtitle: string;
  sections: Section[];
};

const LegalPageLayout = ({ title, subtitle, sections }: LegalPageLayoutProps) => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-6 py-12 max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">{title}</h1>
          <p className="text-muted-foreground">{subtitle}</p>
        </header>

        <div className="space-y-8 text-sm md:text-base leading-relaxed text-muted-foreground">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold text-foreground mb-3">{section.title}</h2>
              <div className="space-y-3">{section.content}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LegalPageLayout;
