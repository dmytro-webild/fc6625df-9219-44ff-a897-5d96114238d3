import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import IodChecklistSection from "@/components/sections/checklist/IodChecklistSection";
import { GENERAL_CONTACT_EMAIL, HOSPITAL_UNITS } from "@/data/contactData";
import { Stethoscope, FileCheck, PhoneCall, ArrowUpRight } from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";

export default function EmployersPage() {
  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      {/* Header Banner */}
      <section className="py-[calc(var(--section-space)/2)] text-foreground border-b border-border">
        <div className="w-[var(--container)] mx-auto px-4 flex flex-col items-start">
          <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground font-medium mb-4 inline-block">
            01 / Corporate & Workplace Health
          </span>
          <MakroTitle
            text="Injury on Duty (IOD) & Occupational Health"
            className="text-[length:var(--text-h1)] font-heading leading-tight text-foreground max-w-3xl"
          />
          <p className="mt-4 max-w-2xl text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
            PMCG provides streamlined COIDA statutory management and immediate 24/7 emergency medical care for workplace injuries across our Netcare N17, Pretoria East, and Kroon Hospital casualty units.
          </p>
        </div>
      </section>

      {/* Direct Emergency Contact Strip */}
      <section className="bg-card/60 border-b border-border py-8">
        <div className="w-[var(--container)] mx-auto px-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="size-12 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
              <PhoneCall className="size-6" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-base text-foreground">Immediate 24/7 Workplace Injury Resuscitation</h3>
              <p className="text-xs text-muted-foreground">Direct casualty line available for employer emergency notifications.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {HOSPITAL_UNITS.map((u) => (
              <a
                key={u.id}
                href={`tel:${u.phoneCasualtyTel}`}
                className="btn-secondary btn-sm"
              >
                <span>{u.name.replace("Netcare ", "")}: {u.phoneCasualty}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* COIDA & IOD Services Grid */}
      <section className="py-[var(--section-space)] border-b border-border">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground font-medium mb-3 inline-block">
                02 / Statutory Care
              </span>
              <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground">
                End-to-End COIDA & IOD Coordination
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground text-sm leading-relaxed">
              Removing the administrative burden for HR directors, safety managers, and Compensation Commissioner submissions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
            <div className="rounded-[var(--radius-card)] bg-card border border-border p-6 sm:p-8 flex flex-col justify-between hover:border-accent/80 transition-all shadow-xs group">
              <div>
                <div className="size-9 rounded-full bg-accent/20 text-accent flex items-center justify-center font-heading font-bold text-sm mb-6">
                  01
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  Immediate Emergency Resuscitation
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                  Injured employees receive priority emergency medical triage and acute casualty stabilization 24 hours a day at N17 Springs, Pretoria East, or Kroon Hospital.
                </p>
              </div>
              <div className="border-t border-border pt-4 flex items-center justify-between text-xs font-medium text-accent">
                <span>24/7 Emergency Casualty Bay</span>
                <ArrowUpRight className="size-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>

            <div className="rounded-[var(--radius-card)] bg-card border border-border p-6 sm:p-8 flex flex-col justify-between hover:border-accent/80 transition-all shadow-xs group">
              <div>
                <div className="size-9 rounded-full bg-accent/20 text-accent flex items-center justify-center font-heading font-bold text-sm mb-6">
                  02
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  COIDA W.Cl.2 Form & Statutory Compliance
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                  Our practice coordinators issue first medical reports (W.Cl.2), progress reports, and final medical assessments to ensure full Compensation Commissioner compliance.
                </p>
              </div>
              <div className="border-t border-border pt-4 flex items-center justify-between text-xs font-medium text-accent">
                <span>Injury on Duty Officer: Christa Snyman</span>
                <ArrowUpRight className="size-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>

            <div className="rounded-[var(--radius-card)] bg-card border border-border p-6 sm:p-8 flex flex-col justify-between hover:border-accent/80 transition-all shadow-xs group">
              <div>
                <div className="size-9 rounded-full bg-accent/20 text-accent flex items-center justify-center font-heading font-bold text-sm mb-6">
                  03
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  Return-to-Work & Rehabilitation Pathways
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                  Structured medical fitness-for-duty evaluations, modified duty recommendations, and specialist referral management to reduce workplace absenteeism.
                </p>
              </div>
              <div className="border-t border-border pt-4 flex items-center justify-between text-xs font-medium text-accent">
                <span>Workplace Continuity</span>
                <ArrowUpRight className="size-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IOD Admission Checklist & Patient Guidance */}
      <IodChecklistSection />

      {/* Occupational Health & Corporate Wellness */}
      <section className="py-[var(--section-space)] border-b border-border bg-card/40">
        <div className="w-[var(--container)] mx-auto px-4">
          <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground font-medium mb-3 inline-block">
            03 / Corporate Wellness
          </span>
          <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground mb-8">
            Occupational Health & Wellness Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--gap)]">
            <div className="bg-card border border-border p-6 sm:p-8 rounded-[var(--radius-card)] shadow-xs">
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3 flex items-center gap-2.5">
                <FileCheck className="size-5 text-accent" /> Pre-Employment & Periodic Screenings
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-6 leading-relaxed">
                Comprehensive physical examinations, audiometric testing, spirometry (lung function), and baseline biological monitoring for industrial and corporate workforces.
              </p>
              <ul className="space-y-3 text-xs sm:text-sm text-muted-foreground border-t border-border pt-4">
                <li className="flex items-center gap-3">
                  <div className="size-2 rounded-full bg-accent shrink-0" />
                  <span>Customized Annexure 3 medical certificates of fitness</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="size-2 rounded-full bg-accent shrink-0" />
                  <span>Executive health assessments & cardiovascular screening</span>
                </li>
              </ul>
            </div>

            <div className="bg-card border border-border p-6 sm:p-8 rounded-[var(--radius-card)] shadow-xs">
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3 flex items-center gap-2.5">
                <Stethoscope className="size-5 text-accent" /> On-Site Wellness Days & Health Camps
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-6 leading-relaxed">
                Mobile clinical teams conduct preventative health screening days, glucose/cholesterol checks, blood pressure monitoring, and emergency health literacy workshops for employees.
              </p>
              <ul className="space-y-3 text-xs sm:text-sm text-muted-foreground border-t border-border pt-4">
                <li className="flex items-center gap-3">
                  <div className="size-2 rounded-full bg-accent shrink-0" />
                  <span>On-site nursing & emergency practitioner teams</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="size-2 rounded-full bg-accent shrink-0" />
                  <span>Anonymized executive reporting on workplace risk profiles</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Separate Form 1: Employer & IOD Coordination */}
      <div id="iod-form" className="pt-12">
        <ContactUnderlineForm
          title="Employer & Statutory IOD Enquiry"
          formTitle="Submit Employer / COIDA Request"
          fields={[
            {
              name: "hrManagerName",
              label: "HR / Safety Manager Name",
              type: "text",
              placeholder: "Your full name",
              required: true,
            },
            {
              name: "companyName",
              label: "Company / Employer Name",
              type: "text",
              placeholder: "Employer organization name",
              required: true,
            },
            {
              name: "email",
              label: "Work Email Address",
              type: "email",
              placeholder: GENERAL_CONTACT_EMAIL,
              required: true,
            },
            {
              name: "phone",
              label: "Contact Number",
              type: "tel",
              placeholder: "011 365 1555",
              required: true,
            },
            {
              name: "unit",
              label: "Hospital Casualty Unit",
              type: "text",
              placeholder: "Netcare N17 / Pretoria East / Kroon Hospital",
              required: false,
            },
            {
              name: "message",
              label: "IOD Incident & Claim Details",
              type: "textarea",
              placeholder: "Provide details on the workplace incident, W.Cl.2 status, or COIDA account inquiry...",
              required: true,
            },
          ]}
          servicesLabel="Select Statutory Service"
          services={[
            "COIDA W.Cl.2 Claim Tracking",
            "Emergency IOD Patient Transfer",
            "Return-to-Work Fitness Evaluation",
            "Corporate Employer Account Setup",
          ]}
          button={{ text: "Submit Employer IOD Request" }}
        />
      </div>

      {/* Separate Form 2: Occupational Health Services */}
      <div id="occ-health-form" className="pt-8 border-t border-border">
        <ContactUnderlineForm
          title="Occupational Health & Wellness Enquiry"
          formTitle="Request Occupational Health Screening"
          fields={[
            {
              name: "fullName",
              label: "Representative Name",
              type: "text",
              placeholder: "Your name",
              required: true,
            },
            {
              name: "companyName",
              label: "Company / Workforce Name",
              type: "text",
              placeholder: "Company name",
              required: true,
            },
            {
              name: "email",
              label: "Work Email Address",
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
              name: "workforceSize",
              label: "Estimated Workforce Size",
              type: "text",
              placeholder: "e.g. 50 - 500 employees",
              required: false,
            },
            {
              name: "message",
              label: "Occupational Health Scope",
              type: "textarea",
              placeholder: "Detail your pre-employment medical, Annexure 3 certificate, or wellness day requirements...",
              required: true,
            },
          ]}
          servicesLabel="Select Occupational Health Service"
          services={[
            "Pre-Employment Physicals",
            "Annexure 3 Medical Fitness Certificates",
            "On-Site Corporate Wellness Screening",
            "Periodic Biological Monitoring",
          ]}
          button={{ text: "Submit Occupational Health Request" }}
        />
      </div>
    </div>
  );
}
