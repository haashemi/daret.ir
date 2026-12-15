import { ShuffleButton } from "@/components/door-picker";
import { HeroChat } from "@/components/hero-chat";
import { doors } from "@/lib/doors";

/** The home page's opening, switched by CSS alone: the grid's own title row on phones, the chat from `md` up. */
export function Hero() {
  return (
    <>
      <HeroTitleRow />
      <HeroChat />
    </>
  );
}

/** One line saying what to do, with the first doors right under it: it doubles as the head of `DoorGrid`. */
function HeroTitleRow() {
  return (
    <header className="mt-4 border-x border-t md:hidden">
      <div className="flex flex-col gap-4 px-5 py-8">
        <h1 className="text-[min(10.5vw,4rem)] leading-tight font-black">
          <span className="text-light">دَرِت</span> رو انتخاب کن
        </h1>
        <p className="text-[15px]/loose text-pretty text-muted-foreground">
          {doors.length.toLocaleString("fa-IR")} درِ دست‌ساز برای کسی که وقتشه درشو بذاره. یکی رو بردار، براش بفرست.
        </p>
      </div>
      <ShuffleButton className="h-13 w-full border-t" />
    </header>
  );
}
