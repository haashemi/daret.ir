// Server-safe door catalog. The 3D models live in `components/doors`, keyed by the same slug.
// Doors marked `isNew` get a «جدید» label and always come first in the grid.
// `description` is a short catalog blurb shown quietly on the door's result page.
export const doors = [
  {
    slug: "chandler",
    name: "چندلر",
    isNew: true,
    description: "جویی داشت کمد تلویزیون می‌ساخت، اره یه‌کم منحرف شد. حالا بالاش باز می‌شه و پایینش نه.",
  },
  {
    slug: "downing",
    name: "خونه نخست‌وزیر",
    isNew: true,
    description: "مشکی براق، پلاک ۱۰، با کوبه‌ی کله‌شیری. درش همیشه همونه، ولی مستأجرش هر چند وقت یه بار عوض می‌شه.",
  },
  {
    slug: "boo",
    name: "اتاق بو",
    description: "سفید با گل‌های صورتی، روی ریل کارخونه‌ی جیغ. پشتش یه بچه خوابیده که از هیچ هیولایی نمی‌ترسه.",
  },
  {
    slug: "manhole",
    name: "چاه فاضلاب",
    description: "چدن ناب، وسط خیابون. هر شب ممکنه یکی بلندش کنه ببره، پس قبل از هر قدم یه نگاه بنداز.",
  },
  {
    slug: "toilet",
    name: "توالت فرنگی",
    description: "بحث قدیمی هر خونه: درش باید بالا باشه یا پایین؟ هیچ‌وقت به نتیجه نمی‌رسه.",
  },
  {
    slug: "cork",
    name: "چوب‌پنبه",
    description: "در بطری، از چوب‌پنبه‌ی طبیعی. با یه «پاق» باز می‌شه و دیگه هیچ‌وقت سر جاش برنمی‌گرده.",
  },
  {
    slug: "monica",
    name: "خونه مونیکا",
    description: "بنفش، با قاب زرد دور چشمی. پشتش همیشه شش نفر نشستن و دارن قهوه می‌خورن.",
  },
  {
    slug: "stable",
    name: "اصطبل",
    description: "پایینش تخته، بالاش میله، و روی ریل کنار می‌ره. اسبش جدا فروخته می‌شه.",
  },
  {
    slug: "water-bottle",
    name: "پیچی",
    description: "درش پیچیه: چند دور می‌چرخونیش تا دربیاد. آخرش هم یه جوری گم می‌شه که هیچ‌کس نمی‌فهمه کجا رفت.",
  },
  {
    slug: "walnut",
    name: "کلاسیک گردویی",
    description:
      "گردوی ناب، دستگیره‌ی برنجی و یه جیرجیر کوچیک که فقط ساعت سه صبح شنیده می‌شه. برای کسایی که هنوز به اصالت اعتقاد دارن.",
  },
  {
    slug: "white-panel",
    name: "سفید شش‌پنل",
    description: "سفید، شش‌پنل و بی‌ادعا. همون دری که تو هر خونه‌ی اجاره‌ای هست و صاحبخونه گفته رنگش نکنی.",
  },
  {
    slug: "security",
    name: "ضدسرقت",
    description:
      "همون در قهوه‌ای‌طلایی که هر ساختمون تهران داره. سه تا قفل، یه چشمی، و کلیدی که همیشه تو قفل گیر می‌کنه.",
  },
  {
    slug: "prison",
    name: "زندان",
    description: "نور از لای میله‌هاش رد می‌شه، تو نه. ملاقات‌ها پنجشنبه‌هاست.",
  },
  {
    slug: "restroom",
    name: "سرویس بهداشتی",
    description: "پایین و بالاش بازه که همه بفهمن کسی توشه. نشانگرش هم همیشه «خالی» رو نشون می‌ده، حتی وقتی نیست.",
  },
  {
    slug: "frosted-glass",
    name: "شیشه‌ای مات",
    description: "شیشه‌ی مات و دستگیره‌ی بلند آلومینیومی. هیچی معلوم نیست، ولی همه می‌فهمن تو جلسه داری چرت می‌زنی.",
  },
  {
    slug: "barn",
    name: "انباری",
    description: "دو لنگه‌ی قرمز با ضربدر سفید. مرغ و خروس جزو بسته نیستن.",
  },
  {
    slug: "persian",
    name: "سنتی با کوبه",
    description: "دو تا کوبه داره، یکی بم و یکی زیر، که صاحبخونه از صداش بفهمه کی پشت دره. حریم خصوصی، نسخه‌ی قاجاری.",
  },
  {
    slug: "vault",
    name: "گاوصندوق",
    description:
      "بیست سانت فولاد و یه فرمون که باید سه دور بچرخونیش. برای وقتی که دیگه به هیچ‌کس اعتماد نداری، حتی به خودت.",
  },
  {
    slug: "fridge",
    name: "یخچال",
    description: "هر بار بازش می‌کنی امیدواری یه چیز جدید پیدا کنی. پیدا نمی‌کنی، ولی چراغش همیشه روشنه.",
  },
  {
    slug: "elevator",
    name: "آسانسور",
    description: "استیل براق و دو لنگه که خودشون کنار می‌رن. دکمه رو هر چقدر هم بزنی، زودتر نمیاد.",
  },
  {
    slug: "shoji",
    name: "شوجی",
    description: "کاغذ و چوب، و نوری که آروم از پشتش رد می‌شه. لطفاً با انگشت سوراخش نکنید.",
  },
  {
    slug: "hobbit",
    name: "هابیتی",
    description: "گرد، سبز و یه‌کم کوتاه. موقع رد شدن سرتو بدزد. صبحونه‌ی دوم جزو قرارداد نیست.",
  },
  {
    slug: "closet",
    name: "کمد کرکره‌ای",
    description: "کرکره‌ای، که نور از لای پره‌هاش رد شه. بهترین جا برای قایم شدن تو فیلم‌های ترسناک.",
  },
  {
    slug: "container",
    name: "کانتینر",
    description: "فولاد موج‌دار با میله‌های قفل عمودی. از بندر رسیده و هنوز ترخیص نشده.",
  },
  {
    slug: "saloon",
    name: "کابویی",
    description: "دو لنگه‌ی نصفه که با یه هل باز می‌شن و تا چند ثانیه پشت سرت تاب می‌خورن. ورود با چکمه الزامیه.",
  },
  {
    slug: "dutch",
    name: "دوتکه",
    description: "از وسط دو تیکه‌ست. نصفه‌ی بالا رو باز کن، سلام کن، نصفه‌ی پایین رو بسته نگه دار.",
  },
  {
    slug: "revolving",
    name: "گردان",
    description: "چهار بال شیشه‌ای که دور خودشون می‌چرخن. هیچ‌کس نمی‌دونه کی باید بره تو، پس همه با هم می‌رن.",
  },
  {
    slug: "scifi",
    name: "فضایی",
    description: "بی‌صدا کنار می‌ره و یه «فیـــش» رضایت‌بخش تحویلت می‌ده. دستگیره نداره، چون آینده دستگیره لازم نداره.",
  },
  {
    slug: "phone-booth",
    name: "باجه تلفن",
    description: "باجه‌ی قرمز با کلی شیشه‌ی کوچیک. تلفنش سکه می‌خوره و دیگه هیچ‌کس سکه نداره.",
  },
  {
    slug: "pride",
    name: "پراید",
    description: "سفید براق، مثل نصف ماشین‌های خیابون. بستنش یه ضربه‌ی محکم می‌خواد و صداش تا سر کوچه می‌ره.",
  },
  {
    slug: "cat-flap",
    name: "گربه‌رو",
    description: "خود در باز نمی‌شه، فقط دریچه‌ی گربه‌ش. یعنی رسماً خونه مال گربه‌ست.",
  },
  {
    slug: "shutter",
    name: "کرکره مغازه",
    description: "کرکره‌ی موج‌دار مغازه که با سر و صدا بالا می‌ره. ساعت کاری: هر وقت حوصله باشه.",
  },
  {
    slug: "washing-machine",
    name: "لباسشویی",
    description: "دریچه‌ی گرد شیشه‌ای، به اندازه‌ی یه در. اون جوراب گمشده‌ت هم بالاخره پیدا شد، اون توئه.",
  },
  {
    slug: "cardboard",
    name: "کارتنی",
    description:
      "از کارتن اسباب‌کشی بریده شده، با چسب‌نواری سر هم شده و دستگیره‌ش با ماژیک کشیده شده. اقتصادی‌ترین انتخاب مجموعه.",
  },
  {
    slug: "paranoid",
    name: "ده‌قفله",
    description:
      "هفت تا قفل، سه تا زنجیر، دو تا قفل آویز و سه تا چشمی. باز کردنش ده دقیقه طول می‌کشه، یعنی داره کارشو درست انجام می‌ده.",
  },
  {
    slug: "gaming",
    name: "گیمینگ",
    description: "مشکی مات، با RGB روی همه‌چی. ده درصد سریع‌تر باز می‌شه، چون نور داره.",
  },
  {
    slug: "operating-room",
    name: "اتاق عمل",
    description: "دو لنگه‌ی هل‌دادنی با پنجره‌ی گرد، زیر چراغ «در حال عمل». همراه بیمار لطفاً پشت در منتظر بمونه.",
  },
  {
    slug: "bus",
    name: "اتوبوس",
    description: "دو لنگه‌ی تاشو که با یه «پیــس» باز می‌شن. فقط وقتی راننده بخواد، نه وقتی تو بخوای.",
  },
  {
    slug: "pixel",
    name: "پیکسلی",
    description: "بلوک به بلوک، با چهار تا پیکسل شیشه‌ای. شب‌ها حتماً ببندش، بیرون خبراییه.",
  },
  {
    slug: "chocolate",
    name: "شکلاتی",
    description:
      "نصفه از لفاف دراومده، یه گاز هم ازش زده شده و دستگیره‌ش یه سکه‌ی شکلاتیه. کسی که گاز زده هنوز پیدا نشده.",
  },
  {
    slug: "heaven",
    name: "بهشت",
    description: "مروارید و طلا، با بال و هاله، روی ابرها. صف ورودیش یه‌کم طولانیه.",
  },
  {
    slug: "hell",
    name: "جهنم",
    description: "آهن سوخته، شکاف‌های گدازه و یه کوبه‌ی جمجمه‌ای. هیچ‌وقت قفل نمی‌شه، چون لازم نیست.",
  },
  {
    slug: "boss",
    name: "اتاق رئیس",
    description: "چرم کاپیتونی با گل‌میخ و پلاک برنجی. پشتش همیشه «جلسه هستن»، بعداً تشریف بیارید.",
  },
  {
    slug: "nested",
    name: "تودرتو",
    description: "یه در، توی یه در، توی یه در، توی یه در. هر کدوم رو باز کنی، یه در دیگه پشتشه.",
  },
  {
    slug: "pot",
    name: "قابلمه",
    description: "درش رو یه‌کم برمی‌داری که ببینی برنج دم کشیده یا نه. مامان گفته بود برنداری.",
  },
  {
    slug: "castle",
    name: "قلعه",
    description: "پل متحرکی که با زنجیر پایین میاد. خندق جداگانه فروخته می‌شه.",
  },
  {
    slug: "bookshelf",
    name: "کتابخانه مخفی",
    description: "یه کتابخونه‌ی معمولی، تا وقتی که کتاب قرمز وسطی رو بکشی. بقیه‌ی کتاب‌ها رو هیچ‌کس نخونده.",
  },
  {
    slug: "airplane",
    name: "هواپیما",
    description: "در کابین هواپیما که اول بیرون میاد و بعد کنار می‌ره. لطفاً حین پرواز بازش نکنید.",
  },
  {
    slug: "cuckoo",
    name: "ساعت کوکو",
    description: "دریچه‌ی کوچیک بالای صفحه‌ی ساعت. هر ساعت یه پرنده میاد بیرون، داد می‌زنه و برمی‌گرده.",
  },
  {
    slug: "tent",
    name: "چادر مسافرتی",
    description: "زیپش همیشه یه جا گیر می‌کنه، و پشه‌ها همیشه زودتر از تو می‌رن تو.",
  },
] as const;

export type Door = (typeof doors)[number];
export type DoorSlug = Door["slug"];

export function isNewDoor(door: Door): boolean {
  return "isNew" in door && door.isNew;
}

export function findDoor(slug: string): Door | undefined {
  return doors.find((door) => door.slug === slug);
}

/** The door shut, as a 9:16 still of its grid cell. Generated by `scripts/door-images.ts`. */
export function doorStill(slug: DoorSlug): string {
  return `/doors/${slug}.jpg`;
}

/** The door's 1200x630 social card. Generated by `scripts/door-images.ts`. */
export function doorSocialImage(slug: DoorSlug): string {
  return `/social/${slug}.jpg`;
}

/** The `count` doors after `slug` in catalog order, wrapping around: the same neighbors on every build. */
export function nextDoors(slug: DoorSlug, count: number): Door[] {
  const start = doors.findIndex((door) => door.slug === slug);

  return Array.from({ length: Math.min(count, doors.length - 1) }, (_, i) => doors[(start + 1 + i) % doors.length]!);
}
