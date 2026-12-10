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
import NameWipeLoader from "@/components/showcase/NameWipeLoader";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import CardWheelSlider from "@/components/animation/CardWheelSlider";
import GlobeLocation from "@/components/showcase/GlobeLocation";
import PmcgArcs from "@/components/models/PmcgArcs";
import ButtonExpand from "@/components/buttons/ButtonExpand";

const globeLocations = [
  {
    lat: -26.2572,
    lng: 28.4385,
    label: "Springs, East Rand, Gauteng",
    title: "Netcare N17 Hospital",
    lines: [
      "Tonk Meter Road, Selection Park",
      "Springs, 1559",
      "Casualty Line: 011 365 1555",
    ],
    rows: [
      { label: "Hours", value: "24/7 / 365 Days" },
      { label: "Email", value: "Cordelia@casualtygroup.co.za" },
      { label: "Access", value: "Main Emergency Entrance" },
    ],
    href: "https://www.google.com/maps/search/?api=1&query=Netcare+N17+Hospital+Springs",
  },
  {
    lat: -25.7865,
    lng: 28.3183,
    label: "Moreletapark, Pretoria, Gauteng",
    title: "Netcare Pretoria East Hospital",
    lines: [
      "Corner Garsfontein Road & Netcare Street",
      "Moreletapark, Pretoria, 0081",
      "Casualty Line: ",
    ],
    rows: [
      { label: "Hours", value: "24/7 / 365 Days" },
      { label: "Email", value: "Cordelia@casualtygroup.co.za" },
      { label: "Access", value: "Emergency Triage Entrance" },
    ],
    href: "https://www.google.com/maps/search/?api=1&query=Netcare+Pretoria+East+Hospital",
  },
  {
    lat: -27.6521,
    lng: 27.2341,
    label: "Kroonstad, Free State",
    title: "Netcare Kroon Hospital",
    lines: [
      "Du Plessis Street",
      "Kroonstad, Free State, 9499",
      "Hospital Main Line: 056 215 1881",
    ],
    rows: [
      { label: "Hours", value: "24/7 / 365 Days" },
      { label: "Email", value: "Cordelia@casualtygroup.co.za" },
      { label: "Access", value: "Casualty Department Entrance" },
    ],
    href: "https://www.google.com/maps/search/?api=1&query=Netcare+Kroon+Hospital+Kroonstad",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 3D Arc Sculpture persistent stage */}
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

      <NameWipeLoader name="Prime Medical Casualty Group" />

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
          tag="01 / Prime Medical Casualty Group"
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
            Explore dedicated paths for your healthcare needs
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <a
              href="/units"
              className="p-5 bg-background border border-border hover:border-[#DF007F] transition-all group rounded-[var(--radius-card)] shadow-xs"
            >
              <div className="w-3 h-3 rounded-full bg-[#DF007F] mb-3" />
              <h3 className="font-semibold text-lg group-hover:text-[#DF007F] transition-colors text-[#102C3A]">
                Patients & Families
              </h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                24/7 Casualty units at N17 Springs, Pretoria East & Kroonstad.
              </p>
              <span className="btn-link mt-3 text-xs text-[#DF007F]">Find Nearest Unit &rarr;</span>
            </a>

            <a
              href="/employers"
              className="p-5 bg-background border border-border hover:border-[#028FCF] transition-all group rounded-[var(--radius-card)] shadow-xs"
            >
              <div className="w-3 h-3 rounded-full bg-[#028FCF] mb-3" />
              <h3 className="font-semibold text-lg group-hover:text-[#028FCF] transition-colors text-[#102C3A]">
                Employers & IOD
              </h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Injury on duty statutory coordination & occupational health.
              </p>
              <span className="btn-link mt-3 text-xs text-[#028FCF]">COIDA & Services &rarr;</span>
            </a>

            <a
              href="/governance"
              className="p-5 bg-background border border-border hover:border-[#F29B01] transition-all group rounded-[var(--radius-card)] shadow-xs"
            >
              <div className="w-3 h-3 rounded-full bg-[#F29B01] mb-3" />
              <h3 className="font-semibold text-lg group-hover:text-[#F29B01] transition-colors text-[#102C3A]">
                Hospital Executives
              </h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Emergency department clinical leadership & governance partner.
              </p>
              <span className="btn-link mt-3 text-xs text-[#F29B01]">Management Models &rarr;</span>
            </a>

            <a
              href="/education"
              className="p-5 bg-background border border-border hover:border-[#79B947] transition-all group rounded-[var(--radius-card)] shadow-xs"
            >
              <div className="w-3 h-3 rounded-full bg-[#79B947] mb-3" />
              <h3 className="font-semibold text-lg group-hover:text-[#79B947] transition-colors text-[#102C3A]">
                Healthcare Professionals
              </h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                CPD-accredited CME lectures, doctor placement & career growth.
              </p>
              <span className="btn-link mt-3 text-xs text-[#79B947]">Education & Careers &rarr;</span>
            </a>
          </div>
        </div>
      </div>

      {/* 02. Team Introduction Section (Featuring attached Image 2) */}
      <section className="relative z-[45] py-20 bg-background border-b border-border">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-xs uppercase tracking-wider text-[#028FCF] mb-2">
              02 / Clinical Leadership & Staff
            </p>
            <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-[#102C3A] mb-4">
              Real People, Dedicated to Emergency Clinical Excellence
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Prime Medical Casualty Group unites experienced emergency physicians, trauma nursing professionals, and practice administrative leads working together across our partner hospital facilities.
            </p>
          </div>

          {/* Lead Editorial Team Feature Banner (Attached Image 2) */}
          <div className="relative overflow-hidden border border-border bg-card rounded-[var(--radius-card)] mb-12 shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
              <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[420px] overflow-hidden relative">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404635-ss4duo4s.jpg"
                  alt="Prime Medical Casualty Group Multidisciplinary Medical Team"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:hidden" />
              </div>
              <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-center">
                <span className="inline-block px-3 py-1 bg-[#028FCF]/10 text-[#028FCF] font-mono text-xs uppercase tracking-wider mb-4 rounded-full w-fit">
                  Multidisciplinary Emergency Team
                </span>
                <h3 className="text-2xl font-bold text-[#102C3A] mb-3">
                  Compassionate Care at the Frontlines of Emergency Medicine
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  From rapid trauma triage to Morbidity & Mortality clinical audits, our doctors and healthcare teams work in harmony to elevate emergency medicine standards in South Africa.
                </p>
                <div className="flex flex-wrap gap-4 items-center pt-4 border-t border-border">
                  <div>
                    <span className="block text-2xl font-bold text-[#102C3A]">3</span>
                    <span className="text-[0.65rem] font-mono uppercase text-muted-foreground">Premier Units</span>
                  </div>
                  <div className="h-8 w-px bg-border" />
                  <div>
                    <span className="block text-2xl font-bold text-[#102C3A]">24/7</span>
                    <span className="text-[0.65rem] font-mono uppercase text-muted-foreground">Doctor Coverage</span>
                  </div>
                  <div className="h-8 w-px bg-border" />
                  <div>
                    <span className="block text-2xl font-bold text-[#102C3A]">100%</span>
                    <span className="text-[0.65rem] font-mono uppercase text-muted-foreground">Audit Compliance</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Individual Leadership Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border border-border p-5 bg-card rounded-[var(--radius-card)] group hover:border-[#028FCF] transition-all">
              <div className="aspect-square overflow-hidden mb-4 rounded-[var(--radius-image)] bg-gray-200">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256518-l79a78xz.jpg"
                  alt="Dr Tyler McKee - PMCG Emergency Physician"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-semibold text-lg text-[#102C3A]">Dr Tyler McKee</h3>
              <p className="font-mono text-xs text-[#028FCF] uppercase tracking-wider mt-1">
                Emergency Physician
              </p>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Specialist in acute resuscitation, ED workflow optimization, and doctor team coordination.
              </p>
            </div>

            <div className="border border-border p-5 bg-card rounded-[var(--radius-card)] group hover:border-[#DF007F] transition-all">
              <div className="aspect-square overflow-hidden mb-4 rounded-[var(--radius-image)] bg-gray-200">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256519-r61rvszn.jpg"
                  alt="Dr Therese Van Graan - PMCG Clinical Audit Lead"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-semibold text-lg text-[#102C3A]">Dr Therese Van Graan</h3>
              <p className="font-mono text-xs text-[#DF007F] uppercase tracking-wider mt-1">
                Clinical Audit Lead
              </p>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Directing monthly Morbidity & Mortality audit sessions and patient safety oversight.
              </p>
            </div>

            <div className="border border-border p-5 bg-card rounded-[var(--radius-card)] group hover:border-[#F29B01] transition-all">
              <div className="aspect-square overflow-hidden mb-4 rounded-[var(--radius-image)] bg-gray-200">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256517-dzkecxuy.jpg"
                  alt="Dr Siyabonga Mavuso - Emergency Medicine Lead"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-semibold text-lg text-[#102C3A]">Dr Siyabonga Mavuso</h3>
              <p className="font-mono text-xs text-[#F29B01] uppercase tracking-wider mt-1">
                Emergency Medicine Lead
              </p>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Overseeing trauma resuscitation protocols and acute outpatient care.
              </p>
            </div>

            <div className="border border-border p-5 bg-card rounded-[var(--radius-card)] group hover:border-[#79B947] transition-all">
              <div className="aspect-square overflow-hidden mb-4 rounded-[var(--radius-image)] bg-gray-200">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796929256519-cc6zow6v.jpg"
                  alt="Nomvula Dlamini - Practice & IOD Coordinator"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-semibold text-lg text-[#102C3A]">Nomvula Dlamini</h3>
              <p className="font-mono text-xs text-[#79B947] uppercase tracking-wider mt-1">
                Practice & IOD Coordinator
              </p>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Managing employer COIDA statutory reporting and emergency practice logistics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Gallery Section (Word Panels + Liquid Glass Carousel + Card Wheel Slider) */}
      <div
        id="gallery"
        data-webild-section="GalleryWordPanels"
        data-webild-section-id="GalleryWordPanels-1"
        data-section="gallery"
        data-model='[{"x": 0.3, "y": 0, "ry": 90, "scale": 0.85}]'
        className="relative z-[45] space-y-16 py-12"
        data-scene
      >
        <GalleryWordPanels
          label="03 / Three Hospital Casualty Units"
          title="Our 24/7 Casualty & Emergency Units"
          description="PMCG operates round-the-clock emergency casualty departments across three premier Netcare hospital facilities."
          items={[
            {
              title: "Netcare N17 (Springs)",
              category: "Springs, East Rand",
              description:
                "24/7 trauma & emergency department unit at Netcare N17 Hospital in Springs. Fully staffed with dedicated emergency physicians and trauma nurses.",
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928137611-fuec050j.jpg?_wi=1",
              imageAlt: "Netcare N17 Hospital Springs",
              href: "/units",
            },
            {
              title: "Netcare Pretoria East",
              category: "Pretoria, Gauteng",
              description:
                "High-acuity emergency casualty unit delivering advanced emergency medicine, specialist clinical governance, and resuscitation care at Netcare Pretoria East Hospital.",
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928136171-skt9k2u3.jpg?_wi=1",
              imageAlt: "Netcare Pretoria East Hospital",
              href: "/units",
            },
            {
              title: "Netcare Kroonstad",
              category: "Kroonstad, Free State",
              description:
                "Comprehensive 24/7 emergency casualty department serving Netcare Kroon Hospital and the broader Free State community with round-the-clock care.",
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928134650-59ad6ns1.jpg",
              imageAlt: "Netcare Kroon Hospital Kroonstad",
              href: "/units",
            },
          ]}
        />

        {/* Liquid Glass Carousel Showcase */}
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="font-mono text-xs uppercase tracking-wider text-[#028FCF]">
              Interactive Lens Inspection
            </span>
            <h3 className="text-2xl md:text-3xl font-heading text-[#102C3A] mt-2">
              Liquid Glass Facility Showcase
            </h3>
            <p className="text-xs text-muted-foreground mt-2">
              Drag to refract through our liquid glass optic lens across Netcare N17, Pretoria East, and Kroon Hospital facilities.
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] overflow-hidden border border-border shadow-md h-[70svh] min-h-[450px]">
            <LiquidGlassCarousel />
          </div>
        </div>

        {/* Card Wheel Slider Showcase */}
        <div className="w-[var(--container)] mx-auto px-4 pt-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="font-mono text-xs uppercase tracking-wider text-[#DF007F]">
              3D Rotating Arc Explorer
            </span>
            <h3 className="text-2xl md:text-3xl font-heading text-[#102C3A] mt-2">
              Rotating Card Wheel Gallery
            </h3>
            <p className="text-xs text-muted-foreground mt-2">
              Drag or use controls to ride around our interactive 3D card wheel exploring our casualty units, medical team, and CME programs.
            </p>
          </div>
          <CardWheelSlider />
        </div>
      </div>

      {/* 04. Service Bento Grid */}
      <section className="relative z-[45] py-20 bg-background border-t border-border">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start justify-between mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#028FCF] mb-2">
                04 / Service Bento Grid
              </p>
              <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-[#102C3A]">
                Comprehensive Emergency & Clinical Scope
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground text-sm mt-4 md:mt-0 leading-relaxed">
              Providing structured emergency unit management, statutory employer IOD coordination, and accredited professional education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Bento Card 1 - ED Management (Large) */}
            <div className="md:col-span-8 border border-border p-8 bg-card rounded-[var(--radius-card)] flex flex-col justify-between hover:border-[#028FCF] transition-all shadow-xs">
              <div>
                <span className="inline-block px-3 py-1 bg-[#028FCF]/10 text-[#028FCF] font-mono text-[0.65rem] uppercase tracking-wider mb-4 rounded-full">
                  Hospital Partnership
                </span>
                <h3 className="text-2xl font-bold text-[#102C3A] mb-3">
                  Emergency Department Management & Leadership
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  Complete emergency unit management, medical director appointment, 24/7/365 doctor shift coverage, and integrated clinical governance for hospital partners.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border/80">
                <div className="p-3 bg-background border border-border/60 rounded-lg">
                  <span className="font-mono text-xs text-[#028FCF] font-semibold block">24/7/365</span>
                  <span className="text-[0.7rem] text-muted-foreground">Doctor Staffing</span>
                </div>
                <div className="p-3 bg-background border border-border/60 rounded-lg">
                  <span className="font-mono text-xs text-[#028FCF] font-semibold block">Monthly</span>
                  <span className="text-[0.7rem] text-muted-foreground">M&M Clinical Audits</span>
                </div>
                <div className="p-3 bg-background border border-border/60 rounded-lg">
                  <span className="font-mono text-xs text-[#028FCF] font-semibold block">Appointed</span>
                  <span className="text-[0.7rem] text-muted-foreground">Medical Directors</span>
                </div>
              </div>
            </div>

            {/* Bento Card 2 - IOD Care */}
            <div className="md:col-span-4 border border-border p-8 bg-card rounded-[var(--radius-card)] flex flex-col justify-between hover:border-[#DF007F] transition-all shadow-xs">
              <div>
                <span className="inline-block px-3 py-1 bg-[#DF007F]/10 text-[#DF007F] font-mono text-[0.65rem] uppercase tracking-wider mb-4 rounded-full">
                  Statutory Employer Care
                </span>
                <h3 className="text-xl font-bold text-[#102C3A] mb-3">
                  Injury on Duty (IOD / COIDA)
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  Immediate 24/7 emergency care for injured employees, W.Cl.2 statutory form submissions, and return-to-work rehabilitation management.
                </p>
              </div>
              <a href="/employers" className="btn-link text-xs text-[#DF007F]">
                Employer COIDA Services &rarr;
              </a>
            </div>

            {/* Bento Card 3 - Occupational Health */}
            <div className="md:col-span-5 border border-border p-8 bg-card rounded-[var(--radius-card)] flex flex-col justify-between hover:border-[#F29B01] transition-all shadow-xs">
              <div>
                <span className="inline-block px-3 py-1 bg-[#F29B01]/10 text-[#F29B01] font-mono text-[0.65rem] uppercase tracking-wider mb-4 rounded-full">
                  Workplace Surveillance
                </span>
                <h3 className="text-xl font-bold text-[#102C3A] mb-3">
                  Occupational Health Assessments
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  Pre-employment physicals, periodic fitness-for-duty evaluations, Annexure 3 certifications, and corporate health screening events.
                </p>
              </div>
              <a href="/employers" className="btn-link text-xs text-[#F29B01]">
                Occupational Health Details &rarr;
              </a>
            </div>

            {/* Bento Card 4 - Outpatient & Resuscitation */}
            <div className="md:col-span-7 border border-border p-8 bg-card rounded-[var(--radius-card)] flex flex-col justify-between hover:border-[#79B947] transition-all shadow-xs">
              <div>
                <span className="inline-block px-3 py-1 bg-[#79B947]/10 text-[#79B947] font-mono text-[0.65rem] uppercase tracking-wider mb-4 rounded-full">
                  Acute Clinical Care
                </span>
                <h3 className="text-2xl font-bold text-[#102C3A] mb-3">
                  Outpatient Acute Medicine & Resuscitation
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  Advanced resuscitation rooms, diagnostic X-ray/CT coordination, rapid cardiac stabilization, and outpatient referral care across N17, Pretoria East, and Kroonstad.
                </p>
              </div>
              <a href="/units" className="btn-link text-xs text-[#79B947]">
                View Hospital Facilities &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 05. 4-Theme 3D Story Section (Care, Governance, Education, Community) */}
      <div
        id="process"
        data-webild-section="ProcessBentoPanels"
        data-webild-section-id="ProcessBentoPanels-1"
        data-section="process"
        data-model='[{"x": -0.28, "y": 0, "ry": -45, "scale": 0.9}]'
        className="relative z-[45]"
      >
        <ProcessBentoPanels
          tag="05 / 4-Theme 3D Story"
          title="Patient Care, Governance, Education & Community"
          description="PMCG links acute emergency practice with clinical auditing, continuous professional education, and local community outreach. As you scroll, our 3D arc sculpture introduces each core theme."
          items={[
            {
              title: "1. Patient Care (Magenta Arc)",
              description:
                "24/7 emergency casualty staffing, compassionate triage, acute resuscitation, and dedicated patient-centered emergency treatment at Netcare N17, Pretoria East, and Kroon Hospital.",
            },
            {
              title: "2. Clinical Governance (Blue Arc)",
              description:
                "Rigorous monthly Morbidity & Mortality (M&M) reviews, peer audits, research-backed protocol oversight, and quality metrics directed by senior medical leads.",
            },
            {
              title: "3. Professional Education (Orange Arc)",
              description:
                "CPD-accredited CME lectures, emergency medicine workshops, mentorship for registrars, and structured clinical career growth pathways.",
            },
            {
              title: "4. Community Contribution (Green Arc)",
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

      {/* 06. Education Section (Photo-Led Cards featuring attached Image 1) */}
      <section className="relative z-[45] py-20 bg-background border-t border-border">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start justify-between mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#F29B01] mb-2">
                06 / Professional Education
              </p>
              <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-[#102C3A]">
                CPD-Accredited CME & Doctor Learning
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground text-sm mt-4 md:mt-0 leading-relaxed">
              Advancing medical competence through accredited lectures, hands-on clinical skills workshops, and registrar mentorship.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
            {/* Primary Feature Image Card (Attached Image 1) */}
            <div className="lg:col-span-7 border border-border p-6 bg-card rounded-[var(--radius-card)] flex flex-col justify-between hover:border-[#F29B01] transition-all shadow-xs">
              <div>
                <div className="aspect-[16/10] overflow-hidden rounded-[var(--radius-image)] mb-6 bg-gray-200">
                  <img
                    src="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404633-66wr7dys.jpg"
                    alt="PMCG Physician Presenting CPD CME Lecture"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="inline-block px-3 py-1 bg-[#F29B01]/10 text-[#F29B01] font-mono text-xs uppercase tracking-wider mb-3 rounded-full">
                  Accredited Educational Series
                </span>
                <h3 className="text-2xl font-bold text-[#102C3A] mb-3">
                  Monthly Continuing Medical Education (CME) Lectures
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  PMCG physicians lead interactive, evidence-based presentations covering acute resuscitation, airway management, trauma diagnostics, and medico-legal ethics.
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="font-mono text-xs text-muted-foreground">Category 1 CPD Points Issued</span>
                <ButtonExpand text="Register for CME" href="/education" />
              </div>
            </div>

            {/* Secondary Education & Career Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="border border-border p-6 bg-card rounded-[var(--radius-card)] flex-1 flex flex-col justify-between hover:border-[#028FCF] transition-all shadow-xs">
                <div>
                  <span className="inline-block px-3 py-1 bg-[#028FCF]/10 text-[#028FCF] font-mono text-[0.65rem] uppercase tracking-wider mb-3 rounded-full">
                    Doctor Placement
                  </span>
                  <h3 className="text-xl font-bold text-[#102C3A] mb-2">
                    Emergency Doctor Placement Pathways
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    Full-time and sessional medical officer positions at N17 Springs, Pretoria East, and Kroonstad with structured shift rosters and peer support.
                  </p>
                </div>
                <a href="/education" className="btn-link text-xs text-[#028FCF]">
                  Explore Placement Opportunities &rarr;
                </a>
              </div>

              <div className="border border-border p-6 bg-card rounded-[var(--radius-card)] flex-1 flex flex-col justify-between hover:border-[#79B947] transition-all shadow-xs">
                <div>
                  <span className="inline-block px-3 py-1 bg-[#79B947]/10 text-[#79B947] font-mono text-[0.65rem] uppercase tracking-wider mb-3 rounded-full">
                    Clinical Mentorship
                  </span>
                  <h3 className="text-xl font-bold text-[#102C3A] mb-2">
                    Registrar & Locum Clinical Mentorship
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    Direct mentorship by senior emergency physicians, procedural skills feedback, and reflective case auditing.
                  </p>
                </div>
                <a href="/education" className="btn-link text-xs text-[#79B947]">
                  Mentorship Program Details &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07. Community & CSI Section */}
      <div
        id="testimonial"
        data-webild-section="TestimonialPortraitQuote"
        data-webild-section-id="TestimonialPortraitQuote-1"
        data-section="testimonial"
        className="relative z-[45]"
      >
        <TestimonialPortraitQuote
          label="07 / Community & CSI Contribution"
          title="Extending Care into our Local Communities"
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
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404635-ss4duo4s.jpg",
              imageAlt: "PMCG Multidisciplinary Medical Team",
            },
            {
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796930404633-66wr7dys.jpg",
              imageAlt: "Emergency medical CME lecture presentation",
            },
            {
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928136171-skt9k2u3.jpg?_wi=2",
              imageAlt: "Netcare Pretoria East Casualty Facility",
            },
            {
              imageSrc:
                "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928137611-fuec050j.jpg?_wi=2",
              imageAlt: "Netcare N17 Springs Casualty Facility",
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
          tag="08 / Patient & Partner FAQ"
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
                "For administrative or non-emergency enquiries, call 011 365 1555 or email Cordelia@casualtygroup.co.za during office hours (Monday to Friday, 08:00 – 17:00).",
            },
          ]}
        />
      </div>

      {/* Contact Section (Globe Location + Form) */}
      <div
        id="contact"
        data-webild-section="ContactUnderlineForm"
        data-webild-section-id="ContactUnderlineForm-1"
        data-section="contact"
        className="relative z-[45]"
      >
        {/* Globe Location Pin Explorer */}
        <div className="py-8 bg-background">
          <div className="text-center max-w-2xl mx-auto mb-6 px-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[#028FCF]">
              Hospital Unit Locations Map
            </span>
            <h2 className="text-[length:var(--text-h2)] font-heading text-[#102C3A] mt-2">
              Interactive Hospital Map & Directions
            </h2>
            <p className="text-xs text-muted-foreground mt-2">
              Select a PMCG unit below to rotate the 3D globe directly to its hospital pin for directions and contact details.
            </p>
          </div>
          <GlobeLocation
            locations={globeLocations}
            linkLabel="Get Directions to Unit"
            ariaLabel="PMCG Casualty Unit Locations Map"
          />
        </div>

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
              placeholder: "Cordelia@casualtygroup.co.za",
              required: true,
            },
            {
              name: "phone",
              label: "Phone number",
              type: "tel",
              placeholder: "011 365 1555",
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
          errorText="Error sending. Please email Cordelia@casualtygroup.co.za directly."
        />
      </div>
    </>
  );
}
