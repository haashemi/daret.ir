import type { Group } from "three";

import { useFrame } from "@react-three/fiber";
import { use, useRef } from "react";
import { MeshStandardMaterial, Shape } from "three";

import { Backlight, Box, Cylinder, Frame, H, Hinge, OpenContext, Sphere, W } from "@/components/three/parts";

// A child's bedroom door: off-white, pink molding, painted daisies.
const paint = new MeshStandardMaterial({ color: "#f4eef1", roughness: 0.6 });
const trim = new MeshStandardMaterial({ color: "#e09cc0", roughness: 0.55 });
const brass = new MeshStandardMaterial({ color: "#d8b86a", metalness: 0.85, roughness: 0.3 });
const keyhole = new MeshStandardMaterial({ color: "#2a2420", roughness: 0.6 });
// The scare floor's door station: brushed grey steel, darker bolts and ribs.
const steel = new MeshStandardMaterial({ color: "#8e949a", metalness: 0.8, roughness: 0.42 });
const darkSteel = new MeshStandardMaterial({ color: "#5d6267", metalness: 0.8, roughness: 0.5 });
const hazard = new MeshStandardMaterial({ color: "#e8b923", roughness: 0.6 });
const lensOff = new MeshStandardMaterial({ color: "#4a1414", metalness: 0.2, roughness: 0.2 });
const lensOn = new MeshStandardMaterial({
  color: "#ff3b2f",
  emissive: "#ff2a1a",
  emissiveIntensity: 2.2,
  toneMapped: false,
});

const flowerPaint = {
  pink: new MeshStandardMaterial({ color: "#f08dba", roughness: 0.7 }),
  magenta: new MeshStandardMaterial({ color: "#c96aa8", roughness: 0.7 }),
  lavender: new MeshStandardMaterial({ color: "#a7a4e8", roughness: 0.7 }),
  yellow: new MeshStandardMaterial({ color: "#f3d34a", roughness: 0.7 }),
};

const UP: [number, number, number] = [Math.PI / 2, 0, 0];
const TOP = H / 2;
const STATION = 0.12;

// Panels measured off the film door: two tall arched ones over two short ones, on a 0.9 wide leaf.
const PANEL_X = [0.25, 0.65];
const ARCH_W = 0.27;
const ARCH_BOTTOM = -0.02;
const ARCH_TOP = 0.89;
const LOW_W = 0.23;
const LOW_BOTTOM = -0.86;
const LOW_TOP = -0.17;
const BAND = 0.022;

// [x, y, radius, petals, center]
const flowers: [number, number, number, keyof typeof flowerPaint, keyof typeof flowerPaint][] = [
  [0.45, -0.09, 0.075, "lavender", "pink"],
  [0.25, -0.33, 0.06, "magenta", "pink"],
  [0.27, -0.55, 0.042, "pink", "yellow"],
  [0.65, -0.29, 0.048, "pink", "yellow"],
  [0.46, -0.9, 0.11, "pink", "yellow"],
];

/** Five round petals and a dot, painted flat on the leaf. */
function Flower({
  at,
  radius,
  petals,
  center,
}: {
  at: [number, number];
  radius: number;
  petals: MeshStandardMaterial;
  center: MeshStandardMaterial;
}) {
  return (
    <group position={[at[0], at[1], 0.0015]}>
      {Array.from({ length: 5 }, (_, i) => (
        <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 5]}>
          <mesh position={[0, radius * 0.52, 0]} scale={[0.8, 1, 1]} material={petals}>
            <circleGeometry args={[radius * 0.5, 24]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0, 0.0005]} material={center}>
        <circleGeometry args={[radius * 0.3, 24]} />
      </mesh>
    </group>
  );
}

/** A pink molding band around a panel; arched panels end in a half ring. */
function Molding({
  x,
  width,
  bottom,
  top,
  arched,
}: {
  x: number;
  width: number;
  bottom: number;
  top: number;
  arched?: boolean;
}) {
  const straightTop = arched ? top - width / 2 : top;
  const sideH = straightTop - bottom;

  return (
    <group position={[x, 0, 0.006]}>
      <Box size={[BAND, sideH, 0.012]} at={[-width / 2, bottom + sideH / 2, 0]} material={trim} />
      <Box size={[BAND, sideH, 0.012]} at={[width / 2, bottom + sideH / 2, 0]} material={trim} />
      <Box size={[width + BAND, BAND, 0.012]} at={[0, bottom, 0]} material={trim} />
      {arched ? (
        <mesh position={[0, straightTop, 0]} material={trim}>
          <torusGeometry args={[width / 2, BAND / 2, 8, 32, Math.PI]} />
        </mesh>
      ) : (
        <Box size={[width + BAND, BAND, 0.012]} at={[0, top, 0]} material={trim} />
      )}
    </group>
  );
}

// A tapered steel brace that clamps the frame to the station on each side.
const BRACE_H = 1.05;
const brace = new Shape().moveTo(0, 0).lineTo(0.17, 0).lineTo(0.17, 0.12).lineTo(0.05, BRACE_H).lineTo(0, BRACE_H);

function Brace({ side }: { side: -1 | 1 }) {
  return (
    <group position={[side * (W / 2 + STATION), -TOP, -0.12]} scale={[side, 1, 1]}>
      <mesh material={steel}>
        <extrudeGeometry args={[brace, { depth: 0.2, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01 }]} />
      </mesh>
      {/* Ribs and bolts on the face */}
      {[0.55, 0.62, 0.69].map((y) => (
        <Box key={y} size={[0.07, 0.025, 0.02]} at={[0.07 - y * 0.04, y, 0.215]} material={darkSteel} />
      ))}
      {[0.22, 0.38].map((y) => (
        <Sphere key={y} radius={0.018} at={[0.1 - y * 0.05, y, 0.215]} material={darkSteel} />
      ))}
      {/* Hazard paint on the foot */}
      <Box size={[0.17, 0.04, 0.205]} at={[0.085, 0.02, 0.1]} material={hazard} />
    </group>
  );
}

/** The station's light: dark while the door is idle, red once it's active (opening). */
function ActiveLight() {
  const ref = useRef<Group>(null);
  const open = use(OpenContext);

  useFrame(() => {
    if (ref.current) ref.current.visible = open.current > 0.02;
  });

  return (
    <group position={[0, TOP + STATION + 0.04, 0.11]}>
      <Cylinder radius={0.045} height={0.03} rotation={UP} material={lensOff} />
      <group ref={ref}>
        <Cylinder radius={0.046} height={0.032} rotation={UP} material={lensOn} />
      </group>
    </group>
  );
}

/** Boo's bedroom door from the scare floor: a pink-trimmed child's door with painted daisies, clamped into a grey door station whose light goes red when it's live. */
export function Boo() {
  return (
    <>
      <Backlight />
      {/* Door station */}
      <Frame material={steel} size={STATION} depth={0.26} />
      <Box size={[0.42, 0.09, 0.22]} at={[0, TOP + STATION + 0.04, -0.03]} material={steel} />
      {[-1, 1].map((dir) => (
        <Cylinder
          key={dir}
          radius={0.045}
          height={0.22}
          at={[dir * 0.21, TOP + STATION + 0.04, -0.03]}
          rotation={UP}
          material={steel}
        />
      ))}
      <Cylinder radius={0.065} height={0.03} at={[0, TOP + STATION + 0.04, 0.085]} rotation={UP} material={darkSteel} />
      <ActiveLight />
      <Brace side={-1} />
      <Brace side={1} />
      {/* The leaf */}
      <Hinge at={[-W / 2, 0, 0.03]}>
        <Box size={[W - 0.01, H - 0.01, 0.045]} at={[W / 2, 0, -0.025]} material={paint} />
        {PANEL_X.map((x) => (
          <group key={x}>
            <Molding x={x} width={ARCH_W} bottom={ARCH_BOTTOM} top={ARCH_TOP} arched />
            <Molding x={x} width={LOW_W} bottom={LOW_BOTTOM} top={LOW_TOP} />
          </group>
        ))}
        {flowers.map(([x, y, radius, petals, center]) => (
          <Flower
            key={`${x},${y}`}
            at={[x, y]}
            radius={radius}
            petals={flowerPaint[petals]}
            center={flowerPaint[center]}
          />
        ))}
        {/* Knob and the keyhole under it */}
        <Cylinder radius={0.03} height={0.012} at={[W - 0.07, 0, 0.006]} rotation={UP} material={brass} />
        <Cylinder radius={0.012} height={0.04} at={[W - 0.07, 0, 0.02]} rotation={UP} material={brass} />
        <Sphere radius={0.032} at={[W - 0.07, 0, 0.055]} material={brass} />
        <Box size={[0.028, 0.05, 0.004]} at={[W - 0.07, -0.16, 0.002]} material={brass} />
        <Box size={[0.008, 0.022, 0.002]} at={[W - 0.07, -0.165, 0.005]} material={keyhole} />
      </Hinge>
    </>
  );
}
