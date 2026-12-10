import { useMemo } from "react";
import * as THREE from "three";

export default function PmcgArcs() {
  const materials = useMemo(() => {
    const createGlass = (colorHex: string, transmission = 0.55) => {
      return new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(colorHex),
        roughness: 0.18,
        metalness: 0.1,
        transmission,
        transparent: true,
        opacity: 0.9,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        reflectivity: 0.95,
        ior: 1.45,
      });
    };

    return {
      pinkGlass: createGlass("#DF007F", 0.5),
      blueGlass: createGlass("#028FCF", 0.5),
      orangeGlass: createGlass("#F29B01", 0.5),
      greenGlass: createGlass("#79B947", 0.5),
      clearGlass: createGlass("#E2E8F0", 0.7),
      navyCore: new THREE.MeshStandardMaterial({
        color: new THREE.Color("#102C3A"),
        metalness: 0.7,
        roughness: 0.25,
      }),
      titaniumBase: new THREE.MeshStandardMaterial({
        color: new THREE.Color("#2D3748"),
        metalness: 0.85,
        roughness: 0.3,
      }),
      satinPlacard: new THREE.MeshStandardMaterial({
        color: new THREE.Color("#F8FAFC"),
        metalness: 0.4,
        roughness: 0.2,
      }),
      accentGlow: new THREE.MeshBasicMaterial({
        color: new THREE.Color("#028FCF"),
      }),
    };
  }, []);

  // Shared geometries
  const geos = useMemo(() => {
    return {
      baseSlab: new THREE.BoxGeometry(4.2, 0.22, 2.6),
      stepBlock: new THREE.BoxGeometry(1.2, 0.45, 1.1),
      smallBlock: new THREE.BoxGeometry(0.7, 0.3, 0.7),
      tallPillar: new THREE.BoxGeometry(0.5, 1.6, 0.5),
      facetedTower: new THREE.CylinderGeometry(0.4, 0.75, 2.2, 5),
      facetedTowerSmall: new THREE.CylinderGeometry(0.3, 0.5, 1.5, 6),
      placardCard: new THREE.BoxGeometry(0.85, 0.6, 0.04),
      placardStand: new THREE.BoxGeometry(0.12, 0.25, 0.12),
      torusArc: new THREE.TorusGeometry(1.4, 0.12, 24, 80),
      nucleusSphere: new THREE.SphereGeometry(0.3, 32, 32),
    };
  }, []);

  return (
    <group name="pmcg-arcs-sculpture">
      {/* 01. Stepped Base Platform (Architectural Foundation) */}
      <group name="part-core">
        {/* Main Foundation Slab */}
        <mesh geometry={geos.baseSlab} material={materials.navyCore} position={[0, -0.11, 0]} />

        {/* Left Stepped Tier */}
        <mesh geometry={geos.stepBlock} material={materials.titaniumBase} position={[-1.3, 0.2, -0.4]} />
        <mesh geometry={geos.smallBlock} material={materials.navyCore} position={[-1.5, 0.55, 0.2]} />

        {/* Center High Platform */}
        <mesh geometry={geos.stepBlock} material={materials.titaniumBase} position={[0, 0.2, 0.1]} />

        {/* Right Stepped Tier */}
        <mesh geometry={geos.stepBlock} material={materials.titaniumBase} position={[1.3, 0.2, -0.3]} />
        <mesh geometry={geos.smallBlock} material={materials.navyCore} position={[1.4, 0.55, 0.4]} />
      </group>

      {/* 02. Faceted Spire Towers (Clinical Units & Governance Infrastructure) */}
      <group name="part-care">
        {/* Central Crystalline Spire */}
        <mesh geometry={geos.facetedTower} material={materials.blueGlass} position={[0, 1.3, 0]} rotation={[0, 0.4, 0]} />

        {/* Left Secondary Tower (N17 & Pretoria East) */}
        <mesh geometry={geos.facetedTowerSmall} material={materials.pinkGlass} position={[-1.2, 0.95, -0.3]} rotation={[0.1, -0.5, 0]} />

        {/* Right Secondary Tower (Kroonstad & Education) */}
        <mesh geometry={geos.facetedTowerSmall} material={materials.orangeGlass} position={[1.2, 0.95, -0.2]} rotation={[-0.1, 0.6, 0]} />

        {/* Back Support Pillar */}
        <mesh geometry={geos.tallPillar} material={materials.navyCore} position={[0.5, 0.9, -0.8]} />
      </group>

      {/* 03. Standing Placard Cards (Inspired by reference diagram placards) */}
      <group name="part-governance">
        {/* Card 1: Left Editorial / Mobile Cropping */}
        <group position={[-1.5, 0.95, 0.25]} rotation={[0, 0.25, 0]}>
          <mesh geometry={geos.placardCard} material={materials.satinPlacard} />
          <mesh geometry={geos.placardStand} material={materials.navyCore} position={[0, -0.35, 0]} />
        </group>

        {/* Card 2: Center Accessibility / Mobile-First */}
        <group position={[-0.4, 0.65, 0.75]} rotation={[0, -0.15, 0]}>
          <mesh geometry={geos.placardCard} material={materials.satinPlacard} />
          <mesh geometry={geos.placardStand} material={materials.navyCore} position={[0, -0.35, 0]} />
        </group>

        {/* Card 3: Right Performance & POPIA Legal */}
        <group position={[1.3, 0.95, 0.45]} rotation={[0, -0.3, 0]}>
          <mesh geometry={geos.placardCard} material={materials.satinPlacard} />
          <mesh geometry={geos.placardStand} material={materials.navyCore} position={[0, -0.35, 0]} />
        </group>
      </group>

      {/* 04. PMCG Interlocking Arcs (Brand Identity Halo Integration) */}
      <group name="part-education">
        {/* Core Nucleus */}
        <mesh geometry={geos.nucleusSphere} material={materials.navyCore} position={[0, 1.2, 0]} />

        {/* Arc 1: Magenta Care */}
        <group position={[0, 1.2, 0]} rotation={[0.3, 0.2, 0.4]}>
          <mesh geometry={geos.torusArc} material={materials.pinkGlass} />
        </group>

        {/* Arc 2: Blue Governance */}
        <group position={[0, 1.2, 0]} rotation={[-0.4, 1.4, -0.2]}>
          <mesh geometry={geos.torusArc} material={materials.blueGlass} />
        </group>
      </group>

      <group name="part-community">
        {/* Arc 3: Green Community */}
        <group position={[0, 1.2, 0]} rotation={[0.8, -0.6, 0.5]}>
          <mesh geometry={geos.torusArc} material={materials.greenGlass} />
        </group>
      </group>
    </group>
  );
}
