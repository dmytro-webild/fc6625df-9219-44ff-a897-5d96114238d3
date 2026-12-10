import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";

export default function UnitsPage() {
  const units = [
    {
      id: "n17",
      name: "Netcare N17 Hospital",
      location: "Springs, East Rand, Gauteng",
      address: "Tonk Meter Drive, Selection Park, Springs, 1559",
      phone: "+27 11 365 1555",
      emergencyHours: "24 Hours / 365 Days",
      image:
        "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928137611-fuec050j.jpg",
      leadDoctor: "Dr Siyabonga Mavuso",
      features: [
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
      location: "Pretoria, Gauteng",
      address: "Cnr Garsfontein Rd & Netcare Rd, Moreleta Park, Pretoria, 0044",
      phone: "+27 11 365 1555",
      emergencyHours: "24 Hours / 365 Days",
      image:
        "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928136171-skt9k2u3.jpg",
      leadDoctor: "Dr Tyler McKee",
      features: [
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
      location: "Kroonstad, Free State",
      address: "1 Du Plessis Street, Kroonstad, 9499",
      phone: "+27 11 365 1555",
      emergencyHours: "24 Hours / 365 Days",
      image:
        "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796928134650-59ad6ns1.jpg",
      leadDoctor: "Dr Therese Van Graan",
      features: [
        "24/7 Regional Emergency Casualty Care",
        "Full General Practice & Emergency Doctor Staffing",
        "Workplace & IOD Injury Triage",
        "Rural Clinic Transfer Protocol",
        "Community Outreach & Emergency Support",
      ],
    },
  ];

  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      {/* Header Banner */}
      <section className="w-[var(--container)] mx-auto px-4 py-12 border-b border-border">
        <p className="font-mono text-xs uppercase tracking-wider text-[#DF007F] mb-3">
          Patient Care & Emergency Access
        </p>
        <h1 className="text-[length:var(--text-h1)] font-heading leading-none text-[#102C3A]">
          Our Emergency Casualty Units
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground text-base">
          PMCG operates round-the-clock emergency casualty departments across three premier Netcare hospitals in Gauteng and the Free State, delivering equal clinical excellence and rapid response.
        </p>
      </section>

      {/* Units Grid - Equal Prominence */}
      <section className="w-[var(--container)] mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {units.map((unit) => (
            <div
              key={unit.id}
              className="border border-border bg-card p-6 flex flex-col justify-between hover:border-[#028FCF] transition-all"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden mb-6 bg-gray-200">
                  <img
                    src={unit.image}
                    alt={unit.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="inline-block px-3 py-1 bg-[#028FCF]/10 text-[#028FCF] font-mono text-[0.65rem] uppercase tracking-wider mb-3">
                  {unit.location}
                </span>
                <h2 className="text-2xl font-semibold text-[#102C3A] mb-2">
                  {unit.name}
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  {unit.address}
                </p>

                <div className="border-t border-border pt-4 mb-4">
                  <div className="flex justify-between text-xs py-1">
                    <span className="font-mono uppercase text-muted-foreground">Emergency Hours:</span>
                    <span className="font-semibold text-[#79B947]">{unit.emergencyHours}</span>
                  </div>
                  <div className="flex justify-between text-xs py-1">
                    <span className="font-mono uppercase text-muted-foreground">Direct Line:</span>
                    <span className="font-semibold">{unit.phone}</span>
                  </div>
                  <div className="flex justify-between text-xs py-1">
                    <span className="font-mono uppercase text-muted-foreground">Clinical Lead:</span>
                    <span className="font-semibold text-[#102C3A]">{unit.leadDoctor}</span>
                  </div>
                </div>

                <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
                  Unit Capabilities:
                </h4>
                <ul className="space-y-2 mb-6 text-xs text-muted-foreground">
                  {unit.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#DF007F]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`tel:${unit.phone.replace(/[^0-9+]/g, "")}`}
                className="btn-primary w-full text-center"
              >
                Call Unit Emergency Line
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Patient Triage Guidance */}
      <section className="bg-[#EBF3F8] py-16 border-y border-border">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#028FCF] mb-2">
              What to expect when visiting PMCG
            </p>
            <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-[#102C3A] mb-6">
              Emergency Triage & Patient Arrival Protocol
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="bg-background p-5 border border-border">
                <span className="font-mono text-xs text-[#DF007F] font-bold">01 / Triage Assessment</span>
                <h3 className="font-semibold text-base text-[#102C3A] mt-2 mb-1">Immediate Clinical Check</h3>
                <p className="text-xs text-muted-foreground">
                  Patients are evaluated instantly upon arrival by qualified triage nurses according to national emergency acuity guidelines.
                </p>
              </div>

              <div className="bg-background p-5 border border-border">
                <span className="font-mono text-xs text-[#028FCF] font-bold">02 / Resuscitation & Care</span>
                <h3 className="font-semibold text-base text-[#102C3A] mt-2 mb-1">Doctor Treatment</h3>
                <p className="text-xs text-muted-foreground">
                  High-acuity cases are stabilized immediately in our resuscitation bays under experienced emergency doctor oversight.
                </p>
              </div>

              <div className="bg-background p-5 border border-border">
                <span className="font-mono text-xs text-[#79B947] font-bold">03 / Follow-Up & Transfer</span>
                <h3 className="font-semibold text-base text-[#102C3A] mt-2 mb-1">Admission or Discharge</h3>
                <p className="text-xs text-muted-foreground">
                  Comprehensive treatment reports are provided for general practitioner follow-up, specialist referral, or hospital ward admission.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <div id="contact" className="pt-12">
        <ContactUnderlineForm
          title="Patient & Unit Inquiries"
          fields={[
            {
              name: "fullName",
              label: "Full Name",
              type: "text",
              placeholder: "Your name",
              required: true,
            },
            {
              name: "phone",
              label: "Contact Number",
              type: "tel",
              placeholder: "",
              required: true,
            },
            {
              name: "unit",
              label: "Preferred Hospital Unit",
              type: "text",
              placeholder: "Netcare N17 / Pretoria East / Kroonstad",
              required: false,
            },
            {
              name: "message",
              label: "How can we assist?",
              type: "textarea",
              placeholder: "Your inquiry",
              required: true,
            },
          ]}
          button={{ text: "Submit Patient Enquiry" }}
        />
      </div>
    </div>
  );
}
