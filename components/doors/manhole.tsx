import type { Group } from "three";

import { useFrame } from "@react-three/fiber";
import { use, useRef } from "react";
import { BackSide, MeshStandardMaterial, Path, Shape } from "three";

import { Backlight, Box, Cylinder, OpenContext, Tilt } from "@/components/three/parts";

const asphalt = new MeshStandardMaterial({ color: "#2e2e30", roughness: 1 });
const ground = new MeshStandardMaterial({ color: "#232224", roughness: 1 });
const iron = new MeshStandardMaterial({ color: "#4f4943", metalness: 0.75, roughness: 0.65 });
const rusty = new MeshStandardMaterial({ color: "#6b5d50", metalness: 0.6, roughness: 0.75 });
const shaft = new MeshStandardMaterial({ color: "#5c5852", roughness: 0.95, side: BackSide });
const rung = new MeshStandardMaterial({ color: "#8a8d90", metalness: 0.9, roughness: 0.45 });
const hole = new MeshStandardMaterial({ color: "#141210", roughness: 1 });

// Built facing the viewer, the street surface at z = 0: a square block of street, the shaft inside it.
const HOLE = 0.42;
const SEAT = 0.52;
const COVER = 0.43;
const DEPTH = 0.6;
const PATCH = 1.3;
// Moves the block toward the viewer so it sits centered in the view while tipped back.
const CENTER_Z = 0.33;
// Fits the tipped-back block, its near corners closest to the camera, inside the view.
const SCALE = 0.88;
const PATTERN = 0.33;
const CELL = 0.085;
const UP: [number, number, number] = [Math.PI / 2, 0, 0];

const street = new Shape()
  .moveTo(-PATCH / 2, -PATCH / 2)
  .lineTo(PATCH / 2, -PATCH / 2)
  .lineTo(PATCH / 2, PATCH / 2)
  .lineTo(-PATCH / 2, PATCH / 2);
street.holes.push(new Path().absarc(0, 0, SEAT, 0, Math.PI * 2, true));

const seat = new Shape().absarc(0, 0, SEAT, 0, Math.PI * 2, false);
seat.holes.push(new Path().absarc(0, 0, HOLE, 0, Math.PI * 2, true));

// Basket-weave tread: square cells, each with two bars, the bars turning 90° from cell to cell.
const half = Math.floor(PATTERN / CELL);
const bars: { at: [number, number]; vertical: boolean }[] = [];

for (let i = -half; i < half; i++) {
  for (let j = -half; j < half; j++) {
    const cx = (i + 0.5) * CELL;
    const cy = (j + 0.5) * CELL;
    if (Math.hypot(Math.abs(cx) + CELL / 2, Math.abs(cy) + CELL / 2) > PATTERN + 0.02) continue;
    const vertical = (i + j) % 2 !== 0;

    for (const offset of [-0.22, 0.22]) {
      bars.push({ at: vertical ? [cx + offset * CELL, cy] : [cx, cy + offset * CELL], vertical });
    }
  }
}

/** The cast-iron cover: pried up, then slid aside onto the asphalt (still on it at the grid's hover). */
function Cover() {
  const ref = useRef<Group>(null);
  const open = use(OpenContext);

  useFrame(() => {
    if (!ref.current) return;
    const t = open.current;
    ref.current.position.set(t, -t * 0.25, Math.min(1, t * 5) * 0.06);
    ref.current.rotation.z = -t * 0.5;
  });

  return (
    <group ref={ref}>
      <Cylinder radius={COVER} height={0.05} at={[0, 0, -0.015]} rotation={UP} material={iron} />
      {/* Raised rim and the tread inside it */}
      <mesh position={[0, 0, 0.012]} material={rusty}>
        <torusGeometry args={[COVER - 0.035, 0.016, 8, 64]} />
      </mesh>
      <mesh position={[0, 0, 0.012]} material={rusty}>
        <torusGeometry args={[PATTERN + 0.03, 0.01, 8, 64]} />
      </mesh>
      {bars.map(({ at: [x, y], vertical }) => (
        <Box
          key={`${x},${y}`}
          size={vertical ? [CELL * 0.22, CELL * 0.8, 0.018] : [CELL * 0.8, CELL * 0.22, 0.018]}
          at={[x, y, 0.016]}
          material={rusty}
        />
      ))}
      {/* Pick holes */}
      {[-1, 1].map((dir) => (
        <mesh key={dir} position={[dir * (PATTERN + 0.065), 0, 0.0105]} material={hole}>
          <circleGeometry args={[0.018, 16]} />
        </mesh>
      ))}
    </group>
  );
}

/** «در چاه فاضلاب»: a cast-iron manhole cover in the asphalt, a ladder down and the light at the bottom. Seen from above, it turns to face you as it opens. */
export function Manhole() {
  return (
    <Tilt>
      <group scale={SCALE}>
        <group position={[0, 0, CENTER_Z]}>
          <Backlight radius={HOLE} at={[0, 0, -DEPTH]} />
          <mesh position={[0, 0, -DEPTH / 2]} rotation={UP} material={shaft}>
            <cylinderGeometry args={[HOLE, HOLE, DEPTH, 48, 1, true]} />
          </mesh>
          {/* Ladder rungs set into the top of the shaft */}
          {[-0.16, -0.38].map((z) => (
            <group key={z} position={[0, HOLE - 0.06, z]}>
              <Box size={[0.3, 0.025, 0.025]} material={rung} />
              <Box size={[0.025, 0.07, 0.025]} at={[-0.14, 0.035, 0]} material={rung} />
              <Box size={[0.025, 0.07, 0.025]} at={[0.14, 0.035, 0]} material={rung} />
            </group>
          ))}
          <mesh position={[0, 0, -0.05]} material={asphalt}>
            <extrudeGeometry args={[street, { depth: 0.05, bevelEnabled: false, curveSegments: 48 }]} />
          </mesh>
          <mesh position={[0, 0, -0.05]} material={iron}>
            <extrudeGeometry args={[seat, { depth: 0.055, bevelEnabled: false, curveSegments: 48 }]} />
          </mesh>
          {/* Sides of the block, hiding the shaft when seen from above */}
          {[-1, 1].map((dir) => (
            <group key={dir}>
              <Box
                size={[PATCH, 0.02, DEPTH]}
                at={[0, dir * (PATCH / 2 - 0.01), -0.05 - DEPTH / 2]}
                material={ground}
              />
              <Box
                size={[0.02, PATCH, DEPTH]}
                at={[dir * (PATCH / 2 - 0.01), 0, -0.05 - DEPTH / 2]}
                material={ground}
              />
            </group>
          ))}
          <Cover />
        </group>
      </group>
    </Tilt>
  );
}
