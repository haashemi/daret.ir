# Doors

Catalog: `lib/doors.ts` (server-safe `{ slug, name, isNew?, description }[]`; grid order is shuffled per page load in `door-picker.tsx`, `name` is shown as «در {name}», `description` is a one- or two-sentence joke blurb in the site's colloquial Persian, shown quietly on the result page). Doors with `isNew: true` get a «جدید» badge and always sort before the rest; list them first in the catalog too, and drop the flag once they're no longer new.
Models: `components/doors/<slug>.tsx`, registered by slug in `components/doors/index.ts` (`Record<DoorSlug, ComponentType>`, so a missing model is a type error).

## Adding a door

1. Add `{ slug, name, description }` to `lib/doors.ts`.
2. Create `components/doors/<slug>.tsx` exporting a component with no props.
3. Register it in `components/doors/index.ts`.
4. With `pnpm dev` running, `node scripts/door-images.ts <slug>` to capture its still and social card (`public/doors/`, `public/social/`). Without them the cell shows a broken image until the 3D door draws.
5. Any count works: `SuggestCell` in `components/door-picker.tsx` fills whatever columns are left in the last row, or a full row when it is full.

## Coordinates and framing

- Meters. Standard opening `W = 0.9` x `H = 2.05`, centered on the origin: floor at `y = -H / 2`, front of a closed leaf near `z = 0`, viewer at `+z`.
- Views are 9:16. At the default camera distance the visible area at `z = 0` is about 1.55 wide by 2.75 tall; keep everything within `|x| < 0.75`, `y < 1.35`.
- Taller/shorter doors shift their group so they still stand on the floor (see `persian.tsx`, `fridge.tsx`, `hobbit.tsx`).

## Parts (`components/three/parts.tsx`)

| Part                        | Use                                                                                                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Box`, `Cylinder`, `Sphere` | Mesh + geometry with a shared `material`. `Cylinder` is upright; `rotation={[Math.PI / 2, 0, 0]}` faces the viewer.                                                 |
| `Frame`                     | Two jambs and a head around a `width` x `height` opening.                                                                                                           |
| `Hinge`                     | Swings children **toward the viewer** by `angle * open`. Left hinge: leaf extends to `+x`; `side="right"`: to `-x`.                                                 |
| `Slide`                     | Moves children by `by * open` (elevator, shoji).                                                                                                                    |
| `Tilt`                      | Seen from 45° above while closed, turns to face the viewer as it opens. For things built facing `+z` around the origin (`pot.tsx`, `cork.tsx`, `water-bottle.tsx`). |
| `Backlight`                 | The light filling the opening (`width`/`height`, or `radius` for round doors).                                                                                      |
| `OpenContext`               | Read `use(OpenContext).current` in `useFrame` for custom motion (vault wheel, cat flap, shutter, revolving).                                                        |

Conventions:

- Materials are module-level `new MeshStandardMaterial(...)` constants, shared across every view of that door.
- Leaves swing outward so they never pass through the `Backlight` right behind the opening. Every door needs a `Backlight` sized to its opening, or the light shows around the frame.
- A leaf that opens into the room instead (`chandler.tsx`: negative `Hinge` angle) swings through where the light sits, so it draws its own light first (`renderOrder={-1}`) and without depth (`depthWrite: false`). Keep the angle under 90° or the leaf shows past the frame.
- Typical leaf: `<Hinge at={[-W / 2, 0, 0.03]}>` with the leaf box at `[W / 2, 0, -0.025]`, sized `[W - 0.01, H - 0.01, 0.045]`. Details sit on the front face at `z ≈ 0..0.05`.
- Double doors use two `Hinge`s and a local `Leaf({ dir })` (`barn.tsx`, `persian.tsx`, `container.tsx`).
- `Hinge`s nest: a bi-fold is a `Hinge` holding a panel and a second `Hinge` at twice the angle on the other side (`bus.tsx`); `nested.tsx` puts doors in doors.
- Open amounts: grid `0`, hover/focus `0.2`, result page `0` (shut, left for its owner to put in).
