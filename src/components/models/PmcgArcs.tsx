import { useMemo } from "react";
import * as THREE from "three";

export default function PmcgArcs() {
  const materials = useMemo(() => {
    const createGlassMat = (colorHex: string) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(colorHex),
        roughness: 0.15,
        metalness: 0.1,
        transmission: 0.6,
        transparent: true,
        opacity: 0.88,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        reflectivity: 0.9,
        ior: 1.4,
      });
      return mat;
    };

    return {
      pink: createGlassMat("#DF007F"),
      blue: createGlassMat("#028FCF"),
      orange: createGlassMat("#F29B01"),
      green: createGlassMat("#79B947"),
      core: new THREE.MeshStandardMaterial({
        color: new THREE.Color("#102C3A"),
        metalness: 0.8,
        roughness: 0.2,
      }),
    };
  }, []);

  const torusGeo = useMemo(() => new THREE.TorusGeometry(1.2, 0.22, 32, 100), []);
  const coreGeo = useMemo(() => new THREE.SphereGeometry(0.35, 32, 32), []);

  return (
    <group name="pmcg-arcs-sculpture">
      {/* Central subtle nucleus sphere */}
      <mesh geometry={coreGeo} material={materials.core} name="part-core" />

      {/* 4 Interlocking Arcs representing Care, Governance, Education, Community */}
      {/* Arc 1 - Care (Pink / Magenta) */}
      <group name="part-care" rotation={[0.4, 0, 0.2]}>
        <mesh geometry={torusGeo} material={materials.pink} position={[0, 0, 0]} />
      </group>

      {/* Arc 2 - Governance (Blue) */}
      <group name="part-governance" rotation={[-0.4, 1.57, 0.4]}>
        <mesh geometry={torusGeo} material={materials.blue} position={[0, 0, 0]} />
      </group>

      {/* Arc 3 - Education (Orange) */}
      <group name="part-education" rotation={[0.8, 0.78, -0.6]}>
        <mesh geometry={torusGeo} material={materials.orange} position={[0, 0, 0]} />
      </group>

      {/* Arc 4 - Community (Green) */}
      <group name="part-community" rotation={[-0.6, -0.78, 0.8]}>
        <mesh geometry={torusGeo} material={materials.green} position={[0, 0, 0]} />
      </group>
    </group>
  );
}
