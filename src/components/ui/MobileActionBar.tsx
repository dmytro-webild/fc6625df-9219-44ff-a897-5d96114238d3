import { useState } from "react";
import { Phone, MapPin, X, ExternalLink } from "lucide-react";
import { HOSPITAL_UNITS } from "@/data/contactData";

export default function MobileActionBar() {
  const [activeModal, setActiveModal] = useState<"call" | "directions" | null>(null);

  return (
    <>
      {/* Mobile Fixed Bottom Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-[55] block md:hidden bg-card/95 backdrop-blur-md border-t border-border p-3 shadow-xl">
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          <button
            type="button"
            onClick={() => setActiveModal("call")}
            className="btn-primary btn-sm w-full"
          >
            <Phone className="size-4 shrink-0" />
            <span>Call Casualty</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal("directions")}
            className="btn-secondary btn-sm w-full"
          >
            <MapPin className="size-4 shrink-0 text-accent" />
            <span>Get Directions</span>
          </button>
        </div>
      </div>

      {/* Unit Selector Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="w-full sm:max-w-lg bg-card text-card-foreground rounded-t-[var(--radius-card)] sm:rounded-[var(--radius-card)] p-6 border border-border shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                  Select Emergency Casualty Unit
                </span>
                <h3 className="font-heading text-lg font-bold text-foreground">
                  {activeModal === "call" ? "Direct Casualty Emergency Line" : "Hospital Directions & Access"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-2 rounded-full bg-background border border-border text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-3">
              {HOSPITAL_UNITS.map((unit) => (
                <div
                  key={unit.id}
                  className="p-4 sm:p-5 rounded-[var(--radius-image)] bg-background border border-border/80 flex flex-col gap-3"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-heading font-semibold text-sm sm:text-base text-foreground">{unit.name}</h4>
                      <p className="text-xs text-muted-foreground">{unit.region}</p>
                    </div>
                    <span className="text-[10px] font-semibold text-accent bg-accent/15 px-2.5 py-0.5 rounded-full">
                      {unit.emergencyHours}
                    </span>
                  </div>

                  {activeModal === "call" ? (
                    <div className="flex flex-col gap-2 pt-2 border-t border-border/50">
                      <a
                        href={`tel:${unit.phoneCasualtyTel}`}
                        className="btn-primary btn-sm w-full"
                        onClick={() => setActiveModal(null)}
                      >
                        <Phone className="size-3.5" />
                        <span>Call Casualty: {unit.phoneCasualty}</span>
                      </a>
                      <a
                        href={`tel:${unit.phoneMainTel}`}
                        className="text-[11px] sm:text-xs text-center text-muted-foreground hover:text-foreground underline py-1"
                        onClick={() => setActiveModal(null)}
                      >
                        Main Hospital Switchboard: {unit.phoneMain}
                      </a>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2 pt-2 border-t border-border/50">
                      <p className="text-[11px] sm:text-xs text-muted-foreground">{unit.address}</p>
                      <a
                        href={unit.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary btn-sm w-full"
                        onClick={() => setActiveModal(null)}
                      >
                        <ExternalLink className="size-3.5 text-accent" />
                        <span>Open Google Maps Directions</span>
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <p className="text-[11px] text-center text-muted-foreground pt-2">
              All PMCG casualty units operate 24 hours a day, 365 days a year.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
