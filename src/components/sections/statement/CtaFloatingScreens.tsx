import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useImageReady } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";
import Media, { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;
const BOARD_SPRING = { type: "spring", bounce: 0, duration: 1.4 } as const;
const VIEW = { once: true, margin: "0px 0px -8% 0px" } as const;

type Button = { text: string; href: string };
type FloatingItem = { imageSrc: string; imageAlt?: string };

type CtaFloatingScreensProps = {
  tag?: string;
  title?: string;
  word?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  primaryCta?: Button;
  secondaryCta?: Button;
  items?: FloatingItem[];
  imageSrc?: string;
  imageAlt?: string;
  logoSrc?: string;
  logoAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const CtaFloatingScreens = ({
  tag = "Partner with PMCG",
  title = "Elevate clinical standards across South Africa.",
  primaryButton = { text: "Explore Our Units", href: "/units" },
  secondaryButton = { text: "Contact Management", href: "#contact" },
  primaryCta,
  secondaryCta,
  items = [],
  imageSrc,
  imageAlt,
  logoSrc,
  logoAlt,
  ariaLabel,
  className,
}: CtaFloatingScreensProps) => {
  const reduce = useReducedMotion();
  const boardRef = useRef<HTMLImageElement>(null);
  const boardIn = useInView(boardRef, { once: true, margin: "0px 0px -10% 0px" });
  const boardReady = useImageReady(boardRef, boardIn);

  const mainImage = imageSrc || items[0]?.imageSrc || "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928131071-vrtgxp1q.jpg";
  const mainAlt = imageAlt || items[0]?.imageAlt || "PMCG Clinical Excellence";

  const btnPrimary = primaryCta ?? primaryButton;
  const btnSecondary = secondaryCta ?? secondaryButton;

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[calc(var(--section-space)/2)]", className)}>
      <div data-button="lime" className="relative isolate mx-[var(--panel-inset)] overflow-hidden rounded-[var(--radius-card)] bg-deep pt-[var(--section-space)] text-white">
        <Media
          src={mainImage}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          data-wash=""
          className="pointer-events-none absolute inset-0 -z-2 size-full scale-[1.4] object-cover blur-[56px] saturate-[0.6]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 bg-linear-to-b from-black/60 via-black/40 to-black/65" />
        <div className="mx-auto flex w-[var(--container)] flex-col items-center">
          {tag && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEW}
              transition={SPRING}
              className="mb-6 rounded-full bg-white/10 px-4 py-1 text-[length:var(--text-label)] text-white"
            >
              {tag}
            </motion.p>
          )}
          {logoSrc && (
            <MotionMedia
              src={logoSrc}
              alt={logoAlt ?? ""}
              aria-hidden={logoAlt ? undefined : true}
              loading="lazy"
              decoding="async"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEW}
              transition={SPRING}
              className="mb-8 h-[clamp(2rem,3.4vw,3rem)] w-auto max-w-[10rem] object-contain"
            />
          )}
          <MakroTitle text={title} className="max-w-[20ch] text-center text-[length:var(--text-h1)] leading-[1.2]" />
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 96 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={{ ...SPRING, delay: 0.1 }}
            className="mt-[clamp(2rem,4vw,3rem)] flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center"
          >
            {btnPrimary && (
              <a href={btnPrimary.href} className="btn-primary btn-lime btn-lg sm:min-w-[12rem]">
                {btnPrimary.text}
              </a>
            )}
            {btnSecondary && (
              <a href={btnSecondary.href} className="btn-secondary btn-lg sm:min-w-[12rem]">
                {btnSecondary.text}
              </a>
            )}
          </motion.div>
        </div>
        <div className="relative mx-auto mt-[clamp(3rem,7vw,5.5rem)] w-[var(--container)] [perspective:1200px]">
          <MotionMedia
            src={mainImage}
            alt={mainAlt}
            aria-hidden={mainAlt ? undefined : true}
            loading="lazy"
            decoding="async"
            initial={reduce ? false : { rotateX: 8, y: 66, opacity: 0 }}
            ref={boardRef}
            animate={boardIn && boardReady ? { rotateX: 0, y: 0, opacity: 1 } : undefined}
            transition={{ ...BOARD_SPRING, opacity: { duration: 0.6 } }}
            className="-mb-[18%] block aspect-[16/10] w-full origin-bottom rounded-[var(--radius-card)] object-cover [mask-image:linear-gradient(to_bottom,black_35%,transparent_82%)]"
          />
        </div>
      </div>
    </section>
  );
};

export default CtaFloatingScreens;
