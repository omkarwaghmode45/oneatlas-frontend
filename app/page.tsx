import { BuilderShell } from "@/components/builder/builder-shell";
import { Container } from "@/components/layout/container";
import { PageShell } from "@/components/layout/page-shell";
import { CtaSection } from "@/components/sections/cta-section";
import { EnterpriseSecuritySection } from "@/components/sections/enterprise-security-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ModelsSection } from "@/components/sections/models-section";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { RolesSection } from "@/components/sections/roles-section";
import { TemplatesShowcase } from "@/components/sections/templates-showcase";
import { WorkflowSection } from "@/components/sections/workflow-section";
import { SectionHeading } from "@/components/sections/section-heading";

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <WorkflowSection />
      <ModelsSection />
      <TemplatesShowcase />
      <RolesSection />
      <EnterpriseSecuritySection />
      <section id="builder" className="py-20">
        <Container>
          <SectionHeading eyebrow="Builder shell" title="The runtime app remains live, editable, and version-aware." description="A three-panel operating surface for schema inspection, live app previews, properties, deployment state, and conversational mutations." />
          <div className="mt-10"><BuilderShell /></div>
        </Container>
      </section>
      <PricingPreview />
      <FaqSection />
      <CtaSection />
    </PageShell>
  );
}
