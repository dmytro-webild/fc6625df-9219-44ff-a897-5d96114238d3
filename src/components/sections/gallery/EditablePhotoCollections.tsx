import { useState } from "react";
import { PHOTO_COLLECTIONS, type PhotoItem } from "@/data/photoCollections";
import Media from "@/components/kit/Media";
import { MapPin, Calendar } from "lucide-react";

export default function EditablePhotoCollections() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Collections" },
    { id: "team", label: "Team Portraits" },
    { id: "facilities", label: "Unit Facilities" },
    { id: "cme", label: "CME & Lectures" },
    { id: "governance", label: "M&M Meetings" },
    { id: "csi", label: "CSI Projects" },
  ];

  const filteredPhotos =
    activeCategory === "all"
      ? PHOTO_COLLECTIONS
      : PHOTO_COLLECTIONS.filter((p) => p.category === activeCategory);

  return (
    <section className="py-[var(--section-space)] bg-background border-t border-border">
      <div className="mx-auto w-[var(--container)] px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] text-secondary-foreground font-medium mb-3 inline-block">
              Approved & Consented Imagery
            </span>
            <h2 className="text-[length:var(--text-h2)] font-heading leading-tight text-foreground">
              PMCG Clinical & Event Photo Collections
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground text-xs sm:text-sm leading-relaxed">
            High-resolution visual record documenting our team, hospital facilities, academic lectures, clinical governance audits, and community outreach.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-8 border-b border-border pb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={activeCategory === cat.id ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)]">
          {filteredPhotos.map((photo: PhotoItem) => (
            <div
              key={photo.id}
              className="rounded-[var(--radius-card)] bg-card border border-border overflow-hidden flex flex-col justify-between hover:border-accent/80 transition-all shadow-xs group"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <Media
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-deep/80 backdrop-blur-xs text-deep-foreground text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {photo.categoryLabel}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-heading font-semibold text-base text-foreground mb-2 leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-4 border-t border-border/60 mt-auto flex flex-wrap items-center justify-between text-[11px] sm:text-xs text-muted-foreground">
                {photo.location && (
                  <span className="flex items-center gap-1.5 font-medium">
                    <MapPin className="size-3.5 text-accent" />
                    {photo.location}
                  </span>
                )}
                {photo.date && (
                  <span className="flex items-center gap-1.5 font-medium">
                    <Calendar className="size-3.5 text-accent" />
                    {photo.date}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
