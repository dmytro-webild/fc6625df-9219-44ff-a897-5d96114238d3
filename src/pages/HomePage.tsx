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

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="petals"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="Prime Medical Casualty Group"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="01 / Overview"
          title="Care when it matters most."
          description="Emergency care, clinical leadership and learning, centred on people."
          primaryButton={{
            text: "Find a unit",
            href: "#gallery"
          }}
          secondaryButton={{
            text: "Partner with PMCG",
            href: "#contact"
          }}
          scrollLabel="Scroll to discover"
          introDelay={0}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="Our Locations"
          title="Units and specialised services"
          items={[
            {
              title: "N17",
              category: "Netcare Springs",
              description: "24/7 casualty and emergency department services serving the East Rand community around the clock.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928137611-fuec050j.jpg",
              imageAlt: "N17"
            },
            {
              title: "Pretoria",
              category: "Netcare East",
              description: "Specialist emergency department team delivering high-acuity trauma care and clinical excellence.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928136171-skt9k2u3.jpg",
              imageAlt: "Pretoria"
            },
            {
              title: "Kroonstad",
              category: "Netcare Kroon",
              description: "Comprehensive 24/7 emergency casualty care for patients across the Free State region.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928134650-59ad6ns1.jpg",
              imageAlt: "Kroonstad"
            },
            {
              title: "Wellness",
              category: "Corporate Care",
              description: "Injury on duty coordination, occupational health assessments, and corporate medical support.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928134230-l0hxeesv.jpg",
              imageAlt: "Wellness"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="03 / Quality Assurance"
          title="Rigorous reflective practice"
          description="Continuous peer reviews and clinical audits driving acute emergency outcomes."
          items={[
            {
              title: "Reflective Learning",
              description: "Monthly Morbidity & Mortality sessions at every unit to review complex cases."
            },
            {
              title: "Integrated Teams",
              description: "Close collaboration between emergency doctors, nursing staff, and specialists."
            },
            {
              title: "Clinical Audits",
              description: "Continuous monitoring of patient waiting times, outcomes, and safety metrics."
            },
            {
              title: "Protocol Governance",
              description: "Standardised emergency care pathways driven by verified medical research."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="Clinical Capabilities"
          items={[
            {
              title: "Emergency care",
              description: "Full clinical governance and 24/7 emergency unit staffing for hospital partners."
            },
            {
              title: "Injury on duty",
              description: "Streamlined COIDA coordination and immediate clinical treatment for injured workers."
            },
            {
              title: "Occupational health",
              description: "Workplace health assessments, pre-employment screening, and health compliance."
            },
            {
              title: "Corporate wellness",
              description: "Custom wellness days, health screenings, and preventative care for local businesses."
            },
            {
              title: "General medicine",
              description: "Acute clinical care, diagnostic support, and outpatient emergency services.",
              button: {
                text: "Contact PMCG",
                href: "#contact"
              }
            }
          ]}
          description="Comprehensive medical management and clinical care across South Africa."
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Partnership Models"
          title="Clinical & Employer Solutions"
          description="Tailored clinical leadership, ED management, and occupational healthcare frameworks for hospitals and employers across South Africa."
          items={[
            {
              title: "Occupational",
              description: "Injury on duty coordination and workplace health assessments for corporate clients.",
              price: "On Request",
              period: "Per Corporate Client",
              specs: [
                {
                  label: "Coverage",
                  value: "Workplace & IOD Care"
                },
                {
                  label: "Delivery",
                  value: "Dedicated Medical Team"
                },
                {
                  label: "Governance",
                  value: "Standard Clinical Protocol"
                },
                {
                  label: "Reporting",
                  value: "Monthly Compliance Summary"
                }
              ],
              button: {
                text: "Enquire Now",
                href: "#contact"
              }
            },
            {
              title: "Unit Leadership",
              description: "Full emergency department management and clinical leadership for hospital partners.",
              price: "Custom",
              period: "Per Hospital Unit",
              specs: [
                {
                  label: "Coverage",
                  value: "24/7 Emergency Department"
                },
                {
                  label: "Delivery",
                  value: "Full Clinical Leadership"
                },
                {
                  label: "Governance",
                  value: "Monthly M&M Audit Meetings"
                },
                {
                  label: "Reporting",
                  value: "Real-time Quality Oversight"
                }
              ],
              button: {
                text: "Partner With Us",
                href: "#contact"
              }
            },
            {
              title: "Education",
              description: "CPD-accredited CME lectures, clinical workshops, and reflective learning sessions.",
              price: "Enquire",
              period: "Per Event Series",
              specs: [
                {
                  label: "Coverage",
                  value: "CPD Accredited Content"
                },
                {
                  label: "Delivery",
                  value: "Expert Clinical Speakers"
                },
                {
                  label: "Governance",
                  value: "Reflective Learning Model"
                },
                {
                  label: "Reporting",
                  value: "CPD Certificate Issuance"
                }
              ],
              button: {
                text: "Contact Team",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaFloatingScreens" data-webild-section-id="CtaFloatingScreens-1" data-section="cta" className="relative z-[45]">
        <CtaFloatingScreens
          tag="Partner with PMCG"
          title="Elevate clinical standards today."
          word="EXCELLENCE"
          primaryButton={{
            text: "Find a Unit",
            href: "#gallery"
          }}
          secondaryButton={{
            text: "Contact PMCG",
            href: "#contact"
          }}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928131071-vrtgxp1q.jpg",
              imageAlt: ""
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/medic-consulting-elder-patient-with-face-mask-gloves-coronavirus-protection-healthcare-facility-young-doctor-helping-senior-woman-pandemic-checkup-appointment_482257-28089.jpg",
              imageAlt: "Medic consulting elder patient with face mask and gloves for coronavirus protection at healthcare facility. Young doctor helping senior woman during pandemic at checkup appointment"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/physician-analyzing-radiography-scan-with-mother-kid-explain-health-diagnosis-male-doctor-looking-x-ray-results-help-patient-with-disease-treatment-showing-medical-problem_482257-41815.jpg",
              imageAlt: "Physician analyzing radiography scan with mother and kid to explain health diagnosis. Male doctor looking at x ray results to help patient with disease treatment, showing medical problem."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/medical-team-doctor-s-office_23-2148168384.jpg",
              imageAlt: "Medical team in a doctor's office"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mid-adult-teacher-with-protective-face-masks-talking-group-university-students-lecture-hall_637285-8802.jpg",
              imageAlt: "Mid adult teacher with protective face masks talking to a group of university students in lecture hall"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/diagnosis-heartbeat-note-illness-healthy-blue_1291-175.jpg",
              imageAlt: "diagnosis heartbeat note illness healthy blue"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/group-happy-healthcare-workers-talking-with-mature-patient-before-mri-scan-procedure-hospital-focus-is-happy-nurse_637285-5060.jpg",
              imageAlt: "Group of happy healthcare workers talking with mature patient before MRI scan procedure in the hospital Focus is on happy nurse"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="Community & CSI"
          title="Care beyond our units"
          items={[
            {
              quote: "Providing health screenings and essential emergency literacy for local high school students across our region.",
              name: "Nathan Hughes",
              role: "Youth Health Initiative Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-young-handsome-dark-skinned-doctor-with-curly-hair-wearing-violet-uniform-with-stethoscope-holding-hand-chin-while_141793-21545.jpg",
              imageAlt: "A smiling young handsome dark-skinned doctor with curly hair wearing violet uniform with stethoscope holding hand on chin while  "
            },
            {
              quote: "Collaborating with local clinics to broaden primary care support and immediate emergency response in underserved areas.",
              name: "Olivia Reid",
              role: "Community Outreach Partner",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-nurse-smiling_23-2149665925.jpg",
              imageAlt: "Close up on nurse  smiling"
            },
            {
              quote: "Educating rural communities on early symptoms and essential emergency protocols to ensure rapid care when needed.",
              name: "Ethan Kelly",
              role: "Health Awareness Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-handsome-african-american-man-looking_74855-5064.jpg",
              imageAlt: "Front view of handsome African American man looking"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / QUESTIONS"
          title="Patient & Partner Answers"
          items={[
            {
              title: "Which hospitals have PMCG casualty units?",
              description: "We manage 24/7 emergency casualty units at Netcare N17 in Springs, Netcare Pretoria East, and Netcare Kroon Hospital in Kroonstad."
            },
            {
              title: "Are PMCG emergency units open 24 hours?",
              description: "Yes. Our emergency casualty teams operate 24 hours a day, 365 days a year across all partner facilities."
            },
            {
              title: "How do employers process Injury on Duty claims?",
              description: "Our units provide dedicated IOD coordination to treat employees promptly and assist employers with required statutory documentation."
            },
            {
              title: "How can hospitals discuss ED partnerships?",
              description: "Hospital executives and medical directors can reach our clinical leadership team via our inquiry form or direct office lines."
            },
            {
              title: "How can visitors contact PMCG admin offices?",
              description: "For non-emergency inquiries, call +27 11 365 1555 or email info@casualtygroup.co.za during office hours, Monday to Friday 08:00 to 17:00."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Contact PMCG Administration"
          fields={[
            {
              name: "fullName",
              label: "Full name",
              type: "text",
              placeholder: "Your full name",
              required: true
            },
            {
              name: "email",
              label: "Email address",
              type: "email",
              placeholder: "info@casualtygroup.co.za",
              required: true
            },
            {
              name: "phone",
              label: "Phone number",
              type: "tel",
              placeholder: "+27 11 365 1555",
              required: false
            },
            {
              name: "organization",
              label: "Organization",
              type: "text",
              placeholder: "Hospital or company name",
              required: false
            },
            {
              name: "message",
              label: "Inquiry details",
              type: "textarea",
              placeholder: "How can PMCG assist you?",
              required: true
            }
          ]}
          servicesLabel="Inquiry type"
          services={[
            "Hospital Partner",
            "Workplace Health",
            "Clinical Careers",
            "CPD Education",
            "General Inquiry"
          ]}
          button={{
            text: "Send inquiry"
          }}
          successText="Inquiry sent successfully"
          sendingText="Sending inquiry..."
          errorText="Error sending. Please try again."
        />
      </div>
    </>
  );
}
