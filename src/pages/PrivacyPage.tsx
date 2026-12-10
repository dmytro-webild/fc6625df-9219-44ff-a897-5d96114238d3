import Reveal from "@/components/kit/Reveal";

export default function PrivacyPage() {
  return (
    <div className="py-[var(--section-space)] bg-background text-foreground">
      <div className="w-[var(--container)] mx-auto max-w-4xl px-4">
        <Reveal variant="fade" delay={0.1}>
          <div className="mb-10 border-b border-border pb-6">
            <span className="inline-block px-3 py-1 bg-[#028FCF]/10 text-[#028FCF] font-mono text-xs uppercase tracking-wider mb-3 rounded-full w-fit">
              Legal &amp; Governance
            </span>
            <h1 className="text-[length:var(--text-h1)] text-[#102C3A] font-heading font-semibold leading-tight mt-1">
              Privacy &amp; POPIA Compliance Policy
            </h1>
            <p className="text-xs text-muted-foreground mt-2 font-mono">
              Effective Date: December 2026 | Prime Medical Casualty Group (PMCG)
            </p>
          </div>
        </Reveal>

        <div className="space-y-6 text-[length:var(--text-body)] leading-relaxed">
          <Reveal variant="up" delay={0.15}>
            <section className="bg-card p-6 md:p-8 rounded-[var(--radius-card)] border border-border shadow-xs hover:border-[#028FCF] transition-all">
              <h2 className="text-xl font-bold text-[#102C3A] mb-3">1. Protection of Personal Information (POPIA)</h2>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                Prime Medical Casualty Group (PMCG) is committed to protecting the privacy, confidentiality, and dignity of our patients, hospital partners, healthcare professionals, and website visitors in full accordance with the Protection of Personal Information Act 4 of 2013 (POPIA) and HPCSA ethical guidelines.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We process personal information strictly for emergency clinical service delivery, medical recruitment, continuing medical education (CME) registrations, and authorised employer Injury on Duty (IOD) coordination.
              </p>
            </section>
          </Reveal>

          <Reveal variant="up" delay={0.2}>
            <section className="bg-card p-6 md:p-8 rounded-[var(--radius-card)] border border-border shadow-xs hover:border-[#028FCF] transition-all">
              <h2 className="text-xl font-bold text-[#102C3A] mb-3">2. Patient Data Confidentiality &amp; Case De-Identification</h2>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                All Morbidity &amp; Mortality (M&amp;M) reviews, clinical audit records, and casualty case presentations conducted within PMCG hospital units are strictly de-identified.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                No personal health information (PHI), patient identity, or internal confidential committee deliberations are ever published or exposed through public digital channels.
              </p>
            </section>
          </Reveal>

          <Reveal variant="up" delay={0.25}>
            <section className="bg-card p-6 md:p-8 rounded-[var(--radius-card)] border border-border shadow-xs hover:border-[#028FCF] transition-all">
              <h2 className="text-xl font-bold text-[#102C3A] mb-3">3. Candidate CV Encrypted Submissions</h2>
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                Curriculum vitae, qualifications, and HPCSA registration credentials submitted by medical practitioner applicants are encrypted and processed exclusively for vetting PMCG emergency department placements.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Information is retained only for active recruitment cycles or explicit candidate consent pools and is never shared with unauthorized third parties.
              </p>
            </section>
          </Reveal>

          <Reveal variant="up" delay={0.3}>
            <section className="bg-card p-6 md:p-8 rounded-[var(--radius-card)] border border-border shadow-xs hover:border-[#028FCF] transition-all">
              <h2 className="text-xl font-bold text-[#102C3A] mb-3">4. Information Officer Contact</h2>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                For POPIA information requests, data subject access queries, or privacy concerns, please contact our general administration office:
              </p>
              <div className="bg-background p-4 rounded-[var(--radius-button)] border border-border inline-block shadow-xs">
                <p className="text-xs font-semibold text-[#102C3A]">PMCG Privacy &amp; Compliance Office</p>
                <a href="mailto:Cordelia@casualtygroup.co.za" className="btn-link text-xs text-[#028FCF] mt-1 font-medium">
                  Cordelia@casualtygroup.co.za
                </a>
              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
