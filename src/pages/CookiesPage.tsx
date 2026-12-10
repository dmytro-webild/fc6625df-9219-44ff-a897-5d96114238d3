import Reveal from "@/components/kit/Reveal";

export default function CookiesPage() {
  return (
    <div className="py-[var(--section-space)] bg-background text-foreground">
      <div className="w-[var(--container)] mx-auto max-w-4xl px-4">
        <Reveal variant="fade" delay={0.1}>
          <div className="mb-10 border-b border-border pb-6">
            <span className="inline-block px-3 py-1 bg-[#028FCF]/10 text-[#028FCF] font-mono text-xs uppercase tracking-wider mb-3 rounded-full w-fit">
              Legal &amp; Governance
            </span>
            <h1 className="text-[length:var(--text-h1)] text-[#102C3A] font-heading font-semibold leading-tight mt-1">
              Cookie &amp; Local Storage Policy
            </h1>
            <p className="text-xs text-muted-foreground mt-2 font-mono">
              Effective Date: December 2026 | Prime Medical Casualty Group (PMCG)
            </p>
          </div>
        </Reveal>

        <div className="space-y-6 text-[length:var(--text-body)] leading-relaxed">
          <Reveal variant="up" delay={0.15}>
            <section className="bg-card p-6 md:p-8 rounded-[var(--radius-card)] border border-border shadow-xs hover:border-[#028FCF] transition-all">
              <h2 className="text-xl font-bold text-[#102C3A] mb-3">1. Essential Operations Only</h2>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                PMCG operates a Privacy-First digital platform. We do not place invasive cross-site tracking cookies or advertising pixels on visitor devices.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Only essential technical tokens (such as user interface session state or reduced-motion preferences) are used to ensure responsive website performance.
              </p>
            </section>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <section className="bg-card p-6 md:p-8 rounded-[var(--radius-card)] border border-border shadow-xs hover:border-[#028FCF] transition-all">
              <h2 className="text-xl font-bold text-[#102C3A] mb-3">2. 3D &amp; Performance Preferences</h2>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                Our site offers interactive 3D visualisations with full fallback states for visitors who have enabled reduced-motion settings in their browser or operating system settings.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                No geolocation tracking, biometric scanning, or optional consent profiling is required to access location paths, contact numbers, or emergency department directions.
              </p>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
