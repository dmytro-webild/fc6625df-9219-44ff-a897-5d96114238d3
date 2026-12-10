import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";

export default function EducationPage() {
  const lectures = [
    {
      title: "Acute Trauma Resuscitation & Airway Management",
      speaker: "Dr Tyler McKee",
      accreditation: "3 CPD Points (Category 1)",
      date: "Monthly Interactive Hybrid Lecture",
      description: "Advanced protocol review for difficult airway management, rapid sequence induction, and thoracic trauma stabilization in acute casualty settings.",
    },
    {
      title: "Paediatric Emergency Triage & Diagnostic Pitfalls",
      speaker: "Dr Therese Van Graan",
      accreditation: "2 CPD Points (Ethics & Clinical)",
      date: "Quarterly Specialist Seminar",
      description: "Recognizing subtle paediatric shock, acute respiratory distress, and high-risk presentation markers in high-volume emergency units.",
    },
    {
      title: "COIDA & Injury on Duty Medico-Legal Compliance",
      speaker: "Nomvula Dlamini & Practice Panel",
      accreditation: "2 CPD Points (Ethics & Legal)",
      date: "Bi-Monthly Workshop",
      description: "Essential documentation standards, W.Cl.2 form compliance, impairment rating basics, and statutory employer reporting for medical practitioners.",
    },
  ];

  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      {/* Header Banner */}
      <section className="w-[var(--container)] mx-auto px-4 py-12 border-b border-border">
        <p className="font-mono text-xs uppercase tracking-wider text-[#F29B01] mb-3">
          Professional Education & Careers
        </p>
        <h1 className="text-[length:var(--text-h1)] font-heading leading-none text-[#102C3A]">
          Continuing Medical Education & Doctor Careers
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground text-base">
          PMCG is committed to advancing clinical competence. We host CPD-accredited lectures, clinical workshops, and offer structured career placement across our Netcare casualty units.
        </p>
      </section>

      {/* Featured Lecture Hero Banner (Attached Image 1) */}
      <section className="w-[var(--container)] mx-auto px-4 py-12">
        <div className="border border-border bg-card rounded-[var(--radius-card)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 items-center shadow-md">
          <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[400px] overflow-hidden">
            <img
              src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404633-66wr7dys.jpg"
              alt="PMCG Emergency Physician Presenting CME Clinical Lecture"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 flex flex-col justify-center">
            <span className="inline-block px-3 py-1 bg-[#F29B01]/10 text-[#F29B01] font-mono text-xs uppercase tracking-wider mb-3 rounded-full w-fit">
              Featured CME Lecture Series
            </span>
            <h2 className="text-2xl font-bold text-[#102C3A] mb-3">
              Evidence-Based Emergency Medicine Seminars
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed mb-6">
              Our clinical directors and specialist guest speakers deliver accredited lectures designed to equip emergency physicians, registrars, and practitioners with cutting-edge emergency care protocols.
            </p>
            <a href="#contact" className="btn-primary btn-sm self-start">
              Register for Next Session &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* CME Lectures & Workshops */}
      <section className="w-[var(--container)] mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-start justify-between mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#F29B01] mb-2">
              01 / Accredited Learning
            </p>
            <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-[#102C3A]">
              CPD / CME Educational Series
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground text-sm mt-4 md:mt-0">
            Open to emergency doctors, registrars, general practitioners, and emergency nursing professionals across South Africa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {lectures.map((lec, i) => (
            <div key={i} className="border border-border p-6 bg-card rounded-[var(--radius-card)] flex flex-col justify-between hover:border-[#F29B01] transition-all">
              <div>
                <span className="inline-block px-3 py-1 bg-[#F29B01]/10 text-[#F29B01] font-mono text-[0.65rem] uppercase tracking-wider mb-3 rounded-full">
                  {lec.accreditation}
                </span>
                <h3 className="text-xl font-semibold text-[#102C3A] mb-2">
                  {lec.title}
                </h3>
                <p className="font-mono text-xs text-[#028FCF] mb-3">
                  Presenter: {lec.speaker}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {lec.description}
                </p>
              </div>
              <div className="border-t border-border pt-4">
                <span className="font-mono text-xs text-muted-foreground block mb-2">
                  Schedule: {lec.date}
                </span>
                <a href="#contact" className="btn-secondary w-full text-center text-xs">
                  Register for Lecture
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Doctor Placement & Career Opportunities */}
      <section className="bg-[#EBF3F8] py-16 border-y border-border">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#79B947] mb-2">
              02 / Join PMCG
            </p>
            <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-[#102C3A] mb-6">
              Clinical Careers & Doctor Placement
            </h2>
            <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
              We offer full-time and sessional emergency doctor positions at Netcare N17 (Springs), Netcare Pretoria East (Pretoria), and Netcare Kroon Hospital (Kroonstad). Grow your acute care skills within a supportive clinical governance framework.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-background p-6 border border-border rounded-[var(--radius-card)]">
                <h3 className="font-semibold text-lg text-[#102C3A] mb-2">Full-Time Medical Officers</h3>
                <p className="text-xs text-muted-foreground mb-4">
                  Competitive remuneration, structured shift rosters, full M&M audit participation, and sponsored CPD event access.
                </p>
                <span className="font-mono text-xs text-[#028FCF]">Requirements: MBChB + HPCSA + ACLS/ATLS</span>
              </div>

              <div className="bg-background p-6 border border-border rounded-[var(--radius-card)]">
                <h3 className="font-semibold text-lg text-[#102C3A] mb-2">Sessional Emergency Physicians</h3>
                <p className="text-xs text-muted-foreground mb-4">
                  Flexible shift scheduling for general practitioners seeking acute casualty experience and ongoing peer clinical support.
                </p>
                <span className="font-mono text-xs text-[#028FCF]">Units: Springs / Pretoria / Kroonstad</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration / Application Form */}
      <div id="contact" className="pt-12">
        <ContactUnderlineForm
          title="CPD Registration & Doctor Applications"
          fields={[
            {
              name: "fullName",
              label: "Full Name & Qualifications",
              type: "text",
              placeholder: "Dr / Sr Full Name (MBChB, DipPEC, etc.)",
              required: true,
            },
            {
              name: "hpcsa",
              label: "HPCSA / Professional Council Number",
              type: "text",
              placeholder: "MP 0000000",
              required: true,
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "",
              required: true,
            },
            {
              name: "phone",
              label: "Contact Number",
              type: "tel",
              placeholder: "",
              required: true,
            },
            {
              name: "message",
              label: "Application / Lecture Enquiry",
              type: "textarea",
              placeholder: "State which CPD lecture or doctor placement opportunity interests you",
              required: true,
            },
          ]}
          button={{ text: "Submit Professional Application" }}
        />
      </div>
    </div>
  );
}
