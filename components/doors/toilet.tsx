import type { Group } from "three";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { use, useRef } from "react";
import { DoubleSide, MeshStandardMaterial, Path, Shape } from "three";

import { Backlight, Cylinder, OpenContext, Tilt } from "@/components/three/parts";

const porcelain = new MeshStandardMaterial({ color: "#f5f5f3", roughness: 0.18, side: DoubleSide });
const seatPlastic = new MeshStandardMaterial({ color: "#fbfbfa", roughness: 0.35 });
const chrome = new MeshStandardMaterial({ color: "#cfd3d7", metalness: 1, roughness: 0.18 });

// Modeled at real size, upright: floor at y = 0, front toward +z, the bowl's opening centered on z = BOWL_Z.
const SCALE = 1.9;
const RIM_Y = 0.38;
const BOWL_Z = 0.04;
const OUTER: [number, number] = [0.19, 0.25];
const INNER: [number, number] = [0.12, 0.165];
const TANK_Z = -0.285;
const HINGE_Z = -0.18;
// Centers the model on the Tilt pivot.
const CENTER: [number, number, number] = [0, -0.4, 0.05];
const FLAT: [number, number, number] = [-Math.PI / 2, 0, 0];

function ellipse([rx, rz]: [number, number], hole?: [number, number]) {
  const shape = new Shape().absellipse(0, 0, rx, rz, 0, Math.PI * 2, false);
  if (hole) shape.holes.push(new Path().absellipse(0, 0, hole[0], hole[1], 0, Math.PI * 2, true));
  return shape;
}

const rim = ellipse(OUTER, INNER);
const seatRing = ellipse([0.185, 0.24], [0.115, 0.155]);
const lidShape = ellipse([0.185, 0.24]);
const flat = (depth: number) => ({
  depth,
  bevelEnabled: true,
  bevelSize: 0.008,
  bevelThickness: 0.008,
  curveSegments: 48,
});

/** The lid lifts from its hinge at the back, up against the tank. */
function Lid() {
  const ref = useRef<Group>(null);
  const open = use(OpenContext);

  useFrame(() => {
    // Eased out, so even the grid's slight hover lifts it enough to show the light.
    if (ref.current) ref.current.rotation.x = -1.45 * (1 - (1 - open.current) ** 3);
  });

  return (
    <group ref={ref} position={[0, RIM_Y + 0.03, HINGE_Z]}>
      <mesh position={[0, 0.008, BOWL_Z - HINGE_Z]} rotation={FLAT} material={seatPlastic}>
        <extrudeGeometry args={[lidShape, flat(0.012)]} />
      </mesh>
    </group>
  );
}

/** «در توالت فرنگی»: the lid of a close-coupled toilet, with the light down the bowl. Seen from above, it turns to face you as it opens. */
export function Toilet() {
  return (
    <Tilt>
      <group rotation={[Math.PI / 2, 0, 0]} scale={SCALE}>
        <group position={CENTER}>
          {/* The light where the water would be */}
          <group position={[0, 0.26, BOWL_Z]} rotation={FLAT} scale={[1, 1.38, 1]}>
            <Backlight radius={0.075} at={[0, 0, 0]} />
          </group>
          {/* Bowl: tapered outer shell, the funnel inside it and the flat rim joining them */}
          <mesh position={[0, RIM_Y - 0.1, BOWL_Z]} scale={[OUTER[0], 1, OUTER[1]]} material={porcelain}>
            <cylinderGeometry args={[1, 0.72, 0.2, 48, 1, true]} />
          </mesh>
          {/* Pedestal, flaring out a little at the floor */}
          <mesh position={[0, 0.09, BOWL_Z - 0.03]} scale={[OUTER[0], 1, OUTER[1]]} material={porcelain}>
            <cylinderGeometry args={[0.56, 0.66, 0.18, 48]} />
          </mesh>
          <mesh position={[0, RIM_Y - 0.09, BOWL_Z]} scale={[INNER[0], 1, INNER[1]]} material={porcelain}>
            <cylinderGeometry args={[1, 0.45, 0.18, 48, 1, true]} />
          </mesh>
          <mesh position={[0, RIM_Y - 0.02, BOWL_Z]} rotation={FLAT} material={porcelain}>
            <extrudeGeometry args={[rim, { depth: 0.012, bevelEnabled: false, curveSegments: 48 }]} />
          </mesh>
          {/* Back of the bowl under the tank */}
          <RoundedBox args={[0.24, RIM_Y, 0.2]} radius={0.04} position={[0, RIM_Y / 2, -0.22]} material={porcelain} />
          {/* Seat */}
          <mesh position={[0, RIM_Y + 0.004, BOWL_Z]} rotation={FLAT} material={seatPlastic}>
            <extrudeGeometry args={[seatRing, flat(0.01)]} />
          </mesh>
          {/* Cistern, its lid and the flush button */}
          <RoundedBox
            args={[0.38, 0.36, 0.17]}
            radius={0.03}
            position={[0, RIM_Y + 0.2, TANK_Z]}
            material={porcelain}
          />
          <RoundedBox
            args={[0.4, 0.035, 0.19]}
            radius={0.012}
            position={[0, RIM_Y + 0.39, TANK_Z]}
            material={porcelain}
          />
          <Cylinder radius={0.03} height={0.012} at={[0, RIM_Y + 0.41, TANK_Z]} material={chrome} />
          <Lid />
        </group>
      </group>
    </Tilt>
  );
}
