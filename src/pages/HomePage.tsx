import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import CtaFloatingScreens from "@/components/sections/statement/CtaFloatingScreens";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";
import PmcgArcs from "@/components/models/PmcgArcs";

export default function HomePage() {
  return (
    <>
      <ModelStage
        model={<PmcgArcs />}
        size={2.4}
        fixed={{
          sm: {
            y: 0.65,
            scale: 0.65,
          },
          scroll: {
            rotate: 360,
            tilt: 18,
            scale: 0.08,
            x: 0.04,
          },
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25,
        }}
      />

      <LoaderWordmarkHandoff brand="Prime Medical Casualty Group" />

      {/* 01. Hero Section */}
      <div
        id="hero"
        data-webild-section="HeroShapeSplit"
        data-webild-section-id="HeroShapeSplit-1"
        data-section="hero"
        data-model='[{"x": 0.28, "y": 0, "ry": 25, "scale": 1}]'
        className="relative z-[45]"
      >
        <HeroShapeSplit
          tag="01 / PMCG Medical Group"
          title="Care when it matters most."
          description="Emergency care, clinical leadership and learning, centred on people. Serving Netcare N17, Netcare Pretoria East, and Netcare Kroon Hospital."
          primaryButton={{
            text: "Find Emergency Unit",
            href: "/units",
          }}
          secondaryButton={{
            text: "Hospital & Partner Enquiries",
            href: "#contact",
          }}
          scrollLabel="Scroll to explore core themes"
          introDelay={0}
        />
      </div>

      {/* Audience Path Navigation Strip */}
      <div className="relative z-[45] bg-[#EBF3F8] border-y border-border py-8">
        <div className="w-[var(--container)] mx-auto px-4">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4 text-center">
            Find the right path for your needs
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <a
              href="/units"
              className="p-5 bg-background border border-border hover:border-[#DF007F] transition-all group"
            >
              <div className="w-3 h-3 rounded-full bg-[#DF007F] mb-3" />
              <h3 className="font-semibold text-lg group-hover:text-[#DF007F] transition-colors">
                Patients & Families
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                24/7 Casualty units at N17 Springs, Pretoria East & Kroonstad.
              </p>
              <span className="btn-link mt-3 text-xs">Find Nearest Unit &rarr;</span>
            </a>

            <a
              href="/employers"
              className="p-5 bg-background border border-border hover:border-[#028FCF] transition-all group"
            >
              <div className="w-3 h-3 rounded-full bg-[#028FCF] mb-3" />
              <h3 className="font-semibold text-lg group-hover:text-[#028FCF] transition-colors">
                Employers & IOD
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Injury on duty statutory coordination & occupational health.
              </p>
              <span className="btn-link mt-3 text-xs">COIDA & Services &rarr;</span>
            </a>

            <a
              href="/governance"
              className="p-5 bg-background border border-border hover:border-[#F29B01] transition-all group"
            >
              <div className="w-3 h-3 rounded-full bg-[#F29B01] mb-3" />
              <h3 className="font-semibold text-lg group-hover:text-[#F29B01] transition-colors">
                Hospital Executives
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Emergency department clinical leadership & governance partner.
              </p>
              <span className="btn-link mt-3 text-xs">Management Models &rarr;</span>
            </a>

            <a
              href="/education"
              className="p-5 bg-background border border-border hover:border-[#79B947] transition-all group"
            >
              <div className="w-3 h-3 rounded-full bg-[#79B947] mb-3" />
              <h3 className="font-semibold text-lg group-hover:text-[#79B947] transition-colors">
                Healthcare Professionals
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                CPD-accredited CME lectures, doctor placement & career growth.
              </p>
              <span className="btn-link mt-3 text-xs">Education & Careers &rarr;</span>
            </a>
          </div>
        </div>
      </div>

      {/* 02. Core Hospital Units Gallery */}
      <div
        id="gallery"
        data-webild-section="GalleryWordPanels"
        data-webild-section-id="GalleryWordPanels-1"
        data-section="gallery"
        data-model='[{"x": 0.3, "y": 0, "ry": 90, "scale": 0.85}]'
        className="relative z-[45]"
        data-scene
      >
        <GalleryWordPanels
          label="02 / Equal Prominence Units"
          title="Our 24/7 Casualty & Emergency Units"
          items={[
            {
              title: "N17 Springs",
              category: "Netcare N17 Hospital",
              description:
                "24/7 trauma & emergency department unit in Springs, East Rand. Fully staffed with dedicated emergency physicians and trauma nurses.",
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928137611-fuec050j.jpg",
              imageAlt: "Netcare N17 Hospital Springs",
            },
            {
              title: "Pretoria East",
              category: "Netcare Pretoria East Hospital",
              description:
                "High-acuity emergency casualty unit delivering advanced emergency medicine and specialist clinical governance in Pretoria.",
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928136171-skt9k2u3.jpg",
              imageAlt: "Netcare Pretoria East Hospital",
            },
            {
              title: "Kroonstad",
              category: "Netcare Kroon Hospital",
              description:
                "Comprehensive 24/7 casualty emergency services serving Kroonstad and the broader Free State community with round-the-clock care.",
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928134650-59ad6ns1.jpg",
              imageAlt: "Netcare Kroon Hospital Kroonstad",
            },
            {
              title: "Workplace Health",
              category: "Corporate & IOD Care",
              description:
                "Injury on duty (COIDA) coordination, return-to-work care pathways, and corporate occupational health assessments across all units.",
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928134230-l0hxeesv.jpg",
              imageAlt: "Workplace & Occupational Health",
            },
          ]}
        />
      </div>

      {/* Four Pillars / Connected Themes Bento */}
      <div
        id="process"
        data-webild-section="ProcessBentoPanels"
        data-webild-section-id="ProcessBentoPanels-1"
        data-section="process"
        data-model='[{"x": -0.28, "y": 0, "ry": -45, "scale": 0.9}]'
        className="relative z-[45]"
      >
        <ProcessBentoPanels
          tag="03 / Four Connected Themes"
          title="Patient Care, Governance, Education & Community"
          description="PMCG links acute emergency practice with clinical auditing, continuous professional education, and local community outreach."
          items={[
            {
              title: "1. Patient Care",
              description:
                "24/7 emergency casualty staffing, compassionate triage, acute resuscitation, and dedicated patient-centered emergency treatment.",
            },
            {
              title: "2. Clinical Governance",
              description:
                "Rigorous monthly Morbidity & Mortality (M&M) reviews, peer audits, research-backed protocol oversight, and quality metrics.",
            },
            {
              title: "3. Professional Education",
              description:
                "CPD-accredited CME lectures, emergency medicine workshops, mentorship for registrars, and structured clinical career growth.",
            },
            {
              title: "4. Community Contribution",
              description:
                "High school health literacy initiatives, rural clinic emergency response partnerships, and preventative corporate health programs.",
            },
          ]}
        />
      </div>

      {/* Clinical Capabilities List */}
      <div
        id="services"
        data-webild-section="ServicesGhostList"
        data-webild-section-id="ServicesGhostList-1"
        data-section="services"
        data-model='[{"x": 0.25, "y": 0, "ry": 180, "scale": 0.85}]'
        className="relative z-[45]"
      >
        <ServicesGhostList
          tag="Clinical Capabilities & Scope"
          items={[
            {
              title: "Emergency Department Management",
              description:
                "Complete casualty unit staffing, medical director oversight, and operational clinical leadership for hospital partners.",
            },
            {
              title: "Injury on Duty (IOD / COIDA) Care",
              description:
                "Immediate emergency treatment for injured workers and streamlined statutory documentation assistance for employers.",
            },
            {
              title: "Occupational Health Assessments",
              description:
                "Pre-employment medical screenings, periodic health surveillance, and workplace fitness-for-duty evaluations.",
            },
            {
              title: "CPD / CME Educational Lectures",
              description:
                "Regular accredited lectures and clinical skills workshops led by senior emergency physicians and specialists.",
            },
            {
              title: "General & Outpatient Acute Medicine",
              description:
                "Diagnostic support, acute medical stabilization, and collaborative outpatient follow-up care across all three units.",
              button: {
                text: "Enquire About Services",
                href: "#contact",
              },
            },
          ]}
          description="Verified clinical scope provided across Netcare N17 Springs, Netcare Pretoria East, and Netcare Kroon Hospital."
        />
      </div>

      {/* Management & Partnership Frameworks */}
      <div
        id="pricing"
        data-webild-section="PricingScopeColumns"
        data-webild-section-id="PricingScopeColumns-1"
        data-section="pricing"
        data-model='[{"x": -0.25, "y": 0, "ry": 270, "scale": 0.85}]'
        className="relative z-[45]"
      >
        <PricingScopeColumns
          tag="Partnering Frameworks"
          title="Clinical Partnership & Employer Solutions"
          description="Structured emergency unit management models for hospital directors and tailored occupational health coordination for corporate employers."
          items={[
            {
              title: "Employer IOD & Wellness",
              description:
                "COIDA injury management and occupational health screening for corporate clients and industrial employers.",
              price: "Tailored",
              period: "Per Corporate Partner",
              specs: [
                {
                  label: "Coverage",
                  value: "24/7 IOD Emergency Care",
                },
                {
                  label: "Documentation",
                  value: "COIDA Statutory Submissions",
                },
                {
                  label: "Surveillance",
                  value: "Workplace Health Audits",
                },
                {
                  label: "Reporting",
                  value: "Monthly Employer Summaries",
                },
              ],
              button: {
                text: "Enquire for Business",
                href: "/employers",
              },
            },
            {
              title: "Hospital ED Management",
              description:
                "Full emergency department management, medical leadership, staffing, and clinical governance partnership.",
              price: "Partnership",
              period: "Per Hospital Facility",
              specs: [
                {
                  label: "Coverage",
                  value: "24/7/365 ED Doctor Staffing",
                },
                {
                  label: "Leadership",
                  value: "Appointed Medical Director",
                },
                {
                  label: "Governance",
                  value: "Monthly M&M Audit Meetings",
                },
                {
                  label: "Quality",
                  value: "Real-time Clinical Audits",
                },
              ],
              button: {
                text: "Partner With PMCG",
                href: "/governance",
              },
            },
            {
              title: "CPD & Career Pathways",
              description:
                "Accredited continuing medical education, clinical skills development, and placement opportunities for doctors.",
              price: "Accredited",
              period: "CME Program",
              specs: [
                {
                  label: "Accreditation",
                  value: "CPD Point Issuance",
                },
                {
                  label: "Format",
                  value: "Hybrid Lectures & Workshops",
                },
                {
                  label: "Mentorship",
                  value: "Senior Specialist Peer Support",
                },
                {
                  label: "Placement",
                  value: "N17, Pretoria & Kroon Units",
                },
              ],
              button: {
                text: "Join PMCG Team",
                href: "/education",
              },
            },
          ]}
        />
      </div>

      {/* Clinical Leadership & Team Representation (Using attached verified images) */}
      <div className="relative z-[45] py-20 bg-background border-t border-border">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start justify-between mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#028FCF] mb-2">
                05 / Clinical Leadership & Team
              </p>
              <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-[#102C3A]">
                Driven by Experienced Emergency Physicians
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground text-sm mt-4 md:mt-0">
              PMCG unites dedicated doctors, clinical auditors, and administrative coordinators across our Netcare partner hospitals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Dr Tyler McKee */}
            <div className="border border-border p-4 bg-card rounded-none group hover:border-[#028FCF] transition-all">
              <div className="aspect-square overflow-hidden mb-4 bg-gray-200">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256518-l79a78xz.jpg"
                  alt="Dr Tyler McKee - PMCG Emergency Physician"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-semibold text-lg text-[#102C3A]">Dr Tyler McKee</h3>
              <p className="font-mono text-xs text-[#028FCF] uppercase tracking-wider">
                Emergency Physician
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Specialist in acute resuscitation, ED workflow, and clinical leadership.
              </p>
            </div>

            {/* Dr Therese Van Graan */}
            <div className="border border-border p-4 bg-card rounded-none group hover:border-[#DF007F] transition-all">
              <div className="aspect-square overflow-hidden mb-4 bg-gray-200">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256519-r61rvszn.jpg"
                  alt="Dr Therese Van Graan - PMCG Clinical Audit Lead"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-semibold text-lg text-[#102C3A]">Dr Therese Van Graan</h3>
              <p className="font-mono text-xs text-[#DF007F] uppercase tracking-wider">
                Clinical Audit Lead
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Leading M&M reflective reviews and clinical quality assurance standards.
              </p>
            </div>

            {/* Dr Siyabonga Mavuso */}
            <div className="border border-border p-4 bg-card rounded-none group hover:border-[#F29B01] transition-all">
              <div className="aspect-square overflow-hidden mb-4 bg-gray-200">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256517-dzkecxuy.jpg"
                  alt="Dr Siyabonga Mavuso - Emergency Medicine Lead"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-semibold text-lg text-[#102C3A]">Dr Siyabonga Mavuso</h3>
              <p className="font-mono text-xs text-[#F29B01] uppercase tracking-wider">
                Emergency Medicine Lead
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Overseeing acute casualty triage and trauma unit protocols.
              </p>
            </div>

            {/* Nomvula Dlamini */}
            <div className="border border-border p-4 bg-card rounded-none group hover:border-[#79B947] transition-all">
              <div className="aspect-square overflow-hidden mb-4 bg-gray-200">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256519-cc6zow6v.jpg"
                  alt="Nomvula Dlamini - Practice & IOD Coordinator"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-semibold text-lg text-[#102C3A]">Nomvula Dlamini</h3>
              <p className="font-mono text-xs text-[#79B947] uppercase tracking-wider">
                Practice & IOD Coordinator
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Coordinating employer COIDA claims and practice administration.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Statement CTA Banner */}
      <div
        id="cta"
        data-webild-section="CtaFloatingScreens"
        data-webild-section-id="CtaFloatingScreens-1"
        data-section="cta"
        data-model='[{"x": 0, "y": 0, "ry": 315, "scale": 0.8}]'
        className="relative z-[45]"
      >
        <CtaFloatingScreens
          tag="Partner with PMCG"
          title="Elevate clinical standards across South Africa."
          word="EXCELLENCE"
          primaryButton={{
            text: "Explore Our Units",
            href: "/units",
          }}
          secondaryButton={{
            text: "Contact Management",
            href: "#contact",
          }}
          items={[
            {
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928131071-vrtgxp1q.jpg",
              imageAlt: "PMCG Clinical Operations",
            },
            {
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256520-71llf7tf.jpg",
              imageAlt: "PMCG Clinical & Administrative Team",
            },
            {
              imageSrc:
                "https://img.b2bpic.net/free-photo/medic-consulting-elder-patient-with-face-mask-gloves-coronavirus-protection-healthcare-facility-young-doctor-helping-senior-woman-pandemic-checkup-appointment_482257-28089.jpg",
              imageAlt: "Emergency medical consultation",
            },
            {
              imageSrc:
                "https://img.b2bpic.net/free-photo/medical-team-doctor-s-office_23-2148168384.jpg",
              imageAlt: "Medical team collaboration",
            },
            {
              imageSrc:
                "https://img.b2bpic.net/free-photo/mid-adult-teacher-with-protective-face-masks-talking-group-university-students-lecture-hall_637285-8802.jpg",
              imageAlt: "Clinical education lecture hall",
            },
          ]}
        />
      </div>

      {/* Community & CSI Testimonials */}
      <div
        id="testimonial"
        data-webild-section="TestimonialPortraitQuote"
        data-webild-section-id="TestimonialPortraitQuote-1"
        data-section="testimonial"
        className="relative z-[45]"
      >
        <TestimonialPortraitQuote
          label="06 / Community Contribution"
          title="Extending Care into our Communities"
          items={[
            {
              quote:
                "Our team conducts emergency literacy and basic first-aid workshops for high school learners in Springs and Pretoria.",
              name: "Dr Tyler McKee",
              role: "Emergency Physician & Education Lead",
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256518-l79a78xz.jpg",
              imageAlt: "Dr Tyler McKee",
            },
            {
              quote:
                "Through continuous clinical governance and Morbidity & Mortality reviews, we build safer emergency pathways for every patient.",
              name: "Dr Therese Van Graan",
              role: "Clinical Audit Director",
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256519-r61rvszn.jpg",
              imageAlt: "Dr Therese Van Graan",
            },
            {
              quote:
                "Helping injured workers receive immediate emergency care and assisting employers with seamless COIDA documentation.",
              name: "Nomvula Dlamini",
              role: "Practice Manager & IOD Lead",
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256519-cc6zow6v.jpg",
              imageAlt: "Nomvula Dlamini",
            },
          ]}
        />
      </div>

      {/* FAQ Hairline Index */}
      <div
        id="faq"
        data-webild-section="FaqHairlineIndex"
        data-webild-section-id="FaqHairlineIndex-1"
        data-section="faq"
        className="relative z-[45]"
      >
        <FaqHairlineIndex
          tag="07 / Patient & Partner FAQ"
          title="Frequently Asked Questions"
          items={[
            {
              title: "Which hospital units are managed by PMCG?",
              description:
                "PMCG manages 24/7 casualty and emergency department units at Netcare N17 Hospital in Springs (East Rand), Netcare Pretoria East Hospital in Pretoria, and Netcare Kroon Hospital in Kroonstad (Free State).",
            },
            {
              title: "Are PMCG casualty units open 24/7?",
              description:
                "Yes. Our emergency doctor teams and casualty facilities operate round-the-clock 24/7/365 across all partner hospitals.",
            },
            {
              title: "How does PMCG handle Injury on Duty (IOD / COIDA) claims?",
              description:
                "Injured employees receive immediate emergency medical treatment at any of our three units. Our administrative team assists employers with required W.Cl.2 forms and statutory COIDA reporting.",
            },
            {
              title: "How can hospital directors partner with PMCG for ED management?",
              description:
                "Hospital executives can contact our management team directly through our partnership enquiry form or call our administrative offices to discuss clinical governance and doctor staffing models.",
            },
            {
              title: "What CPD and education programs does PMCG offer?",
              description:
                "We host accredited Continuing Medical Education (CME) lectures, clinical skills workshops, and reflective learning sessions for doctors, nursing staff, and medical professionals.",
            },
            {
              title: "How do I contact PMCG administrative offices?",
              description:
                "For administrative or non-emergency enquiries, call +27 11 365 1555 or email info@casualtygroup.co.za during office hours (Monday to Friday, 08:00 – 17:00).",
            },
          ]}
        />
      </div>

      {/* Contact Form */}
      <div
        id="contact"
        data-webild-section="ContactUnderlineForm"
        data-webild-section-id="ContactUnderlineForm-1"
        data-section="contact"
        className="relative z-[45]"
      >
        <ContactUnderlineForm
          title="Contact PMCG Administration"
          fields={[
            {
              name: "fullName",
              label: "Full name",
              type: "text",
              placeholder: "Your full name",
              required: true,
            },
            {
              name: "email",
              label: "Email address",
              type: "email",
              placeholder: "info@casualtygroup.co.za",
              required: true,
            },
            {
              name: "phone",
              label: "Phone number",
              type: "tel",
              placeholder: "+27 11 365 1555",
              required: false,
            },
            {
              name: "organization",
              label: "Hospital or Company Name",
              type: "text",
              placeholder: "Organization name",
              required: false,
            },
            {
              name: "message",
              label: "Inquiry details",
              type: "textarea",
              placeholder: "How can Prime Medical Casualty Group assist you?",
              required: true,
            },
          ]}
          servicesLabel="Inquiry Type"
          services={[
            "Hospital Executive / ED Management",
            "Employer IOD / COIDA Coordination",
            "Doctor Career & Placement",
            "CPD Educational Lectures",
            "General Patient Inquiry",
          ]}
          button={{
            text: "Send Inquiry to PMCG",
          }}
          successText="Thank you. Your inquiry has been submitted to PMCG administration."
          sendingText="Submitting inquiry..."
          errorText="Error sending. Please try again or email info@casualtygroup.co.za."
        />
      </div>
    </>
  );
}
