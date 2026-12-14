import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import DeferredMap from "@/components/ui/DeferredMap";
import EditablePhotoCollections from "@/components/sections/gallery/EditablePhotoCollections";
import { HOSPITAL_UNITS, GENERAL_CONTACT_EMAIL } from "@/data/contactData";
import { Phone, Navigation, ExternalLink } from "lucide-react";

export default function UnitsPage() {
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
          PMCG operates round-the-clock emergency casualty departments across three premier Netcare hospitals in Gauteng and the Free State, delivering equal clinical excellence, direct casualty access, and rapid response.
        </p>
      </section>

      {/* Units Grid - Equal Prominence */}
      <section className="w-[var(--container)] mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {HOSPITAL_UNITS.map((unit) => (
            <div
              key={unit.id}
              id={unit.id}
              className="border border-border bg-card p-6 flex flex-col justify-between hover:border-[#028FCF] transition-all rounded-[var(--radius-card)] shadow-xs"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden mb-6 bg-muted rounded-[var(--radius-image)]">
                  <img
                    src={unit.image}
                    alt={unit.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="inline-block px-3 py-1 bg-[#028FCF]/10 text-[#028FCF] font-mono text-[0.65rem] uppercase tracking-wider mb-3 rounded-full">
                  {unit.region}
                </span>
                <h2 className="text-2xl font-semibold text-[#102C3A] mb-2">
                  {unit.name}
                </h2>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {unit.address}
                </p>

                <div className="border-t border-border pt-4 mb-4 space-y-2.5">
                  <div className="flex justify-between items-center text-xs py-1.5 px-2 bg-accent/10 rounded-md border border-accent/20">
                    <span className="font-semibold text-accent flex items-center gap-1">
                      <Phone className="size-3.5" /> Casualty Direct:
                    </span>
                    <a href={`tel:${unit.phoneCasualtyTel}`} className="font-bold text-foreground hover:underline">
                      {unit.phoneCasualty}
                    </a>
                  </div>

                  <div className="flex justify-between text-xs py-1">
                    <span className="font-mono uppercase text-muted-foreground">Main Switchboard:</span>
                    <a href={`tel:${unit.phoneMainTel}`} className="font-semibold hover:underline">
                      {unit.phoneMain}
                    </a>
                  </div>
                  <div className="flex justify-between text-xs py-1">
                    <span className="font-mono uppercase text-muted-foreground">Emergency Hours:</span>
                    <span className="font-semibold text-[#79B947]">{unit.emergencyHours}</span>
                  </div>
                </div>

                {/* Unit Leadership Profiles */}
                <div className="border-t border-b border-border py-4 mb-4 space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#028FCF] font-semibold">
                    Unit Leadership Team:
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {/* Clinical Lead */}
                    <div className="p-2.5 bg-background border border-border/80 rounded-[var(--radius-image)] flex flex-col items-center text-center">
                      <div className="w-16 h-20 mb-2 overflow-hidden rounded-[var(--radius-image)] bg-muted">
                        <img
                          src={unit.clinicalLead.image}
                          alt={unit.clinicalLead.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-mono text-[0.6rem] uppercase tracking-wider text-[#028FCF] font-bold">
                        {unit.clinicalLead.title}
                      </span>
                      <h5 className="font-bold text-xs text-[#102C3A] mt-0.5 leading-snug">
                        {unit.clinicalLead.name}
                      </h5>
                    </div>

                    {/* Admin Lead */}
                    <div className="p-2.5 bg-background border border-border/80 rounded-[var(--radius-image)] flex flex-col items-center text-center">
                      <div className="w-16 h-20 mb-2 overflow-hidden rounded-[var(--radius-image)] bg-muted">
                        <img
                          src={unit.adminLead.image}
                          alt={unit.adminLead.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-mono text-[0.6rem] uppercase tracking-wider text-[#DF007F] font-bold">
                        Admin Lead
                      </span>
                      <h5 className="font-bold text-xs text-[#102C3A] mt-0.5 leading-snug">
                        {unit.adminLead.name}
                      </h5>
                    </div>
                  </div>
                </div>

                {/* Practical Entrance Info */}
                <div className="p-3 bg-background border border-border/60 rounded-[var(--radius-image)] mb-4 text-xs text-muted-foreground">
                  <span className="font-semibold text-[11px] text-foreground uppercase tracking-wider block mb-1 flex items-center gap-1">
                    <Navigation className="size-3 text-accent" /> Entrance Access:
                  </span>
                  {unit.entranceInfo}
                </div>

                <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
                  Specific Service Scope:
                </h4>
                <ul className="space-y-2 mb-6 text-xs text-muted-foreground">
                  {unit.capabilities.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#DF007F] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Deferred Map */}
                <div className="mb-6">
                  <DeferredMap unit={unit} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <a
                  href={`tel:${unit.phoneCasualtyTel}`}
                  className="btn-primary w-full text-center"
                >
                  Call Unit Direct Line ({unit.phoneCasualty})
                </a>
                <a
                  href={unit.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full text-center text-xs border border-border bg-background text-foreground flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="size-3.5 text-accent" />
                  Get Google Maps Directions
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo Collections */}
      <EditablePhotoCollections />

      {/* Inquiry Form */}
      <div id="contact" className="pt-12">
        <ContactUnderlineForm
          title="Patient & Casualty Unit Inquiries"
          fields={[
            {
              name: "fullName",
              label: "Full Name",
              type: "text",
              placeholder: "Your name",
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
              name: "unit",
              label: "Preferred Hospital Unit",
              type: "text",
              placeholder: "Netcare N17 / Pretoria East / Kroon Hospital",
              required: false,
            },
            {
              name: "message",
              label: "How can we assist?",
              type: "textarea",
              placeholder: "Your inquiry details...",
              required: true,
            },
          ]}
          button={{ text: "Submit Patient Enquiry" }}
        />
      </div>
    </div>
  );
}
