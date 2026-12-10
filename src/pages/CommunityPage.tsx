import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import Media, { MotionMedia } from "@/components/kit/Media";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import { List, CheckCircle2 } from "lucide-react";

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function CommunityPage() {
  const reduce = useReducedMotion();

  const projectFrameworks = [
    {
      title: "School Emergency Literacy & Basic First-Aid",
      category: "Educational Outreach",
      status: "Approved Structural Framework",
      location: "Springs & Pretoria High Schools",
      summary:
        "Structured awareness workshops aimed at educating high school learners on recognizing medical emergencies, basic CPR steps, and calling emergency services rapidly.",
      contribution:
        "PMCG emergency doctors and clinical staff facilitate interactive sessions and provide educational material for participating schools.",
      photo:
        "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404635-ss4duo4s.jpg",
      photoAlt: "PMCG Clinical Lead Conducting Community Health Session",
    },
    {
      title: "Public Health Awareness & Blood Donation Support",
      category: "Public Health Initiative",
      status: "Approved Structural Framework",
      location: "East Rand & Pretoria Regional Centers",
      summary:
        "Community health campaigns focused on cardiovascular health awareness, seasonal influenza prevention, and blood donation participation support.",
      contribution:
        "Medical staff consultation, health screening guidance, and educational distribution during national health awareness awareness weeks.",
      photo:
        "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404633-66wr7dys.jpg",
      photoAlt: "PMCG Medical Professionals Engaging in Public Health Guidance",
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
            <List aria-hidden="true" className="size-4 shrink-0 opacity-75" strokeWidth={1.5} />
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
        <div className="mx-auto w-[var(--container)]">
          <motion.div {...appear(0.15)} className="rounded-[var(--radius-card)] bg-card p-[8px] sm:p-[12px] text-card-foreground">
            <div className="grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-12 items-center">
              <div data-wash-frame="" className="relative isolate aspect-[16/10] lg:aspect-auto lg:h-[420px] lg:col-span-7 overflow-hidden rounded-[calc(var(--radius-card)-8px)] bg-deep/30">
                <Media
                  src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404635-ss4duo4s.jpg"
                  alt="Prime Medical Casualty Group Community Outreach Team"
                  className="size-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-[clamp(1.25rem,3vw,2.25rem)] flex flex-col justify-center">
                <span className="w-fit rounded-full bg-secondary px-[0.875rem] py-[0.375rem] text-[length:var(--text-small)] font-medium text-secondary-foreground mb-4">
                  Authentic Community Impact
                </span>
                <h2 className="font-heading text-[length:var(--text-h2)] leading-[1.25] tracking-[var(--heading-tracking)] text-foreground mb-4">
                  Structured Governance for Community Initiatives
                </h2>
                <p className="text-[length:var(--text-body)] leading-[1.5] text-muted-foreground mb-6">
                  PMCG maintains strict standards of truthfulness and integrity across all corporate reporting. Every community project featured on our site represents verified, partner-approved outreach with authentic documented details.
                </p>

                {/* Policy Highlight */}
                <div className="rounded-[var(--radius-image)] bg-background p-4 border border-border/60">
                  <div className="flex items-center gap-2 mb-1.5 text-foreground font-heading text-[length:var(--text-small)] font-semibold uppercase tracking-wider">
                    <CheckCircle2 className="size-4 text-accent shrink-0" />
                    Verified Reporting Commitment
                  </div>
                  <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                    We publish project details only when backed by documented partner consent and verified metrics, ensuring our community narrative remains honest and transparent.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Approved Project Story Layouts */}
      <section className="py-[var(--section-space)]">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center">
          <motion.p {...appear(0)} className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] leading-[1.5] text-secondary-foreground whitespace-nowrap">
            Project Showcase Framework
          </motion.p>
          <MakroTitle
            text="Confirmed & Active Community Initiatives"
            className="mt-5 max-w-[20em] text-center text-[length:var(--text-h1)] leading-[1.2] tracking-[var(--heading-tracking)]"
          />
          <motion.p {...appear(0.1)} className="mt-4 max-w-[32em] text-center text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
            Structural design modules ready for onboarding confirmed PMCG project stories and authentic photo updates.
          </motion.p>

          <div className="mt-[clamp(2.5rem,5vw,3.5rem)] grid w-full grid-cols-1 gap-[var(--gap)] md:grid-cols-2">
            {projectFrameworks.map((item, idx) => (
              <motion.article
                key={idx}
                {...appear(0.1 + idx * 0.1)}
                className="flex flex-col justify-between rounded-[var(--radius-card)] bg-card p-[8px] text-card-foreground"
              >
                <div>
                  <div className="relative isolate aspect-[16/10] overflow-hidden rounded-[calc(var(--radius-card)-8px)] bg-deep/30">
                    <MotionMedia
                      src={item.photo}
                      alt={item.photoAlt}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="px-[clamp(16px,2vw,24px)] pt-[clamp(20px,2.4vw,28px)] pb-[16px]">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="rounded-full bg-secondary px-3 py-0.5 text-[length:var(--text-small)] font-medium text-secondary-foreground">
                        {item.category}
                      </span>
                      <span className="text-[length:var(--text-small)] text-muted-foreground">
                        {item.location}
                      </span>
                    </div>
                    <h3 className="font-heading text-[length:calc(var(--text-h3)*0.95)] leading-[1.3] tracking-[var(--heading-tracking)] text-foreground mb-3">
                      {item.title}
                    </h3>
                    <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.5] mb-5">
                      {item.summary}
                    </p>

                    <div className="rounded-[var(--radius-image)] bg-background p-4 border border-border/50">
                      <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-foreground mb-1">
                        PMCG Support Scope:
                      </p>
                      <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">
                        {item.contribution}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-[clamp(16px,2vw,24px)] pb-[clamp(16px,2vw,24px)] pt-2">
                  <a href="#partnership-enquiry" className="btn-secondary btn-sm w-full text-center justify-center">
                    Inquire Regarding Initiative
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Community Partnership Guidelines */}
      <section className="py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <motion.div {...appear(0.1)} className="rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,4vw,3.5rem)] text-card-foreground">
            <div className="max-w-3xl">
              <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground w-fit mb-4 inline-block font-medium">
                Collaboration Principles
              </span>
              <h2 className="text-[length:var(--text-h2)] font-heading leading-[1.25] tracking-[var(--heading-tracking)] text-foreground mb-8">
                Partnership & Community Sponsorship Engagement
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--gap)]">
                <div className="rounded-[var(--radius-image)] bg-background p-6 border border-border/60">
                  <h3 className="font-heading text-[length:var(--text-h3)] text-foreground mb-2">
                    Health Awareness Collaboration
                  </h3>
                  <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
                    We welcome inquiries from educational institutions, registered non-profits, and regional healthcare bodies seeking medical talk facilitators or CPR awareness workshops.
                  </p>
                </div>

                <div className="rounded-[var(--radius-image)] bg-background p-6 border border-border/60">
                  <h3 className="font-heading text-[length:var(--text-h3)] text-foreground mb-2">
                    Transparent Evaluation Process
                  </h3>
                  <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.5]">
                    Partnership inquiries invite organizations to discuss future initiatives. Submitting an inquiry starts an exploratory review and does not guarantee financial sponsorship.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Inquiry Form */}
      <div id="partnership-enquiry" className="pt-4 pb-[var(--section-space)]">
        <ContactUnderlineForm
          title="Community Partnership Inquiry"
          fields={[
            {
              name: "organizationName",
              label: "Organization / Institution Name",
              type: "text",
              placeholder: "Name of school, NPO, or healthcare entity",
              required: true,
            },
            {
              name: "contactPerson",
              label: "Contact Person",
              type: "text",
              placeholder: "Full name",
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
              name: "proposalSummary",
              label: "Proposed Community Initiative",
              type: "textarea",
              placeholder: "Describe the initiative purpose, location, and how PMCG can assist...",
              required: true,
            },
          ]}
          button={{ text: "Submit Partnership Proposal" }}
        />
      </div>
    </div>
  );
}
