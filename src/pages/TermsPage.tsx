import Reveal from "@/components/kit/Reveal";

export default function TermsPage() {
  return (
    <div className="py-[var(--section-space)] bg-background text-foreground">
      <div className="w-[var(--container)] mx-auto max-w-4xl px-4">
        <Reveal variant="fade" delay={0.1}>
          <div className="mb-10 border-b border-border pb-6">
            <span className="inline-block px-3 py-1 bg-[#028FCF]/10 text-[#028FCF] font-mono text-xs uppercase tracking-wider mb-3 rounded-full w-fit">
              Legal &amp; Governance
            </span>
            <h1 className="text-[length:var(--text-h1)] text-[#102C3A] font-heading font-semibold leading-tight mt-1">
              Terms of Service &amp; Emergency Access Guidance
            </h1>
            <p className="text-xs text-muted-foreground mt-2 font-mono">
              Effective Date: December 2026 | Prime Medical Casualty Group (PMCG)
            </p>
          </div>
        </Reveal>

        <div className="space-y-6 text-[length:var(--text-body)] leading-relaxed">
          <Reveal variant="up" delay={0.15}>
            <section className="bg-card p-6 md:p-8 rounded-[var(--radius-card)] border border-border shadow-xs hover:border-[#028FCF] transition-all">
              <h2 className="text-xl font-bold text-[#102C3A] mb-3">1. Medical Information Notice</h2>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                The information provided on this website is for general educational, administrative, and clinical governance transparency purposes only. It does not constitute individual medical diagnosis or emergency medical triage advice.
              </p>
              <div className="bg-[#F29B01]/10 border-l-4 border-[#F29B01] p-4 rounded-r-[var(--radius-button)]">
                <p className="text-xs font-semibold text-[#102C3A]">Immediate Medical Emergency Notice:</p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  If you or someone near you is experiencing a life-threatening emergency, proceed directly to the nearest hospital emergency department or call your local ambulance service immediately.
                </p>
              </div>
            </section>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <section className="bg-card p-6 md:p-8 rounded-[var(--radius-card)] border border-border shadow-xs hover:border-[#028FCF] transition-all">
              <h2 className="text-xl font-bold text-[#102C3A] mb-3">2. Hospital Unit Casualty Access</h2>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                PMCG operates emergency casualty units within Netcare N17 Hospital (Springs), Netcare Pretoria East Hospital, and Netcare Kroon Hospital (Kroonstad).
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Triage and admission follow established South African Triage Scale (SATS) protocols. Emergency care is provided 24 hours a day, 7 days a week.
              </p>
            </section>
          </Reveal>

          <Reveal variant="up" delay={0.25}>
            <section className="bg-card p-6 md:p-8 rounded-[var(--radius-card)] border border-border shadow-xs hover:border-[#028FCF] transition-all">
              <h2 className="text-xl font-bold text-[#102C3A] mb-3">3. Contact &amp; General Enquiries</h2>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                For administrative enquiries, clinical governance coordination, or employer IOD services, contact our central email recipient:
              </p>
              <a href="mailto:Cordelia@casualtygroup.co.za" className="btn-link text-xs text-[#028FCF] font-medium">
                Cordelia@casualtygroup.co.za
              </a>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
