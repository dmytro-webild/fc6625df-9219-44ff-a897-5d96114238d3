import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";

export default function EmployersPage() {
  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      {/* Header Banner */}
      <section className="w-[var(--container)] mx-auto px-4 py-12 border-b border-border">
        <p className="font-mono text-xs uppercase tracking-wider text-[#028FCF] mb-3">
          Corporate & Workplace Health
        </p>
        <h1 className="text-[length:var(--text-h1)] font-heading leading-none text-[#102C3A]">
          Injury on Duty (IOD) & Occupational Health
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground text-base">
          PMCG provides streamlined COIDA statutory management and immediate 24/7 emergency medical care for workplace injuries across our Netcare N17, Pretoria East, and Kroon Hospital casualty units.
        </p>
      </section>

      {/* COIDA & IOD Services Grid */}
      <section className="w-[var(--container)] mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-start justify-between mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#028FCF] mb-2">
              01 / Statutory Workplace Care
            </p>
            <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-[#102C3A]">
              End-to-End COIDA & IOD Coordination
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground text-sm mt-4 md:mt-0">
            Removing the administrative burden for HR directors, safety managers, and Compensation Fund submissions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-border p-6 bg-card flex flex-col justify-between hover:border-[#028FCF] transition-all">
            <div>
              <div className="w-8 h-8 rounded-full bg-[#028FCF]/10 text-[#028FCF] flex items-center justify-center font-mono font-bold text-xs mb-4">
                01
              </div>
              <h3 className="text-xl font-semibold text-[#102C3A] mb-2">
                Immediate Emergency Resuscitation
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                Injured employees receive priority emergency medical triage and acute casualty stabilization 24 hours a day at N17 Springs, Pretoria East, or Kroon Hospital.
              </p>
            </div>
            <div className="border-t border-border pt-3">
              <span className="font-mono text-[0.65rem] uppercase text-[#028FCF]">24/7 Emergency Casualty Bay</span>
            </div>
          </div>

          <div className="border border-border p-6 bg-card flex flex-col justify-between hover:border-[#DF007F] transition-all">
            <div>
              <div className="w-8 h-8 rounded-full bg-[#DF007F]/10 text-[#DF007F] flex items-center justify-center font-mono font-bold text-xs mb-4">
                02
              </div>
              <h3 className="text-xl font-semibold text-[#102C3A] mb-2">
                COIDA W.Cl.2 Form & Statutory Documentation
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                Our practice coordinators issue first medical reports (W.Cl.2), progress reports, and final medical assessments to ensure full Compensation Commissioner compliance.
              </p>
            </div>
            <div className="border-t border-border pt-3">
              <span className="font-mono text-[0.65rem] uppercase text-[#DF007F]">Lead Coordinator: Nomvula Dlamini</span>
            </div>
          </div>

          <div className="border border-border p-6 bg-card flex flex-col justify-between hover:border-[#79B947] transition-all">
            <div>
              <div className="w-8 h-8 rounded-full bg-[#79B947]/10 text-[#79B947] flex items-center justify-center font-mono font-bold text-xs mb-4">
                03
              </div>
              <h3 className="text-xl font-semibold text-[#102C3A] mb-2">
                Return-to-Work & Rehabilitation Pathways
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                Structured medical fitness-for-duty evaluations, modified duty recommendations, and specialist referral management to reduce workplace absenteeism.
              </p>
            </div>
            <div className="border-t border-border pt-3">
              <span className="font-mono text-[0.65rem] uppercase text-[#79B947]">Workplace Continuity</span>
            </div>
          </div>
        </div>
      </section>

      {/* Occupational Health & Corporate Wellness */}
      <section className="bg-[#EBF3F8] py-16 border-y border-border">
        <div className="w-[var(--container)] mx-auto px-4">
          <p className="font-mono text-xs uppercase tracking-wider text-[#F29B01] mb-2">
            02 / Occupational Health
          </p>
          <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-[#102C3A] mb-8">
            Occupational Health & Wellness Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-background p-6 border border-border">
              <h3 className="text-xl font-semibold text-[#102C3A] mb-3">Pre-Employment & Periodic Screenings</h3>
              <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                Comprehensive physical examinations, audiometric testing, spirometry (lung function), and baseline biological monitoring for industrial and corporate workforces.
              </p>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F29B01]" />
                  <span>Customized Annexure 3 medical certificates of fitness</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F29B01]" />
                  <span>Executive health assessments & cardiovascular screening</span>
                </li>
              </ul>
            </div>

            <div className="bg-background p-6 border border-border">
              <h3 className="text-xl font-semibold text-[#102C3A] mb-3">On-Site Wellness Days & Health Camps</h3>
              <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                Mobile clinical teams conduct preventative health screening days, glucose/cholesterol checks, blood pressure monitoring, and emergency health literacy workshops for employees.
              </p>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#79B947]" />
                  <span>On-site nursing & emergency practitioner teams</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#79B947]" />
                  <span>Anonymized executive reporting on workplace risk profiles</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Employer Inquiry Form */}
      <div id="contact" className="pt-12">
        <ContactUnderlineForm
          title="Employer & Corporate Health Enquiry"
          fields={[
            {
              name: "fullName",
              label: "HR / Safety Manager Name",
              type: "text",
              placeholder: "Your name",
              required: true,
            },
            {
              name: "company",
              label: "Company / Employer Name",
              type: "text",
              placeholder: "Company name",
              required: true,
            },
            {
              name: "email",
              label: "Corporate Email",
              type: "email",
              placeholder: "",
              required: true,
            },
            {
              name: "phone",
              label: "Direct Phone Number",
              type: "tel",
              placeholder: "",
              required: true,
            },
            {
              name: "message",
              label: "Workplace Health / IOD Requirements",
              type: "textarea",
              placeholder: "Describe your company size, location, and IOD or occupational health needs",
              required: true,
            },
          ]}
          button={{ text: "Submit Employer Enquiry" }}
        />
      </div>
    </div>
  );
}
