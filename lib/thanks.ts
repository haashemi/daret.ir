import type { DoorSlug } from "@/lib/doors";

export interface ThanksPost {
  platform: "telegram" | "x";
  /** A person on X, a channel on Telegram. */
  name: string;
  /** Without the `@`. */
  handle: string;
  /** The post's text, as posted. Line breaks are kept. Some posts are only a link. */
  text?: string;
  /** ISO date-time of the post (UTC). */
  date: string;
  /** The post itself. */
  url: string;
  /** Handles (without the `@`) the post replies to, shown as "in reply to" like the platform does. */
  replyingTo?: string[];
  /**
   * The daret.ir page the post's link preview shows (the home page, or a door's page), drawn from our own social
   * images. Only for posts where the platform shows a preview.
   */
  card?: "home" | DoorSlug;
  /** Optional context from us, shown under the post. */
  note?: string;
}

/** Oldest first. From X's search for `daret.ir`, leaving out our own tweets. */
export const thanksPosts: ThanksPost[] = [
  {
    platform: "x",
    name: "Bullshit Developer",
    handle: "itsrezaDev",
    date: "2026-11-10T17:39:45Z",
    url: "https://x.com/itsrezaDev/status/2120209812873154807",
    replyingTo: ["misstymemory"],
    card: "home",
    note: "اولین کسی بود که دَرِت رو توییت کرد. بقیه‌ی این لیست از همین توییت شروع شد.",
  },
  {
    platform: "x",
    name: "Sahand",
    handle: "deracooo",
    date: "2026-11-11T21:38:33Z",
    url: "https://x.com/deracooo/status/2120632295711268865",
    text: "اینو نمیدونم کی ساخته ولی برای پایان بندی یه دعوا خیلی کاربردیه",
    card: "home",
    note: "اصلی‌ترین توییتی که همه‌جا پخش شد همین بود. تشکر ویژه!",
  },
  {
    platform: "x",
    name: "جانکرت",
    handle: "chtnte",
    date: "2026-11-12T10:00:56Z",
    url: "https://x.com/chtnte/status/2120819122472722528",
    text: "یه سایت کاربردی پیدا کردم",
    card: "home",
  },
  {
    platform: "x",
    name: "اسکوات",
    handle: "mh_msv",
    date: "2026-11-12T10:56:49Z",
    url: "https://x.com/mh_msv/status/2120833186775384397",
    text: "دوستان اگر در بحث هاتون خواستید به کسی راهنمایی بیشتر کنید\nمیتونید با کمک این وبسایت بهش بگید درش رو خودش انتخاب کنه و خودش بذاره\n\ndaret.ir",
  },
  {
    platform: "x",
    name: "چِکایبا؛",
    handle: "chekayba",
    date: "2026-11-12T17:33:22Z",
    url: "https://x.com/chekayba/status/2120932979706835246",
    text: "ما این توییت رو سالها پیش زدیم و الان یکی لطف کرده ساختتش.\nمیری توش و درتو انتخاب میکنی:\n\ndaret.ir",
  },
  {
    platform: "x",
    name: "U know me?",
    handle: "Mlak1945",
    date: "2026-11-12T19:21:21Z",
    url: "https://x.com/Mlak1945/status/2120960157244866857",
    text: "برای تو که زیادی حرف میزنی :",
    card: "home",
  },
  {
    platform: "x",
    name: "•یِک‌تُرکِ‌کوچَک•",
    handle: "torkekochak",
    date: "2026-11-12T19:58:25Z",
    url: "https://x.com/torkekochak/status/2120969484806848804",
    text: "پلن همینه از این به بعد با هرکی حال نکنم به هر دلیلی میگم برو تو این سایت درتو انتخاب کن بذار",
    card: "home",
  },
  {
    platform: "x",
    name: "بی‌بی‌گــل",
    handle: "bibig0ll",
    date: "2026-11-13T00:44:40Z",
    url: "https://x.com/bibig0ll/status/2121041522170663203",
    text: "اینکه میتونی درتو بهشون پیشنهاد بدی >>>",
    card: "home",
  },
  {
    platform: "x",
    name: "|گربه سیاه پاره‌وقت|",
    handle: "borobiroonaziz",
    date: "2026-11-14T11:27:27Z",
    url: "https://x.com/borobiroonaziz/status/2121565672069083396",
    text: "Daret.ir\nدیشب دیدم در اصطبل، در پیچی و در چوب‌پنبه‌ای هم اضافه کرده. به سلیقه خودت انتخاب کن و درتو بذار.",
    card: "home",
  },
  {
    platform: "x",
    name: "Mahi",
    handle: "mahshidzyx",
    date: "2026-11-14T12:45:50Z",
    url: "https://x.com/mahshidzyx/status/2121585396207300726",
    text: "daret.ir از این به بعد برای هر دعوایی این رو سریع رو میکنم خلاق تر از جوان ایرانی نداریم",
    card: "home",
  },
  {
    platform: "x",
    name: "Msi",
    handle: "Masomelotfiii",
    date: "2026-11-18T12:56:54Z",
    url: "https://x.com/Masomelotfiii/status/2123037735007007016",
    text: "daret.ir\nبزن رو این لینک و در مورد علاقتو انتخاب کن و بذارش",
  },
];
