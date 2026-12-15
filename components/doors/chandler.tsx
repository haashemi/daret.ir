import { MeshBasicMaterial, MeshStandardMaterial, Path, Shape } from "three";

import type { Vec3 } from "@/components/three/parts";

import { Box, Cylinder, Frame, H, Hinge, LIGHT_COLOR, Sphere, W } from "@/components/three/parts";

// The guys' apartment: everything in the same tired, warm grey paint.
const paint = new MeshStandardMaterial({ color: "#aaa297", roughness: 0.6 });
const panel = new MeshStandardMaterial({ color: "#a29a8f", roughness: 0.65 });
const shade = new MeshStandardMaterial({ color: "#5d574f", roughness: 0.8 });
const casing = new MeshStandardMaterial({ color: "#b5ada1", roughness: 0.55 });
const casingShade = new MeshStandardMaterial({ color: "#8d867b", roughness: 0.6 });
const rawWood = new MeshStandardMaterial({ color: "#d9b27c", roughness: 0.9 });
const brass = new MeshStandardMaterial({ color: "#c7ad78", metalness: 0.85, roughness: 0.3 });
const keyhole = new MeshStandardMaterial({ color: "#2a2622", roughness: 0.6 });
// This door opens into the room, through where the light sits. Drawn first and without depth, the light stays behind it.
const light = new MeshBasicMaterial({ color: LIGHT_COLOR, toneMapped: false, depthWrite: false });

const FACING: Vec3 = [Math.PI / 2, 0, 0];

// Half the leaf's width and height, its thickness, and the stiles at its sides.
const X = W / 2 - 0.005;
const Y = H / 2 - 0.005;
const THICK = 0.045;
const STILE = 0.085;
const PANEL_X = X - STILE;
const BEVEL = 0.012;
const PANEL_Z = 0.022;

// Five wide panels, one above the other. Joey's cut goes through the fourth.
const PANEL_H = 0.255;
const panelTops = [0.96, 0.6, 0.24, -0.12, -0.48];
const CUT_PANEL_TOP = -0.12;
const CUT_PANEL_BOTTOM = CUT_PANEL_TOP - PANEL_H;

// The cut itself: freehand, so it climbs toward the hinges.
const SLOPE = 0.085;
const KERF = 0.016;
const cutAt = (x: number) => -0.2 + SLOPE * x;

function panelHole(top: number) {
  return new Path()
    .moveTo(-PANEL_X, top)
    .lineTo(PANEL_X, top)
    .lineTo(PANEL_X, top - PANEL_H)
    .lineTo(-PANEL_X, top - PANEL_H)
    .closePath();
}

/** Stiles and rails of one half: `dir` 1 is everything above the cut, -1 everything below it. */
function halfShape(dir: -1 | 1) {
  const edge = (at: number) => cutAt(at) + (dir * KERF) / 2;
  const notch = dir === 1 ? CUT_PANEL_TOP : CUT_PANEL_BOTTOM;
  // Walked the same way around for both halves: the bevel needs the outline to run opposite to its holes.
  const x = dir * X;
  const panelX = dir * PANEL_X;
  const shape = new Shape()
    .moveTo(-x, edge(-x))
    .lineTo(-panelX, edge(-panelX))
    .lineTo(-panelX, notch)
    .lineTo(panelX, notch)
    .lineTo(panelX, edge(panelX))
    .lineTo(x, edge(x))
    .lineTo(x, dir * Y)
    .lineTo(-x, dir * Y)
    .closePath();
  shape.holes = panelTops
    .filter((top) => (dir === 1 ? top > CUT_PANEL_TOP : top < CUT_PANEL_BOTTOM))
    .map((top) => panelHole(top));

  return shape;
}

/** The thinner sheet behind the stiles and rails that shows as the panels. */
function sheetShape(dir: -1 | 1) {
  const edge = (x: number) => cutAt(x) + (dir * KERF) / 2;

  return new Shape()
    .moveTo(-PANEL_X - 0.02, edge(-PANEL_X - 0.02))
    .lineTo(PANEL_X + 0.02, edge(PANEL_X + 0.02))
    .lineTo(PANEL_X + 0.02, dir * (Y - 0.03))
    .lineTo(-PANEL_X - 0.02, dir * (Y - 0.03))
    .closePath();
}

const halves = {
  top: { dir: 1, frame: halfShape(1), sheet: sheetShape(1), tops: panelTops.slice(0, 4) },
  bottom: { dir: -1, frame: halfShape(-1), sheet: sheetShape(-1), tops: panelTops.slice(4) },
} as const;

// Beveled inward, so the edges of the panels catch the light like the real moldings.
const frameExtrude = {
  depth: THICK - BEVEL * 2,
  bevelThickness: BEVEL,
  bevelSize: BEVEL,
  bevelOffset: -BEVEL,
  bevelSegments: 1,
};
const sheetExtrude = { depth: PANEL_Z - 0.01, bevelEnabled: false };

// Bare wood where the saw went: [x center, width, thickness, z] for the two stiles and the panel between them.
const bare: [number, number, number, number][] = [
  [-X + STILE / 2, STILE, THICK - 0.004, THICK / 2],
  [X - STILE / 2, STILE, THICK - 0.004, THICK / 2],
  [0, PANEL_X * 2, PANEL_Z - 0.01, PANEL_Z / 2 + 0.005],
];

/** One half of the sawn leaf, centered on the opening, its back at `z = 0`. */
function Half({ part }: { part: keyof typeof halves }) {
  const { dir, frame, sheet, tops } = halves[part];

  return (
    <>
      <mesh position={[0, 0, BEVEL]} material={paint}>
        <extrudeGeometry args={[frame, frameExtrude]} />
      </mesh>
      <mesh position={[0, 0, 0.01]} material={panel}>
        <extrudeGeometry args={[sheet, sheetExtrude]} />
      </mesh>
      {/* The shadow each rail throws on the panel under it */}
      {tops.map((top) => (
        <Box key={top} size={[PANEL_X * 2, 0.009, 0.002]} at={[0, top - 0.0045, PANEL_Z]} material={shade} />
      ))}
      {bare.map(([x, width, thick, z]) => (
        <Box
          key={x}
          size={[width, 0.004, thick]}
          at={[x, cutAt(x) + dir * (KERF / 2 - 0.001), z]}
          rotation={[0, 0, Math.atan(SLOPE)]}
          material={rawWood}
        />
      ))}
    </>
  );
}

/** The wide molded casing: a raised outer band, a bead, the stops the leaf closes against and a cap on the head. */
function Casing() {
  return (
    <>
      <Frame material={casing} size={0.12} />
      {[-1, 1].map((dir) => (
        <group key={dir}>
          <Box size={[0.03, H + 0.12, 0.03]} at={[dir * (W / 2 + 0.105), 0.06, 0.112]} material={casing} />
          <Box size={[0.008, H + 0.09, 0.004]} at={[dir * (W / 2 + 0.084), 0.045, 0.101]} material={casingShade} />
          <Box size={[0.008, H + 0.03, 0.004]} at={[dir * (W / 2 + 0.026), 0.015, 0.101]} material={casingShade} />
          <Box size={[0.014, H, 0.03]} at={[dir * (W / 2 - 0.007), 0, 0.02]} material={casing} />
        </group>
      ))}
      <Box size={[W + 0.06, 0.008, 0.004]} at={[0, H / 2 + 0.026, 0.101]} material={casingShade} />
      <Box size={[W, 0.014, 0.03]} at={[0, H / 2 - 0.007, 0.02]} material={casing} />
      <Box size={[W + 0.28, 0.03, 0.25]} at={[0, H / 2 + 0.135, 0.02]} material={casing} />
      <Box size={[W + 0.25, 0.02, 0.23]} at={[0, H / 2 + 0.11, 0.01]} material={casingShade} />
    </>
  );
}

/**
 * Chandler's bedroom door after Joey sawed it in two: a five-panel door with a crooked cut under the knob. Only the top
 * half opens, into the room; the bottom half stays shut.
 */
export function Chandler() {
  return (
    <>
      <mesh position={[0, 0, -0.08]} renderOrder={-1} material={light}>
        <planeGeometry args={[W, H]} />
      </mesh>
      <Casing />
      <group position={[0, 0, -THICK]}>
        <Half part="bottom" />
      </group>
      <Hinge at={[W / 2, 0, -THICK]} side="right" angle={-1.5}>
        <group position={[-W / 2, 0, 0]}>
          <Half part="top" />
          {/* Knob on its long plate, just above the cut */}
          <group position={[-X + 0.052, 0, THICK]}>
            <Box size={[0.042, 0.17, 0.006]} at={[0, -0.095, 0.003]} material={brass} />
            <Cylinder radius={0.005} height={0.004} at={[0, -0.135, 0.006]} rotation={FACING} material={keyhole} />
            <Box size={[0.005, 0.018, 0.004]} at={[0, -0.145, 0.006]} material={keyhole} />
            <Cylinder radius={0.012} height={0.04} at={[0, -0.05, 0.02]} rotation={FACING} material={brass} />
            <Sphere radius={0.03} at={[0, -0.05, 0.055]} material={brass} />
          </group>
        </group>
      </Hinge>
    </>
  );
}
