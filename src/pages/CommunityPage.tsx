import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import Media from "@/components/kit/Media";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import EditablePhotoCollections from "@/components/sections/gallery/EditablePhotoCollections";
import { GENERAL_CONTACT_EMAIL } from "@/data/contactData";
import { List, CheckCircle2 } from "lucide-react";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function CommunityPage() {
  const reduce = useReducedMotion();

  const appear = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 32 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { ...spring, delay } };

  return (
    <div className="relative isolate bg-background text-foreground">
      {/* Hero / Header Section */}
      <section className="relative overflow-hidden pt-[clamp(6.5rem,9vw,8.5rem)] pb-[clamp(3rem,5vw,4.5rem)] text-foreground">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          <motion.div {...appear(0)} className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground shadow-xs">
            <List aria-hidden="true" className="size-4 shrink-0 text-accent opacity-90" strokeWidth={1.5} />
            <p className="truncate text-[length:var(--text-label)] leading-[1.5]">Community & Corporate Social Investment (CSI)</p>
          </motion.div>

          <MakroTitle
            tag="h1"
            text="Care beyond our units."
            className="mt-6 max-w-[16em] text-[length:var(--text-display)] font-semibold leading-none tracking-[var(--heading-tracking)]"
          />

          <motion.p
            {...appear(0.1)}
            className="mt-6 max-w-[34em] text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground text-balance"
          >
            Prime Medical Casualty Group extends clinical care beyond emergency rooms. We support social development and health literacy initiatives across the communities served by our Netcare partner hospitals.
          </motion.p>
        </div>
      </section>

      {/* Intro Feature Card */}
      <section className="py-[clamp(2.5rem,4vw,4rem)]">
        <div className="mx-auto w-[var(--container)] px-4">
          <motion.div {...appear(0.15)} className="rounded-[var(--radius-card)] bg-card p-[8px] sm:p-[12px] text-card-foreground border border-border shadow-xs">
            <div className="grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-12 items-center">
              <div data-wash-frame="" className="relative isolate aspect-[16/10] lg:aspect-auto lg:h-[420px] lg:col-span-7 overflow-hidden rounded-[calc(var(--radius-card)-8px)] bg-deep/30">
                <Media
                  src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1797251033459-qzrn679v.jpg"
                  alt="PMCG Mandela Day Community Outreach Initiative"
                  className="size-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-[clamp(1.25rem,3vw,2.25rem)] flex flex-col justify-center">
                <span className="w-fit rounded-full bg-secondary px-[0.875rem] py-[0.375rem] text-[length:var(--text-small)] font-medium text-secondary-foreground mb-4">
                  Community CSI & Social Outreach
                </span>
                <h2 className="font-heading text-[length:var(--text-h2)] leading-[1.25] tracking-[var(--heading-tracking)] text-foreground mb-4">
                  Mandela Day Initiatives & Sanitary Pad Drives
                </h2>
                <p className="text-[length:var(--text-body)] leading-[1.5] text-muted-foreground mb-6">
                  At PMCG, corporate social investment is driven by practical impact. Our clinical team actively participates in Mandela Day community projects and leads dedicated Sanitary Pad Drives to empower young underprivileged children and promote health dignity across local schools.
                </p>

                {/* Policy Highlight */}
                <div className="rounded-[var(--radius-image)] bg-background p-4 border border-border/60">
                  <div className="flex items-center gap-2 mb-1.5 text-foreground font-heading text-[length:var(--text-small)] font-semibold uppercase tracking-wider">
                    <CheckCircle2 className="size-4 text-accent shrink-0" />
                    Verified Community Impact
                  </div>
                  <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                    From Mandela Day volunteer outreach to ongoing sanitary pad distribution, every initiative directly supports young youth in the communities surrounding our hospital units.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CSI Photo Collections */}
      <EditablePhotoCollections />

      {/* Community Partnership Form */}
      <div id="contact" className="pt-12 pb-[var(--section-space)]">
        <ContactUnderlineForm
          title="Community & CSI Partnership Enquiries"
          formTitle="Explore Community Collaboration"
          fields={[
            {
              name: "fullName",
              label: "Representative / Contact Name",
              type: "text",
              placeholder: "Your full name",
              required: true,
            },
            {
              name: "organizationName",
              label: "Organization / School / NGO Name",
              type: "text",
              placeholder: "Organization name",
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
              label: "Contact Phone Number",
              type: "tel",
              placeholder: "011 365 1555",
              required: true,
            },
            {
              name: "message",
              label: "Proposed Community Initiative / Partnership Details",
              type: "textarea",
              placeholder: "Describe the proposed community outreach, health literacy drive, or school CPR workshop...",
              required: true,
            },
          ]}
          servicesLabel="Select CSI Initiative Focus"
          services={[
            "Mandela Day Community Initiatives",
            "Sanitary Pad Drives for Underprivileged Youth",
            "Community CPR & First-Aid Training",
            "Public Health & Health Literacy Campaigns",
          ]}
          button={{ text: "Submit Community Proposal" }}
        />
      </div>
    </div>
  );
}
