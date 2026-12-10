declare module "maplibre-gl" {
  export type StyleSpecification = Record<string, unknown>;
  export class Map {
    constructor(options: Record<string, unknown>);
    once(event: string, listener: () => void): void;
    getContainer(): HTMLElement;
    jumpTo(options: Record<string, unknown>): void;
    flyTo(options: Record<string, unknown>): void;
    remove(): void;
  }
  export class Marker {
    constructor(options?: Record<string, unknown>);
    setLngLat(lnglat: [number, number]): this;
    addTo(map: Map): this;
  }
  export function setWorkerUrl(url: string): void;
}

declare module "maplibre-gl/dist/maplibre-gl-worker.mjs?url" {
  const content: string;
  export default content;
}
