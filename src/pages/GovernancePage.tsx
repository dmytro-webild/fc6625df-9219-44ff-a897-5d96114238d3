import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";

export default function GovernancePage() {
  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      {/* Header Banner */}
      <section className="w-[var(--container)] mx-auto px-4 py-12 border-b border-border">
        <p className="font-mono text-xs uppercase tracking-wider text-[#028FCF] mb-3">
          Clinical Governance & Hospital Leadership
        </p>
        <h1 className="text-[length:var(--text-h1)] font-heading leading-none text-[#102C3A]">
          Emergency Department Partnership & Governance
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground text-base">
          PMCG partners with hospital leadership to deliver complete clinical oversight, 24/7 doctor staffing, continuous Morbidity & Mortality audits, and patient safety metrics.
        </p>
      </section>

      {/* Featured Clinical Leadership Team Banner (Attached Image 2) */}
      <section className="w-[var(--container)] mx-auto px-4 py-12">
        <div className="border border-border bg-card rounded-[var(--radius-card)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 items-center shadow-md">
          <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[380px] overflow-hidden">
            <img
              src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404635-ss4duo4s.jpg"
              alt="Prime Medical Casualty Group Multidisciplinary Staff and Leadership"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 flex flex-col justify-center">
            <span className="inline-block px-3 py-1 bg-[#028FCF]/10 text-[#028FCF] font-mono text-xs uppercase tracking-wider mb-3 rounded-full w-fit">
              Peer-Led Quality Oversight
            </span>
            <h2 className="text-2xl font-bold text-[#102C3A] mb-3">
              Multidisciplinary Auditing & Protocol Excellence
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed mb-6">
              Our doctors, clinical coordinators, and nursing managers collaborate closely to establish transparent patient safety protocols and benchmark emergency clinical outcomes.
            </p>
            <a href="#contact" className="btn-primary btn-sm self-start">
              Discuss Hospital Management &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Governance Pillars Grid */}
      <section className="w-[var(--container)] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-border p-8 bg-card rounded-[var(--radius-card)]">
            <span className="font-mono text-xs text-[#028FCF] uppercase tracking-wider">
              Governance Pillar 01
            </span>
            <h2 className="text-2xl font-semibold text-[#102C3A] mt-2 mb-4">
              Monthly Morbidity & Mortality (M&M) Audits
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Every PMCG unit conducts mandatory monthly peer-led M&M audit sessions to review high-acuity cases, diagnostic decisions, and treatment outcomes in a reflective environment.
            </p>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#028FCF]" />
                <span>Multi-disciplinary case reviews with nursing & specialist staff</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#028FCF]" />
                <span>Standardized documentation & clinical outcome tracking</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#028FCF]" />
                <span>Actionable protocol updates based on empirical audit findings</span>
              </li>
            </ul>
          </div>

          <div className="border border-border p-8 bg-card rounded-[var(--radius-card)]">
            <span className="font-mono text-xs text-[#DF007F] uppercase tracking-wider">
              Governance Pillar 02
            </span>
            <h2 className="text-2xl font-semibold text-[#102C3A] mt-2 mb-4">
              Medical Director & Clinical Leadership
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              We appoint experienced senior emergency physicians to lead each casualty unit, ensuring seamless integration with hospital executive boards and specialist call rosters.
            </p>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#DF007F]" />
                <span>Direct operational liaison with hospital general managers</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#DF007F]" />
                <span>Specialist referral network coordination & escalation pathways</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#DF007F]" />
                <span>Strict adherence to HPCSA & SASOG clinical guidelines</span>
              </li>
            </ul>
          </div>

          <div className="border border-border p-8 bg-card rounded-[var(--radius-card)]">
            <span className="font-mono text-xs text-[#F29B01] uppercase tracking-wider">
              Governance Pillar 03
            </span>
            <h2 className="text-2xl font-semibold text-[#102C3A] mt-2 mb-4">
              Quality Metrics & Triage Efficiency
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Our clinical management software tracks real-time patient wait times, triage categorization ratios, and door-to-doctor clinical performance metrics.
            </p>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F29B01]" />
                <span>Real-time dashboard reporting for hospital executives</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F29B01]" />
                <span>Continuous patient satisfaction & complaint resolution tracking</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F29B01]" />
                <span>Infection control & environmental safety compliance</span>
              </li>
            </ul>
          </div>

          <div className="border border-border p-8 bg-card rounded-[var(--radius-card)]">
            <span className="font-mono text-xs text-[#79B947] uppercase tracking-wider">
              Governance Pillar 04
            </span>
            <h2 className="text-2xl font-semibold text-[#102C3A] mt-2 mb-4">
              Doctor Placement & Staffing Stability
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              PMCG maintains a vetted pool of qualified emergency doctors, guaranteeing 100% shift coverage without reliance on unverified locum staffing.
            </p>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#79B947]" />
                <span>Rigorous credentialing & ATLS/ACLS qualification verification</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#79B947]" />
                <span>Structured orientation & unit-specific clinical onboarding</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#79B947]" />
                <span>Continuous CME point completion requirements</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Leadership Team Spotlight */}
      <section className="bg-[#EBF3F8] py-16 border-y border-border">
        <div className="w-[var(--container)] mx-auto px-4">
          <p className="font-mono text-xs uppercase tracking-wider text-[#028FCF] mb-2">
            Governance Directors
          </p>
          <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-[#102C3A] mb-8">
            Clinical Audit & Governance Leaders
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-6 bg-background p-6 border border-border rounded-[var(--radius-card)] items-center">
              <img
                src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256519-r61rvszn.jpg"
                alt="Dr Therese Van Graan"
                className="w-24 h-24 object-cover shrink-0 rounded-full"
              />
              <div>
                <h3 className="font-semibold text-lg text-[#102C3A]">Dr Therese Van Graan</h3>
                <p className="font-mono text-xs text-[#DF007F] uppercase tracking-wider mb-2">
                  Head of Clinical Governance & Audits
                </p>
                <p className="text-xs text-muted-foreground">
                  Overseeing unit quality assurance, M&M meeting structures, and evidence-based emergency practice across PMCG partner facilities.
                </p>
              </div>
            </div>

            <div className="flex gap-6 bg-background p-6 border border-border rounded-[var(--radius-card)] items-center">
              <img
                src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256518-l79a78xz.jpg"
                alt="Dr Tyler McKee"
                className="w-24 h-24 object-cover shrink-0 rounded-full"
              />
              <div>
                <h3 className="font-semibold text-lg text-[#102C3A]">Dr Tyler McKee</h3>
                <p className="font-mono text-xs text-[#028FCF] uppercase tracking-wider mb-2">
                  Medical Operations Director
                </p>
                <p className="text-xs text-muted-foreground">
                  Leading doctor staffing, specialist communication, and acute resuscitation standards at Netcare partner units.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Inquiry Form */}
      <div id="contact" className="pt-12">
        <ContactUnderlineForm
          title="Hospital Management Partnership Enquiry"
          fields={[
            {
              name: "fullName",
              label: "Executive Name",
              type: "text",
              placeholder: "Hospital Director / General Manager",
              required: true,
            },
            {
              name: "email",
              label: "Official Email",
              type: "email",
              placeholder: "",
              required: true,
            },
            {
              name: "organization",
              label: "Hospital Group / Facility",
              type: "text",
              placeholder: "Hospital Facility Name",
              required: true,
            },
            {
              name: "message",
              label: "Partnership Requirements",
              type: "textarea",
              placeholder: "Describe your ED management or clinical governance needs",
              required: true,
            },
          ]}
          button={{ text: "Initiate Partnership Discussion" }}
        />
      </div>
    </div>
  );
}
