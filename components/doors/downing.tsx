import { CatmullRomCurve3, MeshStandardMaterial, Path, Shape, Vector3 } from "three";

import { Backlight, Box, Cylinder, H, Hinge, Sphere } from "@/components/three/parts";

const gloss = new MeshStandardMaterial({ color: "#0b0b0d", roughness: 0.18 });
const molding = new MeshStandardMaterial({ color: "#1b1b1f", roughness: 0.22 });
const stone = new MeshStandardMaterial({ color: "#d3bd9c", roughness: 0.85 });
const shade = new MeshStandardMaterial({ color: "#b59d7c", roughness: 0.9 });
const slate = new MeshStandardMaterial({ color: "#5b6068", roughness: 0.8 });
const cream = new MeshStandardMaterial({ color: "#efe6d0", roughness: 0.6 });
const iron = new MeshStandardMaterial({ color: "#17171a", metalness: 0.5, roughness: 0.4 });
const brass = new MeshStandardMaterial({ color: "#e0b860", metalness: 0.85, roughness: 0.3 });
const white = new MeshStandardMaterial({ color: "#f7f5ef", roughness: 0.5 });
const amber = new MeshStandardMaterial({ color: "#6b3208", roughness: 0.15, transparent: true, opacity: 0.86 });
const glass = new MeshStandardMaterial({ color: "#dbe9ee", roughness: 0.08, transparent: true, opacity: 0.3 });
const bulb = new MeshStandardMaterial({ color: "#fff3d8", emissive: "#ffd59a", emissiveIntensity: 0.9 });

const FLOOR = -H / 2;
const STEP = 0.08;
// The leaf, and the fanlight above its transom.
const DW = 0.78;
const DH = 1.5;
const DOOR_Y = FLOOR + STEP + DH / 2;
const TRANSOM = 0.04;
const FAN_Y = DOOR_Y + DH / 2 + TRANSOM;
const FAN_H = 0.39;
const FAN_R = 0.345;
const PETALS = 9;
const PETAL_AT = 0.285;
const TOP = FAN_Y + FAN_H;
// The stone surround: an architrave around the opening, then a pilaster on each side.
const ARCH = 0.08;
const PILASTER = 0.14;
const PILASTER_X = DW / 2 + ARCH + PILASTER / 2;

const FACING: [number, number, number] = [Math.PI / 2, 0, 0];

// The cream board the fan is cut into.
const spandrel = new Shape()
  .moveTo(-DW / 2, 0)
  .lineTo(DW / 2, 0)
  .lineTo(DW / 2, FAN_H)
  .lineTo(-DW / 2, FAN_H)
  .closePath();
spandrel.holes.push(new Path().moveTo(FAN_R, 0.012).absarc(0, 0.012, FAN_R, 0, Math.PI, false).closePath());

// Two columns of panels: [y, height].
const panels = [
  [0.6, 0.18],
  [0.23, 0.44],
  [-0.12, 0.14],
  [-0.46, 0.42],
] as const;

// The iron overthrow carrying the lantern, from the railing up and over to the middle.
const LANTERN_Z = 0.24;
const LANTERN_Y = 1.02;
const overthrow = new CatmullRomCurve3([
  new Vector3(-0.655, FLOOR, 0),
  new Vector3(-0.655, 0, 0),
  new Vector3(-0.655, 0.82, 0),
  new Vector3(-0.58, 1.0, 0),
  new Vector3(-0.34, 1.1, 0),
  new Vector3(-0.09, 1.12, 0),
]);

/** Nine glazed petals fanning out from a hub: a bar between each pair, and a scallop closing each one. */
function Fanlight() {
  const step = Math.PI / PETALS;

  return (
    <group position={[0, FAN_Y, -0.01]}>
      <mesh position={[0, 0.012, -0.02]} material={amber}>
        <circleGeometry args={[FAN_R, 48, 0, Math.PI]} />
      </mesh>
      <mesh position={[0, 0, -0.015]} material={cream}>
        <extrudeGeometry args={[spandrel, { depth: 0.03, bevelEnabled: false, curveSegments: 32 }]} />
      </mesh>
      <mesh position={[0, 0.012, 0.015]} material={cream}>
        <torusGeometry args={[FAN_R, 0.012, 8, 48, Math.PI]} />
      </mesh>
      {Array.from({ length: PETALS + 1 }, (_, i) => (
        <group key={i} position={[0, 0.012, 0]} rotation={[0, 0, i * step - Math.PI / 2]}>
          <Box size={[0.01, PETAL_AT, 0.02]} at={[0, PETAL_AT / 2, 0]} material={cream} />
        </group>
      ))}
      {Array.from({ length: PETALS }, (_, i) => (
        <group key={i} position={[0, 0.012, 0]} rotation={[0, 0, (i + 0.5) * step - Math.PI / 2]}>
          <mesh position={[0, PETAL_AT, 0]} material={cream}>
            <torusGeometry args={[PETAL_AT * Math.sin(step / 2), 0.006, 6, 16, Math.PI]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.012, 0.012]} material={brass}>
        <circleGeometry args={[0.065, 24, 0, Math.PI]} />
      </mesh>
    </group>
  );
}

/** The lantern over the door, with the crown on top. */
function Lantern() {
  return (
    <group position={[0, LANTERN_Y, LANTERN_Z]}>
      {[1, -1].map((dir) => (
        <group key={dir} scale={[dir, 1, 1]} position={[0, -LANTERN_Y, 0]}>
          <mesh material={iron}>
            <tubeGeometry args={[overthrow, 64, 0.011, 8]} />
          </mesh>
          {/* Scroll under the arch */}
          <mesh position={[-0.18, 1.065, 0]} material={iron}>
            <torusGeometry args={[0.035, 0.006, 6, 24, Math.PI * 1.6]} />
          </mesh>
          <mesh position={[-0.655, 0.05, 0]} material={iron}>
            <sphereGeometry args={[0.026, 16, 12]} />
          </mesh>
        </group>
      ))}
      <group rotation={[0, Math.PI / 4, 0]}>
        <mesh material={glass}>
          <cylinderGeometry args={[0.115, 0.075, 0.17, 4, 1, true]} />
        </mesh>
        <mesh position={[0, 0.11, 0]} material={iron}>
          <cylinderGeometry args={[0.05, 0.135, 0.05, 4]} />
        </mesh>
        <mesh position={[0, -0.09, 0]} material={iron}>
          <cylinderGeometry args={[0.08, 0.07, 0.014, 4]} />
        </mesh>
        {[0, 1, 2, 3].map((i) => (
          <group key={i} rotation={[0, (i * Math.PI) / 2, 0]}>
            <Box size={[0.009, 0.175, 0.009]} at={[0, 0, 0.095]} rotation={[0.23, 0, 0]} material={iron} />
          </group>
        ))}
      </group>
      <Sphere radius={0.026} at={[0, 0.025, 0]} material={bulb} />
      <Cylinder radius={0.01} height={0.05} at={[0, 0.07, 0]} material={iron} />
      {/* Crown */}
      <Cylinder radius={0.032} height={0.016} at={[0, 0.143, 0]} material={brass} />
      {[0, Math.PI / 2].map((angle) => (
        <mesh key={angle} position={[0, 0.15, 0]} rotation={[0, angle + 0.4, 0]} material={brass}>
          <torusGeometry args={[0.03, 0.006, 8, 24, Math.PI]} />
        </mesh>
      ))}
      <Sphere radius={0.011} at={[0, 0.192, 0]} material={brass} />
    </group>
  );
}

/** Number 10, with its zero famously leaning to the left. */
function Number10() {
  return (
    <group position={[DW / 2, 0.57, 0.004]}>
      <group position={[-0.034, 0, 0]}>
        <Box size={[0.013, 0.074, 0.006]} material={white} />
        <Box size={[0.03, 0.007, 0.006]} at={[0, -0.034, 0]} material={white} />
        <Box size={[0.02, 0.008, 0.006]} at={[-0.008, 0.029, 0]} rotation={[0, 0, 0.6]} material={white} />
      </group>
      <mesh position={[0.03, 0, 0]} rotation={[0, 0, 0.2]} scale={[0.72, 1, 0.5]} material={white}>
        <torusGeometry args={[0.032, 0.007, 8, 32]} />
      </mesh>
    </group>
  );
}

/** 10 Downing Street: glossy black, a lion for a knocker, and a tenant who changes every so often. */
export function Downing() {
  return (
    <>
      <Backlight width={DW} height={TOP - DOOR_Y + DH / 2} at={[0, (TOP + DOOR_Y - DH / 2) / 2, -0.08]} />
      {/* Surround */}
      {[-1, 1].map((dir) => (
        <group key={dir}>
          <Box
            size={[ARCH, TOP - FLOOR + ARCH, 0.2]}
            at={[dir * (DW / 2 + ARCH / 2), (TOP + FLOOR + ARCH) / 2, 0]}
            material={cream}
          />
          <Box
            size={[PILASTER, TOP - FLOOR + ARCH, 0.22]}
            at={[dir * PILASTER_X, (TOP + FLOOR + ARCH) / 2, 0.01]}
            material={stone}
          />
          <Box size={[PILASTER + 0.03, 0.17, 0.27]} at={[dir * PILASTER_X, FLOOR + 0.085, 0.01]} material={stone} />
          {/* Console bracket */}
          <Box size={[PILASTER - 0.02, 0.27, 0.05]} at={[dir * PILASTER_X, TOP - 0.06, 0.13]} material={stone} />
          {[-0.035, 0, 0.035].map((x) => (
            <Box key={x} size={[0.012, 0.2, 0.01]} at={[dir * PILASTER_X + x, TOP - 0.04, 0.157]} material={shade} />
          ))}
          <Cylinder
            radius={0.028}
            height={PILASTER - 0.01}
            at={[dir * PILASTER_X, TOP - 0.19, 0.14]}
            rotation={[0, 0, Math.PI / 2]}
            material={stone}
          />
          {/* Boot scraper */}
          <group position={[dir * PILASTER_X, FLOOR + 0.02, 0.2]}>
            <mesh position={[0, 0.05, 0]} material={iron}>
              <torusGeometry args={[0.045, 0.01, 8, 24, Math.PI]} />
            </mesh>
            <Box size={[0.1, 0.014, 0.014]} at={[0, 0.045, 0]} material={iron} />
            {[-0.045, 0.045].map((x) => (
              <Sphere key={x} radius={0.016} at={[x, 0, 0]} material={iron} />
            ))}
          </group>
        </group>
      ))}
      <Box size={[DW + ARCH * 2, ARCH, 0.2]} at={[0, TOP + ARCH / 2, 0]} material={cream} />
      <Box size={[1.28, 0.06, 0.24]} at={[0, TOP + ARCH + 0.03, 0.01]} material={stone} />
      <Box size={[1.36, 0.035, 0.32]} at={[0, TOP + ARCH + 0.0775, 0.03]} material={stone} />
      <Box size={[1.4, 0.02, 0.36]} at={[0, TOP + ARCH + 0.105, 0.04]} material={slate} />
      {/* Step */}
      <Box size={[DW + ARCH * 2, STEP, 0.4]} at={[0, FLOOR + STEP / 2, 0.08]} material={shade} />
      <Box size={[DW + 0.06, 0.008, 0.16]} at={[0, FLOOR + STEP, 0.19]} material={slate} />
      <Box size={[DW, TRANSOM, 0.08]} at={[0, FAN_Y - TRANSOM / 2, -0.01]} material={cream} />
      <Fanlight />
      {/* Bell */}
      <Box size={[0.055, 0.12, 0.012]} at={[PILASTER_X, DOOR_Y, 0.125]} material={brass} />
      <Cylinder radius={0.018} height={0.014} at={[PILASTER_X, DOOR_Y, 0.135]} rotation={FACING} material={iron} />
      <Lantern />
      <Hinge at={[-DW / 2, DOOR_Y, 0.03]}>
        <Box size={[DW - 0.01, DH - 0.01, 0.045]} at={[DW / 2, 0, -0.025]} material={gloss} />
        <Box size={[0.008, DH - 0.02, 0.006]} at={[DW / 2, 0, -0.002]} material={molding} />
        {panels.flatMap(([y, height]) =>
          [0.2, DW - 0.2].map((x) => (
            <group key={`${x}${y}`} position={[x, y, 0]}>
              <Box size={[0.27, height, 0.008]} material={molding} />
              <Box size={[0.24, height - 0.03, 0.014]} material={gloss} />
            </group>
          )),
        )}
        <Number10 />
        {/* Lion's head knocker, ring in its mouth */}
        <group position={[DW / 2, 0.25, 0.01]}>
          <mesh scale={[1, 1.15, 0.5]} material={molding}>
            <sphereGeometry args={[0.045, 10, 8]} />
          </mesh>
          {Array.from({ length: 10 }, (_, i) => (i * Math.PI) / 5).map((angle) => (
            <Sphere
              key={angle}
              radius={0.015}
              at={[Math.sin(angle) * 0.044, Math.cos(angle) * 0.05, 0.006]}
              material={iron}
            />
          ))}
          <Sphere radius={0.018} at={[0, -0.012, 0.024]} material={iron} />
          <mesh position={[0, -0.06, 0.026]} material={iron}>
            <torusGeometry args={[0.038, 0.007, 8, 32]} />
          </mesh>
        </group>
        {/* Letterbox */}
        <Box size={[0.17, 0.07, 0.01]} at={[DW / 2, 0.06, 0.008]} material={brass} />
        <Box size={[0.13, 0.026, 0.008]} at={[DW / 2, 0.052, 0.012]} material={molding} />
        <Box size={[0.122, 0.018, 0.01]} at={[DW / 2, 0.052, 0.013]} material={brass} />
        {/* Knob */}
        <Cylinder radius={0.022} height={0.03} at={[DW / 2, -0.08, 0.012]} rotation={FACING} material={brass} />
        <Sphere radius={0.028} at={[DW / 2, -0.08, 0.04]} material={brass} />
      </Hinge>
    </>
  );
}
