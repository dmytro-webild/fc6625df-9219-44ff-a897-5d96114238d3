import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import Media from "@/components/kit/Media";
import { GENERAL_CONTACT_EMAIL } from "@/data/contactData";
import { Briefcase, Lock, CheckCircle } from "lucide-react";

export default function EducationPage() {
  const verifiedLectures = [
    {
      title: "Ultrasound Course Training",
      speaker: "Dr Michael Boshoff (Clinical Lead, Pretoria East)",
      accreditationStatus: "Verified CPD-Accredited",
      accreditation: "3 CPD Points (Category 1)",
      date: "Monthly Interactive Hybrid Workshop",
      description: "Comprehensive point-of-care ultrasound (POCUS) hands-on training for emergency doctors, bedside diagnostic imaging, and vascular access protocols.",
    },
    {
      title: "Paediatric Emergency Triage & Diagnostic Pitfalls",
      speaker: "Dr Collet Nyamande (Clinical Lead, Netcare N17)",
      accreditationStatus: "Verified CPD-Accredited",
      accreditation: "2 CPD Points (Ethics & Clinical)",
      date: "Quarterly Specialist Seminar",
      description: "Recognizing subtle paediatric shock, acute respiratory distress, and high-risk presentation markers in high-volume emergency units.",
    },
    {
      title: "COIDA & Injury on Duty Medico-Legal Compliance",
      speaker: "Christa Snyman (IOD Officer), Jabu Mvubu, Katlego Mothakgodi & Admin Panel",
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
        "A premier regional continuing medical education conference hosted by Prime Medical Casualty Group. Attended by emergency physicians, general practitioners, and nursing professionals from across the Free State. The program covered point-of-care ultrasound applications, acute medical emergency triage, and medico-legal ethics in emergency practice.",
      image:
        "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797251033456-e0c69you.jpg",
      topics: [
        "Point-of-Care Ultrasound (POCUS) & Diagnostic Imaging",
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
        <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3 font-medium">
          Professional Education & Careers
        </p>
        <h1 className="text-[length:var(--text-h1)] font-heading leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
          Continuing Medical Education & Professional Careers
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
          PMCG is committed to advancing emergency medical competence. We host CPD-accredited lectures, clinical workshops, and welcome general expressions of interest from qualified emergency practitioners.
        </p>
      </section>

      {/* Philosophy Section */}
      <section className="w-[var(--container)] mx-auto px-4 py-[var(--section-space)]">
        <div className="border border-border bg-card rounded-[var(--radius-card)] text-card-foreground overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 items-center shadow-xs">
          <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[440px] overflow-hidden bg-muted">
            <Media
              src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797251033454-0pji8ww7.jpg"
              alt="PMCG Emergency Physician Presenting CPD CME Educational Lecture"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center">
            <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-4 font-medium">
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
              <a href="#careers-expression" className="btn-secondary btn-sm bg-background text-foreground">
                General Career Expression &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CME Educational Series */}
      <section id="active-lectures" className="w-[var(--container)] mx-auto px-4 py-[var(--section-space)] border-t border-border">
        <div className="flex flex-col md:flex-row items-start justify-between mb-12 gap-4">
          <div>
            <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3 font-medium">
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
            <div key={i} className="border border-border p-[clamp(1.25rem,2vw,1.75rem)] bg-card text-card-foreground rounded-[var(--radius-card)] flex flex-col justify-between shadow-xs">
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
                <a href="#cme-form" className="btn-secondary bg-background text-foreground w-full text-center text-[length:var(--text-small)]">
                  Register Interest for Session
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Past-Event Archive */}
      <section id="past-archive" className="py-[var(--section-space)] border-t border-border bg-card/40">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3 font-medium">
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
                className="border border-border bg-card text-card-foreground rounded-[var(--radius-card)] p-[clamp(1.5rem,2.5vw,2.25rem)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs"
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

      {/* Careers Section - Expression of Interest Only */}
      <section id="careers-expression" className="py-[var(--section-space)] border-t border-border">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="max-w-3xl mb-10">
            <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3 font-medium">
              04 / Work With PMCG
            </p>
            <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground mb-4">
              Clinical Careers & Expression of Interest
            </h2>
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              We welcome general expressions of interest from registered Emergency Medical Officers, Sessional Doctors, and Trauma Nursing Specialists. While specific vacancies are filled periodically, qualified healthcare professionals may submit their CV for future placement consideration across Netcare N17, Netcare Pretoria East, and Netcare Kroon Hospital.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--gap)] mb-12">
            <div className="bg-card text-card-foreground p-[clamp(1.25rem,2vw,1.75rem)] border border-border rounded-[var(--radius-card)] shadow-xs">
              <h3 className="font-heading text-[length:calc(var(--text-h3)*0.85)] text-foreground mb-2 flex items-center gap-2">
                <Briefcase className="size-5 text-accent" /> Full-Time & Sessional Emergency Officers
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground mb-4 leading-relaxed">
                Structured clinical shift rosters, multidisciplinary M&M participation, competitive rates, and full academic CPD support.
              </p>
              <ul className="space-y-2 text-[length:var(--text-small)] text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-accent shrink-0" />
                  <span>HPCSA Independent Practice Registration (MBChB)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="size-4 text-accent shrink-0" />
                  <span>Valid ACLS, ATLS & APLS certifications preferred</span>
                </li>
              </ul>
            </div>

            <div className="bg-card text-card-foreground p-[clamp(1.25rem,2vw,1.75rem)] border border-border rounded-[var(--radius-card)] shadow-xs">
              <h3 className="font-heading text-[length:calc(var(--text-h3)*0.85)] text-foreground mb-2 flex items-center gap-2">
                <Lock className="size-5 text-accent" /> Secure & Confidential File Handling
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground mb-4 leading-relaxed">
                All uploaded CVs and credentials are encrypted and processed strictly in accordance with POPIA compliance guidelines for medical recruitment purposes only.
              </p>
              <div className="p-3 bg-background rounded-[var(--radius-image)] border border-border/60 text-[11px] text-muted-foreground">
                Allowed formats: PDF or DOCX (max 5MB). Direct submission fallback:{" "}
                <a href={`mailto:${GENERAL_CONTACT_EMAIL}`} className="underline font-semibold text-foreground">
                  {GENERAL_CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form 1: CME & Lecture Registration */}
      <div id="cme-form" className="pt-8 border-t border-border">
        <ContactUnderlineForm
          title="CPD Lecture & Event Registration"
          formTitle="Register for CME Academic Sessions"
          fields={[
            {
              name: "fullName",
              label: "Full Name & Professional Designation",
              type: "text",
              placeholder: "Dr / Sr Full Name (MBChB, DipPEC, etc.)",
              required: true,
            },
            {
              name: "hpcsa",
              label: "HPCSA / Professional Registration Number",
              type: "text",
              placeholder: "e.g. MP 0000000",
              required: true,
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: GENERAL_CONTACT_EMAIL,
              required: true,
            },
            {
              name: "phone",
              label: "Contact Phone Number",
              type: "tel",
              placeholder: "011 365 1555",
              required: true,
            },
            {
              name: "message",
              label: "Lecture Selection & Details",
              type: "textarea",
              placeholder: "State which active CME session or academic workshop you wish to attend...",
              required: true,
            },
          ]}
          servicesLabel="Select Academic Event"
          services={[
            "Ultrasound Course Training Workshop",
            "Paediatric Emergency Triage Seminar",
            "COIDA Medico-Legal Workshop",
            "General CPD Points Inquiry",
          ]}
          button={{ text: "Register for CME Session" }}
        />
      </div>

      {/* Form 2: Career Expression of Interest */}
      <div id="careers-form" className="pt-8 border-t border-border">
        <ContactUnderlineForm
          title="General Career Expression of Interest"
          formTitle="Submit Professional CV & Application"
          fields={[
            {
              name: "fullName",
              label: "Full Name & Medical Qualifications",
              type: "text",
              placeholder: "Dr / Sr Full Name",
              required: true,
            },
            {
              name: "hpcsa",
              label: "HPCSA / Nursing Council Number",
              type: "text",
              placeholder: "MP / SANC Registration Number",
              required: true,
            },
            {
              name: "email",
              label: "Contact Email Address",
              type: "email",
              placeholder: GENERAL_CONTACT_EMAIL,
              required: true,
            },
            {
              name: "phone",
              label: "Mobile / Phone Number",
              type: "tel",
              placeholder: "011 365 1555",
              required: true,
            },
            {
              name: "preferredUnit",
              label: "Preferred Hospital Location",
              type: "text",
              placeholder: "Netcare N17 Springs / Pretoria East / Kroonstad / All",
              required: false,
            },
            {
              name: "cvDetails",
              label: "Clinical Experience & Qualification Summary",
              type: "textarea",
              placeholder: "Provide brief details on your trauma/casualty experience, ACLS/ATLS status, and availability. Attachment link or note PDF submission.",
              required: true,
            },
          ]}
          servicesLabel="Select Placement Role"
          services={[
            "Full-Time Medical Officer",
            "Sessional Emergency Physician",
            "Trauma Triage Nurse Specialist",
            "Casualty Practice Coordinator",
          ]}
          button={{ text: "Submit Career Expression of Interest" }}
        />
      </div>
    </div>
  );
}
