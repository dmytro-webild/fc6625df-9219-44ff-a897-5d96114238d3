import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import DeferredMap from "@/components/ui/DeferredMap";
import IodChecklistSection from "@/components/sections/checklist/IodChecklistSection";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import { HOSPITAL_UNITS, GENERAL_CONTACT_EMAIL } from "@/data/contactData";
import { MapPin, Phone, Clock, UserCheck, Navigation } from "lucide-react";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function LocationsPage() {
  const reduce = useReducedMotion();

  const appear = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 32 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { ...spring, delay },
        };

  return (
    <div className="relative isolate bg-background text-foreground">
      {/* Hero / Header Section */}
      <section className="relative overflow-hidden pt-[clamp(6.5rem,9vw,8.5rem)] pb-[clamp(3rem,5vw,4.5rem)] text-foreground">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <motion.div
            {...appear(0)}
            className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground shadow-xs"
          >
            <MapPin aria-hidden="true" className="size-4 shrink-0 text-accent opacity-90" strokeWidth={1.5} />
            <p className="truncate text-[length:var(--text-label)] leading-[1.5]">
              Locations, Direct Casualty Contacts & Access Details
            </p>
          </motion.div>

          <MakroTitle
            tag="h1"
            text="Hospital Emergency Departments"
            className="mt-6 max-w-[18em] text-[length:var(--text-display)] font-semibold leading-none tracking-[var(--heading-tracking)]"
          />

          <motion.p
            {...appear(0.1)}
            className="mt-6 max-w-[34em] text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground text-balance"
          >
            PMCG manages 24/7 emergency casualty departments across three premier Netcare hospital facilities in Gauteng and the Free State. Dedicated addresses, direct casualty numbers, and verified entrance details are available below without requiring form completion or tracking consent.
          </motion.p>
        </div>
      </section>

      {/* Hospital Locations Grid - Equal Prominence */}
      <section className="py-[var(--section-space)] border-b border-border">
        <div className="mx-auto w-[var(--container)] px-4">
          <div className="grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-3">
            {HOSPITAL_UNITS.map((unit, idx) => (
              <motion.div
                key={unit.id}
                id={unit.id}
                {...appear(0.1 + idx * 0.1)}
                className="flex flex-col justify-between rounded-[var(--radius-card)] bg-card p-2 text-card-foreground border border-border shadow-xs hover:border-accent/60 transition-all"
              >
                <div>
                  <div className="relative isolate aspect-[16/10] overflow-hidden rounded-[calc(var(--radius-card)-8px)] bg-deep/30">
                    <MotionMedia
                      src={unit.image}
                      alt={unit.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="px-[clamp(16px,2vw,24px)] pt-[clamp(20px,2.4vw,28px)] pb-[16px]">
                    <span className="mb-3 inline-block rounded-full bg-secondary px-3 py-0.5 text-[length:var(--text-small)] font-medium text-secondary-foreground">
                      {unit.region}
                    </span>
                    <h2 className="font-heading text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] text-foreground mb-2">
                      {unit.name}
                    </h2>
                    <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.5] mb-5">
                      {unit.address}
                    </p>

                    <div className="border-y border-border/60 py-4 mb-5 space-y-3">
                      {/* Casualty Direct Line vs Main Hospital Switchboard */}
                      <div className="flex justify-between items-center text-[length:var(--text-small)] bg-accent/10 p-2.5 rounded-[var(--radius-image)] border border-accent/20">
                        <span className="flex items-center gap-1.5 font-semibold text-accent">
                          <Phone className="size-4 shrink-0" /> Casualty Direct Line:
                        </span>
                        <a
                          href={`tel:${unit.phoneCasualtyTel}`}
                          className="font-bold text-foreground hover:text-accent transition-colors underline"
                        >
                          {unit.phoneCasualty}
                        </a>
                      </div>

                      <div className="flex justify-between items-center text-[length:var(--text-small)] px-1">
                        <span className="flex items-center gap-1.5 text-muted-foreground font-medium">
                          Main Hospital Switchboard:
                        </span>
                        <a
                          href={`tel:${unit.phoneMainTel}`}
                          className="font-semibold text-foreground hover:text-accent transition-colors"
                        >
                          {unit.phoneMain}
                        </a>
                      </div>

                      <div className="flex justify-between items-center text-[length:var(--text-small)] px-1">
                        <span className="flex items-center gap-1.5 text-muted-foreground font-medium">
                          <Clock className="size-3.5 opacity-70" /> Status / Hours:
                        </span>
                        <span className="font-semibold text-accent">{unit.emergencyHours}</span>
                      </div>

                      <div className="flex justify-between items-center text-[length:var(--text-small)] px-1">
                        <span className="flex items-center gap-1.5 text-muted-foreground font-medium">
                          <UserCheck className="size-3.5 opacity-70" /> Clinical Lead:
                        </span>
                        <span className="font-semibold text-foreground">{unit.leadDoctor}</span>
                      </div>
                    </div>

                    {/* Emergency Department Entrance / Access Details */}
                    <div className="rounded-[var(--radius-image)] bg-background p-4 border border-border/60 mb-5">
                      <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-foreground mb-1 flex items-center gap-1.5">
                        <Navigation className="size-3.5 text-accent" /> Emergency Entrance Access:
                      </p>
                      <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                        {unit.entranceInfo}
                      </p>
                    </div>

                    <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                      Emergency Unit Service Scope:
                    </p>
                    <ul className="space-y-2 text-[length:var(--text-small)] text-muted-foreground mb-4">
                      {unit.capabilities.map((cap, cIdx) => (
                        <li key={cIdx} className="flex items-center gap-2">
                          <div className="size-1.5 rounded-full bg-accent shrink-0" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Deferred Map Component */}
                    <div className="mt-6 pt-4 border-t border-border/60">
                      <DeferredMap unit={unit} />
                    </div>
                  </div>
                </div>

                <div className="px-[clamp(16px,2vw,24px)] pb-[clamp(16px,2vw,24px)] pt-2 flex flex-col gap-2">
                  <a
                    href={`tel:${unit.phoneCasualtyTel}`}
                    className="btn-primary btn-sm w-full justify-center text-center"
                  >
                    Call Casualty Direct ({unit.phoneCasualty})
                  </a>
                  <a
                    href={unit.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary btn-sm w-full justify-center text-center bg-background border border-border text-foreground"
                  >
                    Get Directions & Navigation
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IOD Admission Checklist & Patient Guidance */}
      <IodChecklistSection />

      {/* FAQs Section */}
      <FaqHairlineIndex />

      {/* Patient & General Enquiry Route Form */}
      <div id="contact" className="pt-4 pb-[var(--section-space)]">
        <ContactUnderlineForm
          title="Patient & Administration Enquiries"
          formTitle="Submit Patient / General Enquiry"
          fields={[
            {
              name: "fullName",
              label: "Full Name",
              type: "text",
              placeholder: "Your full name",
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
              label: "Contact Number",
              type: "tel",
              placeholder: "011 365 1555",
              required: true,
            },
            {
              name: "hospitalUnit",
              label: "Hospital Unit of Interest",
              type: "text",
              placeholder: "Netcare N17 / Pretoria East / Kroon Hospital",
              required: false,
            },
            {
              name: "message",
              label: "How can our casualty administration assist?",
              type: "textarea",
              placeholder: "State your general inquiry or patient administration request...",
              required: true,
            },
          ]}
          servicesLabel="Select Inquiry Category"
          services={[
            "General Patient Administration",
            "Emergency Unit Access Question",
            "Medical Aid & PMB Billing",
            "General Information",
          ]}
          button={{ text: "Submit Patient Enquiry" }}
        />
      </div>
    </div>
  );
}
