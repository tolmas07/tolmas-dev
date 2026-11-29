"use client";

import { useState } from "react";
import { Locale } from "@/lib/i18n";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { ServicesAndPricing } from "./ServicesAndPricing";
import { CostCalculator } from "./CostCalculator";
import { PortfolioSection } from "./PortfolioSection";
import { VibeCodingAdvantage } from "./VibeCodingAdvantage";
import { AboutAndTrust } from "./AboutAndTrust";
import { SeoAndFaqSection } from "./SeoAndFaqSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { MobileStickyBar } from "./MobileStickyBar";

interface LandingPageProps {
  locale: Locale;
  jsonLdScripts: object[];
}

export function LandingPage({ locale, jsonLdScripts }: LandingPageProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string>("corporate");
  const [formPrefill, setFormPrefill] = useState<{
    version: number;
    projectType?: string;
    message?: string;
  }>({ version: 0 });

  return (
    <>
      {jsonLdScripts.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <Header locale={locale} />

      <main className="flex-1">
        <Hero locale={locale} />
        <ServicesAndPricing
          locale={locale}
          onSelectPlan={(planId) => setSelectedPlanId(planId)}
        />
        <CostCalculator
          locale={locale}
          selectedTypeId={selectedPlanId}
          onTypeChange={(id) => setSelectedPlanId(id)}
          onSendToForm={(brief) =>
            setFormPrefill((prev) => ({
              version: prev.version + 1,
              projectType: brief.projectType,
              message: brief.summary,
            }))
          }
        />
        <PortfolioSection
          locale={locale}
          onOrderSimilar={(projectTitle) =>
            setFormPrefill((prev) => ({
              version: prev.version + 1,
              message:
                locale === "ru"
                  ? `Интересует проект, похожий на «${projectTitle}».`
                  : locale === "uz"
                  ? `«${projectTitle}» loyihasiga o‘xshash sayt kerak.`
                  : `I am interested in a project similar to "${projectTitle}".`,
            }))
          }
        />
        <VibeCodingAdvantage locale={locale} />
        <AboutAndTrust locale={locale} />
        <SeoAndFaqSection locale={locale} />
        <ContactSection
          key={formPrefill.version}
          locale={locale}
          prefilledProjectType={formPrefill.projectType}
          prefilledMessage={formPrefill.message}
        />
      </main>

      <Footer locale={locale} />
      <MobileStickyBar locale={locale} />
    </>
  );
}
