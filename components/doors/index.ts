import type { ComponentType } from "react";

import type { DoorSlug } from "@/lib/doors";

import { Airplane } from "./airplane";
import { Barn } from "./barn";
import { Bookshelf } from "./bookshelf";
import { Boo } from "./boo";
import { Boss } from "./boss";
import { Bus } from "./bus";
import { Cardboard } from "./cardboard";
import { Castle } from "./castle";
import { CatFlap } from "./cat-flap";
import { Chandler } from "./chandler";
import { Chocolate } from "./chocolate";
import { Closet } from "./closet";
import { Container } from "./container";
import { Cork } from "./cork";
import { Cuckoo } from "./cuckoo";
import { Downing } from "./downing";
import { Dutch } from "./dutch";
import { Elevator } from "./elevator";
import { Fridge } from "./fridge";
import { FrostedGlass } from "./frosted-glass";
import { Gaming } from "./gaming";
import { Heaven } from "./heaven";
import { Hell } from "./hell";
import { Hobbit } from "./hobbit";
import { Manhole } from "./manhole";
import { Monica } from "./monica";
import { Nested } from "./nested";
import { OperatingRoom } from "./operating-room";
import { Paranoid } from "./paranoid";
import { Persian } from "./persian";
import { PhoneBooth } from "./phone-booth";
import { Pixel } from "./pixel";
import { Pot } from "./pot";
import { Pride } from "./pride";
import { Prison } from "./prison";
import { Restroom } from "./restroom";
import { Revolving } from "./revolving";
import { Saloon } from "./saloon";
import { Scifi } from "./scifi";
import { Security } from "./security";
import { Shoji } from "./shoji";
import { Shutter } from "./shutter";
import { Stable } from "./stable";
import { Tent } from "./tent";
import { Toilet } from "./toilet";
import { Vault } from "./vault";
import { Walnut } from "./walnut";
import { WashingMachine } from "./washing-machine";
import { WaterBottle } from "./water-bottle";
import { WhitePanel } from "./white-panel";

export const models: Record<DoorSlug, ComponentType> = {
  chandler: Chandler,
  downing: Downing,
  boo: Boo,
  manhole: Manhole,
  toilet: Toilet,
  cork: Cork,
  monica: Monica,
  stable: Stable,
  "water-bottle": WaterBottle,
  walnut: Walnut,
  "white-panel": WhitePanel,
  security: Security,
  prison: Prison,
  restroom: Restroom,
  "frosted-glass": FrostedGlass,
  barn: Barn,
  persian: Persian,
  vault: Vault,
  fridge: Fridge,
  elevator: Elevator,
  shoji: Shoji,
  hobbit: Hobbit,
  closet: Closet,
  container: Container,
  saloon: Saloon,
  dutch: Dutch,
  revolving: Revolving,
  scifi: Scifi,
  "phone-booth": PhoneBooth,
  pride: Pride,
  "cat-flap": CatFlap,
  shutter: Shutter,
  "washing-machine": WashingMachine,
  cardboard: Cardboard,
  paranoid: Paranoid,
  gaming: Gaming,
  "operating-room": OperatingRoom,
  bus: Bus,
  pixel: Pixel,
  chocolate: Chocolate,
  heaven: Heaven,
  hell: Hell,
  boss: Boss,
  nested: Nested,
  pot: Pot,
  castle: Castle,
  bookshelf: Bookshelf,
  airplane: Airplane,
  cuckoo: Cuckoo,
  tent: Tent,
};
