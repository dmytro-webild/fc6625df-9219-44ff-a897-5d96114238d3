import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import EditablePhotoCollections from "@/components/sections/gallery/EditablePhotoCollections";
import { LEADERSHIP_PROFILES, GENERAL_CONTACT_EMAIL } from "@/data/contactData";
import { ShieldCheck, UserCheck, Building2, Stethoscope, FileCheck } from "lucide-react";

export default function AboutPage() {
  const clinicalManagers = LEADERSHIP_PROFILES.filter(
    (p) => p.title === "Clinical Manager" || p.title === "Clinical Lead"
  );
  const adminLeads = LEADERSHIP_PROFILES.filter(
    (p) => p.title === "Admin Lead"
  );
  const managementAndHr = LEADERSHIP_PROFILES.filter(
    (p) => p.title === "Head of Operations" || p.title === "Human Resource Officer"
  );
  const practiceOfficers = LEADERSHIP_PROFILES.filter(
    (p) =>
      p.title !== "Clinical Manager" &&
      p.title !== "Clinical Lead" &&
      p.title !== "Admin Lead" &&
      p.title !== "Head of Operations" &&
      p.title !== "Human Resource Officer"
  );

  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      {/* Header Banner */}
      <section className="w-[var(--container)] mx-auto px-4 py-12 border-b border-border">
        <p className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3 font-medium">
          About PMCG & Practice Leadership
        </p>
        <h1 className="text-[length:var(--text-h1)] font-heading leading-[1.2] tracking-[var(--heading-tracking)] text-foreground">
          Emergency Clinical Excellence & Practice Management
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
          Prime Medical Casualty Group (PMCG) manages 24/7 emergency casualty departments across South Africa. Our multidisciplinary team combines clinical oversight, emergency physician leadership, dedicated practice administration, and executive HR management across Netcare N17, Netcare Pretoria East, and Netcare Kroon Hospital.
        </p>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="w-[var(--container)] mx-auto px-4 py-[var(--section-space)]">
        <div className="max-w-3xl mb-12">
          <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3 inline-block font-medium">
            Operational Leadership & Governance
          </span>
          <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground mb-4">
            Our Practice Leadership & Management Team
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Our casualty departments are led by Clinical Managers directing resuscitation protocols and medical governance, paired with Unit Admin Leads, Group Management & HR Officers, and Specialist Practice Billing Officers.
          </p>
        </div>

        {/* Leadership Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {LEADERSHIP_PROFILES.map((profile, index) => (
            <div
              key={`${profile.name}-${index}`}
              className="border border-border bg-card p-5 flex flex-col justify-between rounded-[var(--radius-card)] shadow-xs hover:border-[#028FCF] transition-all group"
            >
              <div>
                <div className="aspect-[3/4] overflow-hidden mb-4 rounded-[var(--radius-image)] bg-muted relative">
                  <img
                    src={profile.image}
                    alt={profile.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span
                      className={`inline-block px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider font-bold rounded-full shadow-xs ${
                        profile.title === "Clinical Manager" || profile.title === "Clinical Lead"
                          ? "bg-[#028FCF] text-white"
                          : profile.title === "Admin Lead"
                          ? "bg-[#DF007F] text-white"
                          : profile.title === "Head of Operations" || profile.title === "Human Resource Officer"
                          ? "bg-[#102C3A] text-white"
                          : "bg-[#79B947] text-white"
                      }`}
                    >
                      {profile.title}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-1">
                  <Building2 className="size-3.5 text-accent" />
                  <span>{profile.unit}</span>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-0.5">
                  {profile.name}
                </h3>

                <p className="font-mono text-xs text-[#028FCF] uppercase tracking-wider font-semibold mb-2">
                  {profile.role}
                </p>

                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {profile.bio}
                </p>
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1 font-medium">
                  {profile.title === "Clinical Manager" || profile.title === "Clinical Lead" ? (
                    <Stethoscope className="size-3.5 text-[#028FCF]" />
                  ) : (
                    <UserCheck className="size-3.5 text-[#DF007F]" />
                  )}
                  {profile.title}
                </span>
                {profile.unitId !== "management" && profile.unitId !== "employers" ? (
                  <a
                    href={`/units#${profile.unitId}`}
                    className="font-mono text-[0.7rem] uppercase tracking-wider text-[#028FCF] hover:underline font-semibold"
                  >
                    View Unit &rarr;
                  </a>
                ) : (
                  <span className="font-mono text-[0.7rem] uppercase tracking-wider text-muted-foreground font-semibold">
                    PMCG Group
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Clinical, Admin, Management & HR Summary Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 bg-card p-8 border border-border rounded-[var(--radius-card)] mb-12 shadow-xs">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#028FCF] font-heading text-base font-bold">
              <Stethoscope className="size-5" />
              1. Clinical Managers
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Clinical Managers ({clinicalManagers.map((c) => c.name).join(", ")}) direct emergency triage protocols, resuscitation pathways, Morbidity & Mortality audits, and doctor coverage.
            </p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#DF007F] font-heading text-base font-bold">
              <UserCheck className="size-5" />
              2. Unit Admin Leads
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Admin Leads ({adminLeads.map((a) => a.name).join(", ")}) oversee patient admission desks, hospital management integration, and day-to-day casualty reception logistics.
            </p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#102C3A] dark:text-white font-heading text-base font-bold">
              <ShieldCheck className="size-5 text-[#028FCF]" />
              3. Management & HR
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Executive Management & HR ({managementAndHr.map((m) => `${m.name} (${m.title})`).join(", ")}) manage group practice operations, strategic hospital relations, and practitioner HR compliance.
            </p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#79B947] font-heading text-base font-bold">
              <FileCheck className="size-5" />
              4. Practice Officers
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Specialist officers ({practiceOfficers.map((o) => `${o.name} - ${o.title}`).join("; ")}) manage statutory COIDA IOD claims, medical aid billing, and patient account management.
            </p>
          </div>
        </div>
      </section>

      {/* Governance & Staffing Standards */}
      <section className="w-[var(--container)] mx-auto px-4 py-8">
        <div className="border border-border bg-card p-8 rounded-[var(--radius-card)] shadow-xs">
          <div className="flex items-center gap-2 mb-3 text-foreground font-heading text-xl font-bold">
            <ShieldCheck className="size-6 text-[#028FCF]" />
            PMCG Quality & HPCSA Compliance Commitment
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            All PMCG emergency physicians and healthcare staff hold current registration with the Health Professions Council of South Africa (HPCSA). Our governance structure guarantees 24/7 doctor coverage, standardized acute care protocols, and monthly peer-reviewed clinical audits.
          </p>
        </div>
      </section>

      {/* Photo Collections */}
      <EditablePhotoCollections />

      {/* General & Leadership Contact Form */}
      <div id="contact" className="pt-12">
        <ContactUnderlineForm
          title="Connect with PMCG Leadership & Administration"
          formTitle="General & Management Inquiry"
          fields={[
            {
              name: "fullName",
              label: "Full Name",
              type: "text",
              placeholder: "Your name",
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
              label: "Inquiry Details",
              type: "textarea",
              placeholder: "How can our leadership or administrative team assist you?",
              required: true,
            },
          ]}
          button={{ text: "Send Message to PMCG" }}
        />
      </div>
    </div>
  );
}
