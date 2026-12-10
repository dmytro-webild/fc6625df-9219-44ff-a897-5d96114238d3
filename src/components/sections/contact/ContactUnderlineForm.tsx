import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Field = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
};

type Button = { text: string };

type ContactUnderlineFormProps = {
  title?: string;
  formTitle?: string;
  fields?: Field[];
  servicesLabel?: string;
  services?: string[];
  button?: Button;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 1, delay });

const ImagePanel = ({ src, alt, reduce }: { src: string; alt: string; reduce: boolean | null }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const ready = useImageReady(ref, inView);
  const go = inView && ready;
  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 72 }}
      animate={go ? { opacity: 1, y: 0 } : undefined}
      transition={spring(0.2)}
      className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-[var(--radius-card)] lg:aspect-auto"
    >
      <MotionMedia
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        initial={reduce ? false : { scale: 1.18 }}
        animate={go ? { scale: 1 } : undefined}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="absolute inset-0 size-full object-cover"
      />
    </motion.div>
  );
};

const ContactUnderlineForm = ({
  title = "Contact PMCG Administration",
  formTitle = "Send an Inquiry",
  fields = [
    { name: "fullName", label: "Full name", type: "text", placeholder: "Your full name", required: true },
    { name: "email", label: "Email address", type: "email", placeholder: "Cordelia@casualtygroup.co.za", required: true },
    { name: "phone", label: "Phone number", type: "tel", placeholder: "011 365 1555", required: false },
    { name: "organization", label: "Hospital or Company Name", type: "text", placeholder: "Organization name", required: false },
    { name: "message", label: "Inquiry details", type: "textarea", placeholder: "How can Prime Medical Casualty Group assist you?", required: true },
  ],
  servicesLabel = "Inquiry Type",
  services = [
    "Hospital Executive / ED Management",
    "Employer IOD / COIDA Coordination",
    "Doctor Career & Placement",
    "CPD Educational Lectures",
    "General Patient Inquiry",
  ],
  button = { text: "Send Inquiry to PMCG" },
  submitText,
  successText = "Thank you. Your inquiry has been submitted to PMCG administration.",
  sendingText = "Submitting inquiry...",
  errorText = "Error sending. Please email Cordelia@casualtygroup.co.za directly.",
  imageSrc = "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256520-71llf7tf.jpg",
  imageAlt = "PMCG Administration Team",
  ariaLabel,
  className,
}: ContactUnderlineFormProps) => {
  const uid = useId();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const [selectedService, setSelectedService] = useState<string>(services[0] || "");
  const form = useSiteForm();

  const mainSubmitText = submitText || button.text;

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className={cn("mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(2rem,4vw,3rem)] lg:grid-cols-2", !imageSrc && "lg:gap-x-[clamp(2rem,6vw,6rem)]")}>
        <div className={cn("@container min-w-0", imageSrc && "lg:col-span-2")}>
          <MakroTitle
            text={title}
            className={cn(
              "text-[length:min(var(--text-h1)*1.15,11cqw)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]",
              imageSrc ? "max-w-[20ch]" : "max-w-[12ch]",
            )}
          />
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 72 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring(0.1)}
          className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground"
        >
          {formTitle && (
            <h3 className="px-[clamp(1rem,3vw,2.25rem)] pb-[clamp(1.25rem,2.4vw,2rem)] pt-[clamp(1.25rem,2.6vw,2.25rem)] text-balance text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.03em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
              {formTitle}
            </h3>
          )}
          <form onSubmit={form.onSubmit} className="flex flex-1 flex-col gap-[clamp(1.5rem,2.6vw,2.25rem)] rounded-[calc(var(--radius-card)-0.5rem)] bg-card px-[clamp(1rem,3vw,2.25rem)] py-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground">
            {form.honeypot}

            {services.length > 0 && (
              <div className="flex flex-col gap-2">
                <p className="text-[length:var(--text-small)] font-semibold uppercase tracking-wider text-muted-foreground">
                  {servicesLabel}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {services.map((svc) => (
                    <button
                      key={svc}
                      type="button"
                      onClick={() => setSelectedService(svc)}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                        selectedService === svc ? "bg-accent text-accent-foreground" : "bg-background text-foreground hover:bg-muted"
                      )}
                    >
                      {svc}
                    </button>
                  ))}
                </div>
                <input type="hidden" name="inquiryType" value={selectedService} />
              </div>
            )}

            <div className="grid grid-cols-1 gap-[clamp(1.5rem,2.6vw,2.25rem)] sm:grid-cols-2">
              {fields.slice(0, 4).map((f) => (
                <div key={f.name} className="flex min-w-0 flex-col gap-2">
                  <label htmlFor={`${uid}-${f.name}`} className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                    {f.label}
                  </label>
                  <input
                    id={`${uid}-${f.name}`}
                    name={f.name}
                    type={f.type || "text"}
                    required={f.required}
                    placeholder={f.placeholder}
                    disabled={form.sent}
                    className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                  />
                </div>
              ))}
            </div>

            {fields.find((f) => f.type === "textarea" || f.name === "message") && (
              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-message`} className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                  Inquiry details
                </label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  required
                  rows={4}
                  placeholder="How can Prime Medical Casualty Group assist you?"
                  disabled={form.sent}
                  className="w-full min-w-0 resize-none border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] leading-[1.5] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-foreground disabled:opacity-60"
                />
              </div>
            )}

            <div className="mt-auto flex flex-col gap-3">
              <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary w-full disabled:cursor-default disabled:opacity-60">
                {form.sending ? sendingText : form.failed ? errorText : mainSubmitText}
              </button>
              <p className="text-[11px] text-center text-muted-foreground">
                General administration contact:{" "}
                <a href="mailto:Cordelia@casualtygroup.co.za" className="underline hover:text-foreground">
                  Cordelia@casualtygroup.co.za
                </a>
              </p>
              <AnimatePresence>
                {form.sent && (
                  <motion.p
                    role="status"
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={spring()}
                    className="text-center text-[length:var(--text-body)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]"
                  >
                    {successText}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>
        {imageSrc && <ImagePanel src={imageSrc} alt={imageAlt} reduce={reduce} />}
      </div>
    </section>
  );
};

export default ContactUnderlineForm;
