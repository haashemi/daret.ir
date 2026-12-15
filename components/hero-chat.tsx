"use client";

import type { MouseEvent, ReactNode } from "react";

import { cn } from "cn";
import { ArrowDown, ArrowLeft, Play } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import Link from "next/link";
import { useLayoutEffect, useState, useSyncExternalStore, ViewTransition } from "react";

import type { DoorSlug } from "@/lib/doors";

import { DOOR_MORPH, DOOR_TRANSITION, doorMorphName, markDoorMorph } from "@/components/result-door";
import { doors, doorStill, findDoor } from "@/lib/doors";

const REPLIES = ["vault", "pride", "toilet", "cardboard", "hell"] as const satisfies readonly DoorSlug[];

type Rant = string | { voice: string; label: string };

// Three messages each, short enough for one line at `md`, so the hero is as tall whichever one shows.
const CHATS: readonly (readonly Rant[])[] = [
  [
    "ببین من از اول گفتم این کار جواب نمی‌ده",
    "حالا بذار کامل توضیح بدم",
    { voice: "۷:۴۲", label: "پیام صوتی، ۷ دقیقه و ۴۲ ثانیه" },
  ],
  [
    "ده سال پیش گفتم بیت‌کوین بخر",
    "الانم دیر نشده، گوش کن",
    { voice: "۱۱:۰۸", label: "پیام صوتی، ۱۱ دقیقه و ۸ ثانیه" },
  ],
  ["من بودم این ماشینو نمی‌خریدم", "یه پسرخاله دارم تو کار ماشینه", "بذار از اول برات تعریف کنم"],
  [
    "فیلمه رو دیدی؟ آخرش همه می‌میرن",
    "البته کتابش خیلی بهتره",
    { voice: "۹:۱۵", label: "پیام صوتی، ۹ دقیقه و ۱۵ ثانیه" },
  ],
  ["من روزی چهار ساعت می‌خوابم", "پنج صبح هم دوش آب یخ", "بیا برنامه‌مو برات بفرستم"],
  [
    "نه ببین، تو اصلاً متوجه نیستی",
    "یه بار دیگه از اول می‌گم",
    { voice: "۱۴:۳۳", label: "پیام صوتی، ۱۴ دقیقه و ۳۳ ثانیه" },
  ],
];

// A random chat per page load. Only read on the client, so the server and hydration agree on the first one; messages
// start out invisible, so the swap isn't seen.
let drawn: number | undefined;
const subscribe = () => () => undefined;
const getChat = () => (drawn ??= Math.floor(Math.random() * CHATS.length));
const getFirstChat = () => 0;

// Bar heights of a voice message, in percent.
const WAVE = [30, 55, 80, 45, 95, 60, 35, 75, 100, 50, 70, 40, 85, 60, 30, 65, 90, 45, 55, 75, 35, 60, 40, 25];

/**
 * Shows what a door is for: someone won't stop talking, and the door you pick is your answer to them. Its doors are
 * stills, and the one sent flies to its page like a grid cell's does (`DoorPicker`).
 */
export function HeroChat() {
  const chat = useSyncExternalStore(subscribe, getChat, getFirstChat);
  const [slug, setSlug] = useState<DoorSlug>("vault");
  const [picked, setPicked] = useState(false);
  // Kept out of `DoorPicker`: the same door's grid cell would take the same view transition name.
  const [chosen, setChosen] = useState(false);

  // Next keeps this page mounted but hidden after navigating away.
  useLayoutEffect(() => () => setChosen(false), []);

  function choose(event: MouseEvent) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setChosen(true);
    markDoorMorph();
  }

  return (
    <MotionConfig reducedMotion="user">
      <header className="mt-6 hidden border md:grid md:grid-cols-[1.2fr_1fr]">
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-1 flex-col justify-center gap-4 px-11 py-12">
            <h1 className="text-4xl/tight font-black text-balance xl:text-6xl/tight">
              یکی زیادی حرف می‌زنه؟ <span className="text-light">دَرِش</span> رو براش بفرست.
            </h1>
            <p className="max-w-[46ch] text-lg/loose text-pretty text-muted-foreground">
              یه در انتخاب کن و بفرست تا محترمانه بره درشو بذاره.
            </p>
          </div>

          <div role="group" aria-label="جوابت رو انتخاب کن" className="grid grid-cols-5 border-y">
            {REPLIES.map((reply) => (
              <button
                key={reply}
                type="button"
                aria-pressed={reply === slug}
                aria-label={`در ${findDoor(reply)?.name}`}
                onClick={() => {
                  setSlug(reply);
                  setPicked(true);
                }}
                className="group relative p-3 -outline-offset-2 outline-light transition-colors duration-200 not-first:border-s hover:bg-light/8 focus-visible:outline-2 aria-pressed:bg-light/12"
              >
                {/* Lazy, like the sent door's, so phones (where the chat is hidden) never fetch them. */}
                <img
                  src={doorStill(reply)}
                  alt=""
                  width={450}
                  height={800}
                  loading="lazy"
                  className="mx-auto aspect-9/16 max-h-40 w-auto mix-blend-lighten transition-transform duration-200 ease-snappy group-active:scale-97"
                />
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-light opacity-0 group-aria-pressed:opacity-100"
                />
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2">
            <Link
              href={`/door/${slug}`}
              transitionTypes={[DOOR_TRANSITION]}
              onClick={choose}
              className="group flex h-14 items-center justify-center gap-2 bg-light font-black text-background -outline-offset-4 outline-background transition-colors duration-200 hover:bg-[color-mix(in_oklab,var(--light),white_30%)] focus-visible:outline-2"
            >
              همین رو می‌خوام
              <ArrowLeft
                aria-hidden
                className="size-4 transition-transform duration-200 ease-snappy group-hover:-translate-x-1"
              />
            </Link>
            <a
              href="#doors-title"
              className="flex h-14 items-center justify-center gap-2 font-medium text-muted-foreground -outline-offset-2 outline-light transition-colors duration-200 hover:bg-light/8 hover:text-foreground focus-visible:outline-2"
            >
              هر {doors.length.toLocaleString("fa-IR")} تا در
              <ArrowDown aria-hidden className="size-4" />
            </a>
          </div>
        </div>

        <div className="flex flex-col border-s">
          <div className="flex items-baseline justify-between gap-4 border-b px-5 py-3.5">
            <span className="text-sm font-bold">یه یاروی پرحرف</span>
            <span className="text-xs text-muted-foreground">در حال نوشتن…</span>
          </div>
          <div className="flex flex-1 flex-col justify-end gap-2 p-5">
            {CHATS[chat]?.map((rant, index) => (
              <Message key={typeof rant === "string" ? rant : rant.voice} delay={0.1 + index * 0.2}>
                {typeof rant === "string" ? <p className="px-3.5 py-2">{rant}</p> : <Voice {...rant} />}
              </Message>
            ))}
            {/* Remounted per door, so each pick is sent again. */}
            <Message key={slug} mine delay={picked ? 0 : 0.9}>
              <div className="flex flex-col p-1">
                <div className="grid w-52 place-items-center bg-background py-1">
                  <ViewTransition name={chosen ? doorMorphName(slug) : undefined} share={DOOR_MORPH} default="none">
                    <img
                      src={doorStill(slug)}
                      alt=""
                      width={450}
                      height={800}
                      loading="lazy"
                      className="aspect-9/16 h-56 w-auto"
                    />
                  </ViewTransition>
                </div>
                <p className="px-2.5 pt-2 pb-1.5">
                  <span className="block text-xs">در {findDoor(slug)?.name}</span>
                  <span className="block text-base font-black">حالا برو درتو بذار</span>
                </p>
              </div>
            </Message>
          </div>
        </div>
      </header>
    </MotionConfig>
  );
}

/** A message popping out of its sender's corner. Theirs sit on the left, yours on the right, as messengers do. */
function Message({ mine = false, delay, children }: { mine?: boolean; delay: number; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1], delay }}
      className={cn(
        "max-w-[90%] text-sm/relaxed",
        mine ? "origin-bottom-right self-start bg-light text-background" : "origin-bottom-left self-end bg-secondary",
      )}
    >
      {children}
    </motion.div>
  );
}

/** A voice message, as a picture of one: it doesn't play. As tall as a line of text. */
function Voice({ voice, label }: { voice: string; label: string }) {
  return (
    <div role="img" aria-label={label} className="flex h-[calc(1lh+1rem)] items-center gap-3 px-3.5">
      <Play aria-hidden className="size-4 shrink-0 fill-current" />
      <span aria-hidden className="flex h-5 items-center gap-0.5">
        {WAVE.map((height, index) => (
          // eslint-disable-next-line @eslint-react/no-array-index-key -- a fixed drawing.
          <span key={index} className="w-0.5 bg-muted-foreground" style={{ height: `${height}%` }} />
        ))}
      </span>
      <span aria-hidden className="text-xs text-muted-foreground tabular-nums">
        {voice}
      </span>
    </div>
  );
}
