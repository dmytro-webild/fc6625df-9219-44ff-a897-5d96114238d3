import { useState } from "react";
import { MapPin, ExternalLink, Map as MapIcon } from "lucide-react";
import type { UnitContactInfo } from "@/data/contactData";

interface DeferredMapProps {
  unit: UnitContactInfo;
}

export default function DeferredMap({ unit }: DeferredMapProps) {
  const [loadMap, setLoadMap] = useState(false);

  // Encode address for Google Maps embed iframe
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    unit.name + " " + unit.address
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 text-card-foreground shadow-xs">
      {/* Address & Quick Directions Header - ALWAYS VISIBLE */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-accent flex items-center gap-1.5 mb-1">
            <MapPin className="size-3.5" /> Dedicated Address
          </span>
          <h4 className="font-heading font-semibold text-base text-foreground">{unit.name}</h4>
          <p className="text-xs sm:text-sm text-muted-foreground">{unit.address}</p>
        </div>

        <a
          href={unit.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary btn-sm shrink-0"
        >
          <ExternalLink className="size-3.5 text-accent" />
          <span>Open Directions</span>
        </a>
      </div>

      {/* Deferred Map View Container */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-image)] bg-background border border-border/80 flex items-center justify-center">
        {loadMap ? (
          <iframe
            title={`Map for ${unit.name}`}
            src={mapEmbedUrl}
            className="size-full border-0"
            loading="lazy"
            allowFullScreen
          />
        ) : (
          <div className="flex flex-col items-center justify-center p-6 text-center bg-background/90 w-full h-full">
            <div className="size-12 rounded-full bg-accent/20 text-accent flex items-center justify-center mb-3">
              <MapIcon className="size-6" />
            </div>
            <p className="text-xs sm:text-sm font-heading font-semibold text-foreground mb-1">Interactive Map Preview</p>
            <p className="text-xs text-muted-foreground max-w-xs mb-4 leading-relaxed">
              Click below to load the interactive map view on demand. Text addresses remain available above without consent or tracking.
            </p>
            <button
              type="button"
              onClick={() => setLoadMap(true)}
              className="btn-primary btn-sm"
            >
              Load Interactive Map
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
