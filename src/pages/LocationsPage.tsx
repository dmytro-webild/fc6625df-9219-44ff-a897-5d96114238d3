import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import { MapPin, Phone, Clock, UserCheck } from "lucide-react";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function LocationsPage() {
  const reduce = useReducedMotion();

  const hospitalLocations = [
    {
      id: "n17",
      name: "Netcare N17 Hospital",
      region: "Springs, East Rand, Gauteng",
      address: "Tonk Meter Drive, Selection Park, Springs, 1559",
      phone: "+27 11 365 1555",
      phoneFormatted: "011 365 1555",
      emergencyHours: "24 Hours / 365 Days",
      image:
        "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928137611-fuec050j.jpg",
      imageAlt: "Netcare N17 Hospital Casualty Department Springs",
      leadDoctor: "Dr Siyabonga Mavuso",
      entranceInfo:
        "Primary Emergency Casualty Entrance via Tonk Meter Drive main gate. Direct ambulance transfer bay and dedicated emergency patient parking.",
      capabilities: [
        "24/7 Level-1 Acute Trauma Triage",
        "Dedicated Emergency Doctor Staffing",
        "Ambulance Direct Transfer Bay",
        "On-site Diagnostic X-Ray & CT Imaging",
        "Statutory IOD / COIDA Processing",
      ],
    },
    {
      id: "pretoria-east",
      name: "Netcare Pretoria East Hospital",
      region: "Pretoria, Gauteng",
      address: "Cnr Garsfontein Rd & Netcare Rd, Moreleta Park, Pretoria, 0044",
      phone: "+27 11 365 1555",
      phoneFormatted: "011 365 1555",
      emergencyHours: "24 Hours / 365 Days",
      image:
        "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928136171-skt9k2u3.jpg",
      imageAlt: "Netcare Pretoria East Hospital Emergency Department",
      leadDoctor: "Dr Tyler McKee",
      entranceInfo:
        "Emergency Casualty Entrance located on Netcare Road. Dedicated triage bay, rapid cardiac stabilization suite, and visitor parking.",
      capabilities: [
        "High-Acuity Emergency Casualty Unit",
        "Advanced Resuscitation Suites",
        "Cardiovascular & Specialist On-Call Integration",
        "Continuous Quality & Audit Monitoring",
        "Dedicated Pediatric Triage Bay",
      ],
    },
    {
      id: "kroonstad",
      name: "Netcare Kroon Hospital",
      region: "Kroonstad, Free State",
      address: "1 Du Plessis Street, Kroonstad, 9499",
      phone: "+27 11 365 1555",
      phoneFormatted: "011 365 1555",
      emergencyHours: "24 Hours / 365 Days",
      image:
        "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928134650-59ad6ns1.jpg",
      imageAlt: "Netcare Kroon Hospital Casualty Department Kroonstad",
      leadDoctor: "Dr Therese Van Graan",
      entranceInfo:
        "Main entrance on 1 Du Plessis Street. 24/7 Regional trauma triage, outpatient care desk, and emergency ambulance reception.",
      capabilities: [
        "24/7 Regional Emergency Casualty Care",
        "Full General Practice & Emergency Doctor Staffing",
        "Workplace & IOD Injury Triage",
        "Rural Clinic Transfer Protocol",
        "Community Outreach & Emergency Support",
      ],
    },
  ];

  const appear = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 32 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { ...spring, delay } };

  return (
    <div className="relative isolate bg-background text-foreground">
      {/* Hero / Header Section */}
      <section className="relative overflow-hidden pt-[clamp(6.5rem,9vw,8.5rem)] pb-[clamp(3rem,5vw,4.5rem)] text-foreground">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <motion.div {...appear(0)} className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground">
            <MapPin aria-hidden="true" className="size-4 shrink-0 opacity-75" strokeWidth={1.5} />
            <p className="truncate text-[length:var(--text-label)] leading-[1.5]">Locations, Contacts & Practical Access</p>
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
            PMCG manages 24/7 emergency casualty departments across three premier Netcare hospital facilities in Gauteng and the Free State, offering equal clinical excellence and rapid trauma response.
          </motion.p>
        </div>
      </section>

      {/* Hospital Locations Grid - Equal Prominence */}
      <section className="py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-3">
            {hospitalLocations.map((unit, idx) => (
              <motion.div
                key={unit.id}
                id={unit.id}
                {...appear(0.1 + idx * 0.1)}
                className="flex flex-col justify-between rounded-[var(--radius-card)] bg-card p-[8px] text-card-foreground"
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

                    <div className="border-y border-border/60 py-4 mb-5 space-y-2.5">
                      <div className="flex justify-between items-center text-[length:var(--text-small)]">
                        <span className="flex items-center gap-1.5 text-muted-foreground font-medium">
                          <Phone className="size-3.5 opacity-70" /> Direct Line:
                        </span>
                        <a href={`tel:${unit.phoneFormatted}`} className="font-semibold text-foreground hover:text-accent transition-colors">
                          {unit.phoneFormatted}
                        </a>
                      </div>
                      <div className="flex justify-between items-center text-[length:var(--text-small)]">
                        <span className="flex items-center gap-1.5 text-muted-foreground font-medium">
                          <Clock className="size-3.5 opacity-70" /> Status:
                        </span>
                        <span className="font-semibold text-accent">{unit.emergencyHours}</span>
                      </div>
                      <div className="flex justify-between items-center text-[length:var(--text-small)]">
                        <span className="flex items-center gap-1.5 text-muted-foreground font-medium">
                          <UserCheck className="size-3.5 opacity-70" /> Clinical Lead:
                        </span>
                        <span className="font-semibold text-foreground">{unit.leadDoctor}</span>
                      </div>
                    </div>

                    {/* Practical Access Note */}
                    <div className="rounded-[var(--radius-image)] bg-background p-4 border border-border/50 mb-5">
                      <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-foreground mb-1">
                        Practical Access & Entrance:
                      </p>
                      <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                        {unit.entranceInfo}
                      </p>
                    </div>

                    <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                      Emergency Unit Capabilities:
                    </p>
                    <ul className="space-y-2 text-[length:var(--text-small)] text-muted-foreground">
                      {unit.capabilities.map((cap, cIdx) => (
                        <li key={cIdx} className="flex items-center gap-2">
                          <div className="size-1.5 rounded-full bg-accent shrink-0" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-[clamp(16px,2vw,24px)] pb-[clamp(16px,2vw,24px)] pt-2">
                  <a
                    href={`tel:${unit.phoneFormatted}`}
                    className="btn-primary btn-sm w-full justify-center text-center"
                  >
                    Call Unit Direct Line ({unit.phoneFormatted})
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Emergency Access Protocol */}
      <section className="py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <motion.div {...appear(0.1)} className="rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,4vw,3.5rem)] text-card-foreground">
            <div className="max-w-3xl">
              <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-3 inline-block font-medium">
                Practical Patient Guidance
              </span>
              <h2 className="text-[length:var(--text-h2)] font-heading leading-[1.25] tracking-[var(--heading-tracking)] text-foreground mb-8">
                Emergency Department Access & Triage Protocol
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
                <div className="rounded-[var(--radius-image)] bg-background p-5 border border-border/60">
                  <span className="text-[length:var(--text-small)] text-accent font-semibold">01 / Triage Assessment</span>
                  <h3 className="font-heading text-[length:calc(var(--text-h3)*0.9)] text-foreground mt-2 mb-1.5">Immediate Medical Check</h3>
                  <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                    Patients are evaluated instantly upon arrival by qualified triage nurses according to national emergency acuity guidelines.
                  </p>
                </div>

                <div className="rounded-[var(--radius-image)] bg-background p-5 border border-border/60">
                  <span className="text-[length:var(--text-small)] text-accent font-semibold">02 / Acute Resuscitation</span>
                  <h3 className="font-heading text-[length:calc(var(--text-h3)*0.9)] text-foreground mt-2 mb-1.5">Doctor Resuscitation</h3>
                  <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                    High-acuity cases are stabilized immediately in our resuscitation bays under experienced emergency doctor oversight.
                  </p>
                </div>

                <div className="rounded-[var(--radius-image)] bg-background p-5 border border-border/60">
                  <span className="text-[length:var(--text-small)] text-accent font-semibold">03 / Care Disposition</span>
                  <h3 className="font-heading text-[length:calc(var(--text-h3)*0.9)] text-foreground mt-2 mb-1.5">Admission or Discharge</h3>
                  <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                    Comprehensive treatment reports are provided for GP follow-up, specialist referral, or hospital ward admission.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Inquiry Form */}
      <div id="contact" className="pt-4 pb-[var(--section-space)]">
        <ContactUnderlineForm
          title="Hospital Location & Emergency Inquiries"
          fields={[
            {
              name: "fullName",
              label: "Full Name",
              type: "text",
              placeholder: "Your full name",
              required: true,
            },
            {
              name: "phone",
              label: "Contact Number",
              type: "tel",
              placeholder: "e.g. ",
              required: true,
            },
            {
              name: "hospitalUnit",
              label: "Hospital Unit of Interest",
              type: "text",
              placeholder: "Netcare N17 / Netcare Pretoria East / Netcare Kroon",
              required: false,
            },
            {
              name: "message",
              label: "How can our casualty administration assist?",
              type: "textarea",
              placeholder: "Your inquiry details...",
              required: true,
            },
          ]}
          button={{ text: "Submit Location Inquiry" }}
        />
      </div>
    </div>
  );
}
