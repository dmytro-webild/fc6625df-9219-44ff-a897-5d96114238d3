import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import Media from "@/components/kit/Media";
import EditablePhotoCollections from "@/components/sections/gallery/EditablePhotoCollections";
import { GENERAL_CONTACT_EMAIL } from "@/data/contactData";
import { ShieldCheck } from "lucide-react";

export default function GovernancePage() {
  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      {/* Header Banner */}
      <section className="w-[var(--container)] mx-auto px-4 py-12 border-b border-border">
        <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3 font-medium">
          Clinical Governance & Hospital Leadership
        </p>
        <h1 className="text-[length:var(--text-h1)] font-heading leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
          Emergency Department Partnership & Governance
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
          PMCG partners with hospital leadership to deliver complete clinical oversight, 24/7 doctor staffing, continuous Morbidity & Mortality audits, and patient safety metrics across Netcare N17, Netcare Pretoria East, and Netcare Kroon Hospital.
        </p>
      </section>

      {/* M&M Process Section */}
      <section className="w-[var(--container)] mx-auto px-4 py-[var(--section-space)]">
        <div className="border border-border bg-card rounded-[var(--radius-card)] text-card-foreground overflow-hidden mb-12 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[460px] overflow-hidden bg-muted">
              <Media
                src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404635-ss4duo4s.jpg"
                alt="Prime Medical Casualty Group Multidisciplinary Staff and Clinical Leadership in Training Session"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center">
              <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3 font-medium">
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
                  <ShieldCheck className="w-4 h-4 text-accent" />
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
          <div className="border border-border p-[clamp(1.25rem,2vw,1.5rem)] bg-card text-card-foreground rounded-[var(--radius-card)] shadow-xs">
            <span className="rounded-full bg-secondary px-3 py-0.5 text-[length:var(--text-small)] text-secondary-foreground inline-block mb-2 font-medium">
              Step 01 / Case Selection & Anonymization
            </span>
            <h3 className="text-[length:var(--text-h3)] font-heading text-foreground mt-2 mb-2">
              Objective Clinical Review
            </h3>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              Cases involving high acuity, complex resuscitation, or diagnostic ambiguity are compiled and anonymized by clinical leads to ensure focus remains purely on medical protocols.
            </p>
          </div>

          <div className="border border-border p-[clamp(1.25rem,2vw,1.5rem)] bg-card text-card-foreground rounded-[var(--radius-card)] shadow-xs">
            <span className="rounded-full bg-secondary px-3 py-0.5 text-[length:var(--text-small)] text-secondary-foreground inline-block mb-2 font-medium">
              Step 02 / Multidisciplinary Dialogue
            </span>
            <h3 className="text-[length:var(--text-h3)] font-heading text-foreground mt-2 mb-2">
              Peer Discussion & Reflection
            </h3>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              Physicians, registrars, and nursing managers review clinical timelines together, benchmarking decisions against international trauma and emergency medicine guidelines.
            </p>
          </div>

          <div className="border border-border p-[clamp(1.25rem,2vw,1.5rem)] bg-card text-card-foreground rounded-[var(--radius-card)] shadow-xs">
            <span className="rounded-full bg-secondary px-3 py-0.5 text-[length:var(--text-small)] text-secondary-foreground inline-block mb-2 font-medium">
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

      {/* Governance & CME Gallery Section */}
      <EditablePhotoCollections />

      {/* Hospital Partner Enquiry Form */}
      <div id="contact" className="pt-12">
        <ContactUnderlineForm
          title="Hospital Executive & Leadership Enquiries"
          formTitle="Hospital Partner Management Inquiry"
          fields={[
            {
              name: "fullName",
              label: "Executive / Medical Director Name",
              type: "text",
              placeholder: "Your name and title",
              required: true,
            },
            {
              name: "hospitalGroup",
              label: "Hospital Facility or Group",
              type: "text",
              placeholder: "Hospital name / location",
              required: true,
            },
            {
              name: "email",
              label: "Executive Email Address",
              type: "email",
              placeholder: GENERAL_CONTACT_EMAIL,
              required: true,
            },
            {
              name: "phone",
              label: "Direct Telephone Number",
              type: "tel",
              placeholder: "011 365 1555",
              required: true,
            },
            {
              name: "message",
              label: "Emergency Department Partnership Scope",
              type: "textarea",
              placeholder: "Outline your hospital's casualty doctor staffing requirements, governance objectives, or specialist integration needs...",
              required: true,
            },
          ]}
          servicesLabel="Select Hospital Partnership Area"
          services={[
            "24/7 Full Emergency Doctor Staffing",
            "Casualty Governance & M&M Auditing",
            "Specialist On-Call & Bed Management Integration",
            "Emergency Unit Strategic Review",
          ]}
          button={{ text: "Submit Hospital Partner Enquiry" }}
        />
      </div>
    </div>
  );
}
