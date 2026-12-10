import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import Media from "@/components/kit/Media";

export default function EducationPage() {
  const verifiedLectures = [
    {
      title: "Acute Trauma Resuscitation & Airway Management",
      speaker: "Dr Tyler McKee (Emergency Physician)",
      accreditationStatus: "Verified CPD-Accredited",
      accreditation: "3 CPD Points (Category 1)",
      date: "Monthly Interactive Hybrid Lecture",
      description: "Advanced protocol review for difficult airway management, rapid sequence induction, and thoracic trauma stabilization in acute casualty settings.",
    },
    {
      title: "Paediatric Emergency Triage & Diagnostic Pitfalls",
      speaker: "Dr Therese Van Graan (Clinical Audit Lead)",
      accreditationStatus: "Verified CPD-Accredited",
      accreditation: "2 CPD Points (Ethics & Clinical)",
      date: "Quarterly Specialist Seminar",
      description: "Recognizing subtle paediatric shock, acute respiratory distress, and high-risk presentation markers in high-volume emergency units.",
    },
    {
      title: "COIDA & Injury on Duty Medico-Legal Compliance",
      speaker: "Nomvula Dlamini & Practice Panel",
      accreditationStatus: "Verified CPD-Accredited",
      accreditation: "2 CPD Points (Ethics & Legal)",
      date: "Bi-Monthly Workshop",
      description: "Essential documentation standards, W.Cl.2 form compliance, impairment rating basics, and statutory employer reporting for medical practitioners.",
    },
  ];

  const pastEventArchive = [
    {
      title: "Kroonstad CME Day 2026",
      date: "24 October 2026",
      venue: "Arcadia Guesthouse, Kroonstad, Free State",
      accreditation: "10 CPD Points (including 2 Ethics Points)",
      verified: true,
      description:
        "A premier regional continuing medical education conference hosted by Prime Medical Casualty Group. Attended by emergency physicians, general practitioners, and nursing professionals from across the Free State. The program covered advanced trauma resuscitation, acute medical emergency triage, and medico-legal ethics in emergency practice.",
      image:
        "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404633-66wr7dys.jpg",
      topics: [
        "High-Acuity Emergency Airway Protocols",
        "Trauma Triage & Resuscitation Benchmarks",
        "Ethical & Medico-Legal Considerations in Acute Casualty Care",
        "Inter-Hospital Transfer & Rural Emergency Response",
      ],
    },
  ];

  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      {/* Header Banner */}
      <section className="w-[var(--container)] mx-auto px-4 py-12 border-b border-border">
        <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3">
          Professional Education & Careers
        </p>
        <h1 className="text-[length:var(--text-h1)] font-heading leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
          Continuing Medical Education & Doctor Careers
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
          PMCG is committed to advancing clinical competence. We host CPD-accredited lectures, clinical workshops, and offer structured career placement across our Netcare casualty units.
        </p>
      </section>

      {/* "Learning that strengthens care" Section (Featured Professional Photography) */}
      <section className="w-[var(--container)] mx-auto px-4 py-[var(--section-space)]">
        <div className="border border-border bg-card rounded-[var(--radius-card)] text-card-foreground overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
          <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[440px] overflow-hidden bg-muted">
            <Media
              src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404633-66wr7dys.jpg"
              alt="PMCG Emergency Physician Presenting CME Clinical Lecture"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center">
            <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-4">
              01 / Core Educational Philosophy
            </span>
            <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground mb-4">
              Learning that strengthens care
            </h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-6">
              At Prime Medical Casualty Group, academic rigor directly enhances bedside patient care. Our clinical directors and specialist guest presenters deliver evidence-based lectures designed to equip emergency doctors, registrars, and practitioners with cutting-edge emergency resuscitation standards.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#active-lectures" className="btn-primary btn-sm">
                View Active CME Series &rarr;
              </a>
              <a href="#past-archive" className="btn-secondary btn-sm bg-background text-foreground">
                Past-Event Archive
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CME Educational Series & Verified CPD Accreditation */}
      <section id="active-lectures" className="w-[var(--container)] mx-auto px-4 py-[var(--section-space)] border-t border-border">
        <div className="flex flex-col md:flex-row items-start justify-between mb-12 gap-4">
          <div>
            <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3">
              02 / Active CME Series
            </p>
            <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground">
              CPD-Accredited Educational Sessions
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground text-[length:var(--text-body)] leading-relaxed">
            All PMCG lecture content is clearly marked as CPD-accredited only when official accreditation has been verified and registered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
          {verifiedLectures.map((lec, i) => (
            <div key={i} className="border border-border p-[clamp(1.25rem,2vw,1.75rem)] bg-card text-card-foreground rounded-[var(--radius-card)] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="rounded-full bg-accent/15 px-3 py-1 text-[length:var(--text-small)] text-accent font-medium">
                    {lec.accreditationStatus}
                  </span>
                  <span className="text-[length:var(--text-small)] text-muted-foreground font-medium">
                    {lec.accreditation}
                  </span>
                </div>
                <h3 className="text-[length:calc(var(--text-h3)*0.85)] font-heading leading-[1.3] text-foreground mb-2">
                  {lec.title}
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground font-medium mb-3">
                  Presenter: {lec.speaker}
                </p>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-4">
                  {lec.description}
                </p>
              </div>
              <div className="border-t border-border pt-4">
                <span className="text-[length:var(--text-small)] text-muted-foreground block mb-3">
                  Format: {lec.date}
                </span>
                <a href="#contact" className="btn-secondary bg-background text-foreground w-full text-center text-[length:var(--text-small)]">
                  Register Interest for Session
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Past-Event Archive (Featured: Kroonstad CME Day 24 October 2026) */}
      <section id="past-archive" className="py-[var(--section-space)] border-t border-border bg-card/40">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3">
              03 / Academic Records
            </p>
            <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground mb-4">
              Past-Event Archive
            </h2>
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              Historical archive of completed continuing medical education conferences, regional clinical symposiums, and accredited training workshops conducted by PMCG.
            </p>
          </div>

          <div className="space-y-8">
            {pastEventArchive.map((event, idx) => (
              <div
                key={idx}
                className="border border-border bg-card text-card-foreground rounded-[var(--radius-card)] p-[clamp(1.5rem,2.5vw,2.25rem)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 aspect-[16/10] overflow-hidden rounded-[var(--radius-image)] bg-muted">
                  <Media
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="rounded-full bg-primary text-primary-foreground px-3 py-1 text-[length:var(--text-small)] font-medium">
                        Archived Event
                      </span>
                      <span className="rounded-full bg-accent/15 text-accent px-3 py-1 text-[length:var(--text-small)] font-medium">
                        Verified Record: {event.accreditation}
                      </span>
                    </div>

                    <h3 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground mb-2">
                      {event.title}
                    </h3>
                    
                    <div className="flex flex-wrap gap-y-1 gap-x-4 text-[length:var(--text-small)] text-muted-foreground mb-4 font-medium">
                      <span>Date: {event.date}</span>
                      <span>•</span>
                      <span>Venue: {event.venue}</span>
                    </div>

                    <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-6">
                      {event.description}
                    </p>

                    <h4 className="text-[length:var(--text-small)] uppercase tracking-wider text-foreground mb-3 font-semibold">
                      Key Program Modules & Clinical Reviews:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {event.topics.map((t, ti) => (
                        <div key={ti} className="flex items-center gap-2 text-[length:var(--text-body)] text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                          <span>{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between text-[length:var(--text-small)] text-muted-foreground">
                    <span>Accreditation: 10 CPD Points (8 Clinical + 2 Ethics)</span>
                    <span className="text-accent font-medium">Event Completed</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Placement & Career Opportunities */}
      <section className="py-[var(--section-space)] border-t border-border">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="max-w-3xl">
            <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3">
              04 / Join PMCG
            </p>
            <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground mb-6">
              Clinical Careers & Doctor Placement
            </h2>
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground mb-8 leading-relaxed">
              We offer full-time and sessional emergency doctor positions at Netcare N17 (Springs), Netcare Pretoria East (Pretoria), and Netcare Kroon Hospital (Kroonstad). Grow your acute care skills within a supportive clinical governance framework.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--gap)]">
              <div className="bg-card text-card-foreground p-[clamp(1.25rem,2vw,1.75rem)] border border-border rounded-[var(--radius-card)]">
                <h3 className="font-heading text-[length:calc(var(--text-h3)*0.85)] text-foreground mb-2">Full-Time Medical Officers</h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground mb-4 leading-relaxed">
                  Competitive remuneration, structured shift rosters, full M&M audit participation, and sponsored CPD event access.
                </p>
                <span className="text-[length:var(--text-small)] text-muted-foreground font-medium block">Requirements: MBChB + HPCSA + ACLS/ATLS</span>
              </div>

              <div className="bg-card text-card-foreground p-[clamp(1.25rem,2vw,1.75rem)] border border-border rounded-[var(--radius-card)]">
                <h3 className="font-heading text-[length:calc(var(--text-h3)*0.85)] text-foreground mb-2">Sessional Emergency Physicians</h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground mb-4 leading-relaxed">
                  Flexible shift scheduling for general practitioners seeking acute casualty experience and ongoing peer clinical support.
                </p>
                <span className="text-[length:var(--text-small)] text-muted-foreground font-medium block">Units: Springs / Pretoria / Kroonstad</span>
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
