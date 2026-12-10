import { useState } from "react";
import { CheckSquare, FileText, ShieldCheck, HeartPulse } from "lucide-react";

export default function IodChecklistSection() {
  const [activeTab, setActiveTab] = useState<"iod" | "triage" | "billing">("iod");

  const iodChecklist = [
    {
      title: "Employer W.Cl.2 Form (Report of Accident)",
      desc: "Completed and signed W.Cl.2 form from the employer's HR or safety manager.",
      required: true,
    },
    {
      title: "South African ID Document or Passport",
      desc: "Certified copy or original South African Identity Document, Smart Card, or Passport for patient verification.",
      required: true,
    },
    {
      title: "Employer Compensation Fund Registration Number",
      desc: "Valid COIDA / Compensation Commissioner registration reference number provided by the employer.",
      required: true,
    },
    {
      title: "Incident Details (Date, Time & Description)",
      desc: "Exact details of the workplace incident, location, date, time, and witness details if applicable.",
      required: true,
    },
    {
      title: "HR / Safety Officer Direct Contact Details",
      desc: "Direct contact name, telephone number, and email of the responsible HR or Occupational Health Officer.",
      required: true,
    },
  ];

  const satsTriageLevels = [
    {
      color: "bg-red-600 text-white",
      level: "RED (Emergency / Resuscitation)",
      time: "Immediate Assessment",
      examples: "Cardiac arrest, severe respiratory distress, major trauma, unconsciousness.",
    },
    {
      color: "bg-orange-500 text-white",
      level: "ORANGE (Very Urgent)",
      time: "< 10 Minutes",
      examples: "Severe chest pain, major fractures, altered mental state, severe acute burns.",
    },
    {
      color: "bg-amber-400 text-gray-900",
      level: "YELLOW (Urgent)",
      time: "< 60 Minutes",
      examples: "Moderate pain, closed fractures, high fever, abdominal pain, lacerations.",
    },
    {
      color: "bg-emerald-600 text-white",
      level: "GREEN (Non-Urgent)",
      time: "< 240 Minutes",
      examples: "Minor sprains, simple wounds, mild respiratory illness, suture removal.",
    },
  ];

  return (
    <section className="py-[var(--section-space)] bg-background border-t border-border">
      <div className="mx-auto w-[var(--container)] px-4">
        <div className="max-w-3xl mb-8">
          <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground font-medium mb-3 inline-block">
            Patient & Employer Resources
          </span>
          <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground mb-3">
            IOD Admission Checklist & Patient Clinical Guidance
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
            Essential documentation for statutory Injury on Duty (COIDA) emergency visits and South African Triage Scale (SATS) guidelines across all PMCG hospital casualty units.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap gap-3 mb-8 border-b border-border pb-4">
          <button
            type="button"
            onClick={() => setActiveTab("iod")}
            className={activeTab === "iod" ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
          >
            <CheckSquare className="size-4 shrink-0" />
            <span>IOD Admission Checklist</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("triage")}
            className={activeTab === "triage" ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
          >
            <HeartPulse className="size-4 shrink-0" />
            <span>Emergency Triage Scale (SATS)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("billing")}
            className={activeTab === "billing" ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
          >
            <ShieldCheck className="size-4 shrink-0" />
            <span>Medical Aid & Billing Guide</span>
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "iod" && (
          <div className="rounded-[var(--radius-card)] bg-card border border-border p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 text-accent font-semibold text-xs uppercase tracking-wider mb-2">
              <FileText className="size-4" /> Statutory COIDA Admission Requirements
            </div>
            <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
              Injury on Duty (IOD) Arrival Checklist
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-6 leading-relaxed">
              When an employee suffers a workplace injury, PMCG casualty units provide immediate medical stabilization. Please bring the following items to ensure rapid statutory claim registration under COIDA:
            </p>

            <div className="space-y-4">
              {iodChecklist.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-[var(--radius-image)] bg-background border border-border/80 flex items-start gap-4"
                >
                  <div className="size-7 rounded-full bg-accent/20 text-accent flex items-center justify-center font-heading font-semibold text-xs shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-sm sm:text-base text-foreground flex items-center gap-2">
                      {item.title}
                      {item.required && (
                        <span className="text-[10px] bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full font-medium">
                          Required
                        </span>
                      )}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "triage" && (
          <div className="rounded-[var(--radius-card)] bg-card border border-border p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 text-accent font-semibold text-xs uppercase tracking-wider mb-2">
              <HeartPulse className="size-4" /> Clinical Triage Protocol
            </div>
            <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
              South African Triage Scale (SATS) Categories
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mb-6 leading-relaxed">
              Patients arriving at PMCG casualty units are prioritized according to clinical acuity rather than time of arrival. Triage is conducted immediately by qualified trauma nurses:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {satsTriageLevels.map((lvl, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-[var(--radius-image)] bg-background border border-border/80 flex flex-col justify-between"
                >
                  <div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold inline-block mb-3 ${lvl.color}`}>
                      {lvl.level}
                    </span>
                    <h4 className="font-heading font-semibold text-sm sm:text-base text-foreground mb-1">Target Assessment Time: {lvl.time}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{lvl.examples}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "billing" && (
          <div className="rounded-[var(--radius-card)] bg-card border border-border p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 text-accent font-semibold text-xs uppercase tracking-wider mb-2">
              <ShieldCheck className="size-4" /> Patient Administrative Care
            </div>
            <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
              Medical Aid & Private Billing Framework
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <div className="p-5 rounded-[var(--radius-image)] bg-background border border-border/80">
                <h4 className="font-heading font-semibold text-sm sm:text-base text-foreground mb-2">Medical Aid Claims & Authorizations</h4>
                <p className="mb-3">
                  PMCG accepts all major South African registered medical schemes (Discovery, GEMS, Bonitas, Medscheme, Momentum, etc.). Casualty consultations and acute resuscitation are billed directly to the medical scheme according to prescribed minimum benefits (PMBs).
                </p>
                <span className="text-xs text-accent font-semibold">Please present your medical aid card and ID upon arrival.</span>
              </div>

              <div className="p-5 rounded-[var(--radius-image)] bg-background border border-border/80">
                <h4 className="font-heading font-semibold text-sm sm:text-base text-foreground mb-2">Private Self-Paying Patients</h4>
                <p className="mb-3">
                  For private patients without medical scheme cover, transparent tariffs and fee estimates are provided prior to non-emergency procedures. Card and electronic payments are accepted at all casualty administration desks.
                </p>
                <span className="text-xs text-accent font-semibold">Emergency resuscitation is never delayed for payment authorization.</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
