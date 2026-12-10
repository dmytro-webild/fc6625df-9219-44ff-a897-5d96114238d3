import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import Media from "@/components/kit/Media";

export default function GovernancePage() {
  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      {/* Header Banner */}
      <section className="w-[var(--container)] mx-auto px-4 py-12 border-b border-border">
        <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3">
          Clinical Governance & Hospital Leadership
        </p>
        <h1 className="text-[length:var(--text-h1)] font-heading leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
          Emergency Department Partnership & Governance
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
          PMCG partners with hospital leadership to deliver complete clinical oversight, 24/7 doctor staffing, continuous Morbidity & Mortality audits, and patient safety metrics across Netcare N17, Netcare Pretoria East, and Netcare Kroon Hospital.
        </p>
      </section>

      {/* "Learning from practice. Improving together." Section (M&M Process & Approved Training Photos) */}
      <section className="w-[var(--container)] mx-auto px-4 py-[var(--section-space)]">
        <div className="border border-border bg-card rounded-[var(--radius-card)] text-card-foreground overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[460px] overflow-hidden bg-muted">
              <Media
                src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404635-ss4duo4s.jpg"
                alt="Prime Medical Casualty Group Multidisciplinary Staff and Clinical Leadership in Training Session"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center">
              <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3">
                Monthly M&M Audit Process
              </span>
              <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground mb-4">
                Learning from practice. Improving together.
              </h2>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-6">
                Every casualty unit managed by PMCG holds structured monthly Morbidity & Mortality (M&M) meetings. Led by our clinical directors, emergency doctors and nursing leads analyze complex cases, diagnostic decisions, and resuscitation pathways in a non-punitive, reflective environment to drive continuous quality improvement.
              </p>
              
              {/* Privacy Safeguard Highlight */}
              <div className="bg-background p-4 border border-border rounded-[var(--radius-image)] mb-6">
                <div className="flex items-center gap-2 mb-1 text-foreground font-heading text-[length:var(--text-small)] font-semibold uppercase tracking-wider">
                  <svg className="w-4 h-4 fill-accent" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v4a1 1 0 102 0V7z" clipRule="evenodd" />
                  </svg>
                  Patient Privacy & Data Protection
                </div>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                  All M&M case reviews are strictly de-identified. In accordance with HPCSA guidelines and POPIA compliance, no sensitive patient data, individual patient identity, or internal confidential minutes are exposed or made public.
                </p>
              </div>

              <a href="#governance-pillars" className="btn-primary btn-sm self-start">
                Discuss Hospital Management &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Detailed M&M Meeting Workflow Steps */}
        <div id="governance-pillars" className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
          <div className="border border-border p-[clamp(1.25rem,2vw,1.5rem)] bg-card text-card-foreground rounded-[var(--radius-card)]">
            <span className="rounded-full bg-secondary px-3 py-0.5 text-[length:var(--text-small)] text-secondary-foreground inline-block mb-2">
              Step 01 / Case Selection & Anonymization
            </span>
            <h3 className="text-[length:var(--text-h3)] font-heading text-foreground mt-2 mb-2">
              Objective Clinical Review
            </h3>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              Cases involving high acuity, complex resuscitation, or diagnostic ambiguity are compiled and anonymized by clinical leads to ensure focus remains purely on medical protocols.
            </p>
          </div>

          <div className="border border-border p-[clamp(1.25rem,2vw,1.5rem)] bg-card text-card-foreground rounded-[var(--radius-card)]">
            <span className="rounded-full bg-secondary px-3 py-0.5 text-[length:var(--text-small)] text-secondary-foreground inline-block mb-2">
              Step 02 / Multidisciplinary Dialogue
            </span>
            <h3 className="text-[length:var(--text-h3)] font-heading text-foreground mt-2 mb-2">
              Peer Discussion & Reflection
            </h3>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              Physicians, registrars, and nursing managers review clinical timelines together, benchmarking decisions against international trauma and emergency medicine guidelines.
            </p>
          </div>

          <div className="border border-border p-[clamp(1.25rem,2vw,1.5rem)] bg-card text-card-foreground rounded-[var(--radius-card)]">
            <span className="rounded-full bg-secondary px-3 py-0.5 text-[length:var(--text-small)] text-secondary-foreground inline-block mb-2">
              Step 03 / Protocol Refinement
            </span>
            <h3 className="text-[length:var(--text-h3)] font-heading text-foreground mt-2 mb-2">
              Empirical Unit Improvements
            </h3>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              Actionable insights are translated directly into updated unit triage checklists, equipment readiness standards, and staff clinical orientation protocols.
            </p>
          </div>
        </div>
      </section>

      {/* Four Governance Pillars */}
      <section className="py-[var(--section-space)] border-t border-border bg-card/40">
        <div className="w-[var(--container)] mx-auto px-4">
          <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3">
            Clinical Quality Infrastructure
          </p>
          <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground mb-8">
            Four Pillars of PMCG Governance
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--gap)]">
            <div className="border border-border p-[clamp(1.5rem,2.5vw,2rem)] bg-card text-card-foreground rounded-[var(--radius-card)]">
              <span className="text-[length:var(--text-small)] text-muted-foreground font-semibold uppercase tracking-wider block mb-2">
                Governance Pillar 01
              </span>
              <h3 className="text-[length:var(--text-h3)] font-heading text-foreground mb-4">
                Monthly Morbidity & Mortality (M&M) Audits
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-4">
                Every PMCG unit conducts mandatory monthly peer-led M&M audit sessions to review high-acuity cases, diagnostic decisions, and treatment outcomes in a reflective environment.
              </p>
              <ul className="space-y-2 text-[length:var(--text-small)] text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Multidisciplinary case reviews with nursing & specialist staff</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Standardized documentation & clinical outcome tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Strict patient data confidentiality & de-identified case presentation</span>
                </li>
              </ul>
            </div>

            <div className="border border-border p-[clamp(1.5rem,2.5vw,2rem)] bg-card text-card-foreground rounded-[var(--radius-card)]">
              <span className="text-[length:var(--text-small)] text-muted-foreground font-semibold uppercase tracking-wider block mb-2">
                Governance Pillar 02
              </span>
              <h3 className="text-[length:var(--text-h3)] font-heading text-foreground mb-4">
                Medical Director & Clinical Leadership
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-4">
                We appoint experienced senior emergency physicians to lead each casualty unit, ensuring seamless integration with hospital executive boards and specialist call rosters.
              </p>
              <ul className="space-y-2 text-[length:var(--text-small)] text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Direct operational liaison with hospital general managers</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Specialist referral network coordination & escalation pathways</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Strict adherence to HPCSA & SASOG clinical guidelines</span>
                </li>
              </ul>
            </div>

            <div className="border border-border p-[clamp(1.5rem,2.5vw,2rem)] bg-card text-card-foreground rounded-[var(--radius-card)]">
              <span className="text-[length:var(--text-small)] text-muted-foreground font-semibold uppercase tracking-wider block mb-2">
                Governance Pillar 03
              </span>
              <h3 className="text-[length:var(--text-h3)] font-heading text-foreground mb-4">
                Quality Metrics & Triage Efficiency
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-4">
                Our clinical management protocols monitor real-time triage categorization ratios, door-to-doctor times, and acute clinical performance metrics.
              </p>
              <ul className="space-y-2 text-[length:var(--text-small)] text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Transparent dashboard reporting for hospital executives</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Continuous patient feedback & complaint resolution auditing</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Infection control & environmental safety compliance</span>
                </li>
              </ul>
            </div>

            <div className="border border-border p-[clamp(1.5rem,2.5vw,2rem)] bg-card text-card-foreground rounded-[var(--radius-card)]">
              <span className="text-[length:var(--text-small)] text-muted-foreground font-semibold uppercase tracking-wider block mb-2">
                Governance Pillar 04
              </span>
              <h3 className="text-[length:var(--text-h3)] font-heading text-foreground mb-4">
                Doctor Staffing & Credentialing Stability
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-4">
                PMCG maintains a thoroughly vetted pool of qualified emergency doctors, guaranteeing 100% shift coverage across Netcare N17, Pretoria East, and Kroon Hospital.
              </p>
              <ul className="space-y-2 text-[length:var(--text-small)] text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Rigorous credentialing & ATLS/ACLS qualification verification</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Structured orientation & unit-specific clinical onboarding</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Continuous CPD point completion requirements</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Spotlight */}
      <section className="py-[var(--section-space)] border-t border-border">
        <div className="w-[var(--container)] mx-auto px-4">
          <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3">
            Governance Directors
          </p>
          <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground mb-8">
            Clinical Audit & Governance Leaders
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--gap)]">
            <div className="flex gap-6 bg-card text-card-foreground p-[clamp(1.25rem,2vw,1.75rem)] border border-border rounded-[var(--radius-card)] items-center">
              <Media
                src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256519-r61rvszn.jpg"
                alt="Dr Therese Van Graan - Head of Clinical Governance & Audits"
                className="w-20 h-20 sm:w-24 sm:h-24 object-cover shrink-0 rounded-full"
              />
              <div>
                <h3 className="font-heading text-[length:calc(var(--text-h3)*0.85)] text-foreground">Dr Therese Van Graan</h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground uppercase tracking-wider font-medium mb-2">
                  Head of Clinical Governance & Audits
                </p>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  Overseeing unit quality assurance, M&M meeting structures, and evidence-based emergency practice across PMCG partner facilities.
                </p>
              </div>
            </div>

            <div className="flex gap-6 bg-card text-card-foreground p-[clamp(1.25rem,2vw,1.75rem)] border border-border rounded-[var(--radius-card)] items-center">
              <Media
                src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256518-l79a78xz.jpg"
                alt="Dr Tyler McKee - Medical Operations Director"
                className="w-20 h-20 sm:w-24 sm:h-24 object-cover shrink-0 rounded-full"
              />
              <div>
                <h3 className="font-heading text-[length:calc(var(--text-h3)*0.85)] text-foreground">Dr Tyler McKee</h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground uppercase tracking-wider font-medium mb-2">
                  Medical Operations Director
                </p>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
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
