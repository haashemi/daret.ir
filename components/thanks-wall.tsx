import { Tabs } from "@base-ui/react/tabs";
import { ArrowUpLeft } from "lucide-react";
import { Fragment } from "react";
import { FaTelegram, FaXTwitter } from "react-icons/fa6";

import type { ThanksPost } from "@/lib/thanks";

import { MasonryList } from "@/components/masonry-list";
import { config } from "@/lib/config";
import { doorSocialImage, findDoor } from "@/lib/doors";
import { thanksPosts } from "@/lib/thanks";

const platforms = {
  x: { name: "ایکس", Icon: FaXTwitter },
  telegram: { name: "تلگرام", Icon: FaTelegram },
};

/** One tab per platform, each with its own posts in the list's order. */
const tabs = (["x", "telegram"] as const).map((platform) => ({
  platform,
  posts: thanksPosts.filter((post) => post.platform === platform),
}));

/**
 * The thank-you page: the result page's hairline frame, the posts that shared daret.ir in one tab per platform, each a
 * two-column grid of hairline cells, and a closing thanks to everyone not on the list.
 */
export function ThanksWall() {
  return (
    <section className="py-10">
      <div className="border [&>*+*]:border-t">
        <div className="px-7 py-4.5 text-sm text-muted-foreground md:px-11">از طرف دَرِت</div>
        <header className="flex flex-col gap-4 px-7 py-14 md:px-11">
          <h1 className="text-4xl/tight font-extrabold md:text-5xl/tight">دمتون گرم!</h1>
          <p className="text-[1.75rem]/tight font-black text-light text-glow md:text-4xl/tight">
            درِ ما همیشه به روتون بازه
          </p>
          <p className="text-[13px]/loose text-muted-foreground/70">این‌ها کسایی‌ان که دَرِت رو به بقیه نشون دادن.</p>
        </header>
        <Tabs.Root defaultValue="x" className="[&>*+*]:border-t">
          <Tabs.List className="grid grid-cols-2 [&>*+*]:border-s">
            {tabs.map(({ platform, posts }) => {
              const { name, Icon } = platforms[platform];
              return (
                <Tabs.Tab
                  key={platform}
                  value={platform}
                  className="relative flex h-15 items-center justify-center gap-2.5 text-sm text-muted-foreground -outline-offset-2 outline-light transition-colors duration-200 ease-out after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-right after:scale-x-0 after:bg-light after:transition-transform after:duration-200 after:ease-snappy hover:bg-light/4 hover:text-foreground focus-visible:outline-2 motion-reduce:after:transition-none data-active:text-foreground data-active:after:scale-x-100"
                >
                  <Icon aria-hidden className="size-3.5" />
                  {name}
                  <span className="text-xs text-muted-foreground/70 tabular-nums">
                    {posts.length > 0 ? posts.length.toLocaleString("fa-IR") : "در حال جمع‌آوری"}
                  </span>
                </Tabs.Tab>
              );
            })}
          </Tabs.List>
          {/* Kept mounted, so every post is in the page's HTML whichever tab is open. */}
          {tabs.map(({ platform, posts }) => (
            <Tabs.Panel key={platform} value={platform} keepMounted className="overflow-hidden outline-none">
              {posts.length > 0 ? (
                // Masonry in reading order: 01 02 across, then 03 04. A hairline under every post and one between the
                // columns; the list hangs 1px past the clipping panel, so the line under the longer column's last
                // post doesn't double the frame's.
                <MasonryList className="relative -mb-px md:grid-cols-2 md:before:absolute md:before:inset-y-0 md:before:inset-s-1/2 md:before:w-px md:before:bg-border">
                  {posts.map((post, index) => (
                    <li key={post.url} className="border-b">
                      <Post post={post} index={index} />
                    </li>
                  ))}
                </MasonryList>
              ) : (
                // Still being gathered: say so, and ask the people who shared it to tell us.
                <div className="flex flex-col items-center gap-4 px-7 py-16 text-center md:px-11">
                  <span className="flex items-center gap-2 text-xs font-bold text-light">
                    <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-light" />
                    در حال جمع‌آوری
                  </span>
                  <p className="text-xl font-black text-balance md:text-2xl">
                    داریم پست‌های {platforms[platform].name} رو جمع می‌کنیم
                  </p>
                  <p className="max-w-[44ch] text-sm/loose text-pretty text-muted-foreground">
                    اگه توی کانال یا گروهت دَرِت رو معرفی کردی، <ContactLink /> تا زودتر این‌جا بیاریمش.
                  </p>
                </div>
              )}
            </Tabs.Panel>
          ))}
        </Tabs.Root>
        <div className="flex flex-col gap-3 bg-light/4 px-7 py-10 md:px-11">
          <p className="font-black text-light">و یه تشکر ویژه</p>
          <p className="max-w-[60ch] text-sm/loose text-pretty text-muted-foreground">
            از همه‌ی کسایی که بی‌نام و نشون دَرِت رو دست‌به‌دست کردن، و از اونایی که یادمون رفت اسمشون رو این‌جا بیاریم.
            اگه تو هم یکی از اونایی، <ContactLink /> تا اسمت رو اضافه کنیم.
          </p>
        </div>
      </div>
    </section>
  );
}

function ContactLink() {
  return (
    <a
      href="https://t.me/HaashemiDev"
      target="_blank"
      rel="noreferrer noopener"
      className="text-foreground underline decoration-foreground/25 underline-offset-4 transition-[text-decoration-color] hover:decoration-light"
    >
      بهمون بگو
    </a>
  );
}

function Post({ post, index }: { post: ThanksPost; index: number }) {
  const platform = platforms[post.platform];

  return (
    <a
      href={post.url}
      target="_blank"
      rel="noreferrer noopener"
      className="group relative flex flex-col gap-4 p-7 -outline-offset-2 outline-light transition-colors duration-200 ease-out hover:bg-light/4 focus-visible:bg-light/4 focus-visible:outline-2 md:px-11"
    >
      <span className="absolute inset-e-7 top-7 text-xs text-muted-foreground tabular-nums md:inset-e-11">
        {(index + 1).toLocaleString("fa-IR", { minimumIntegerDigits: 2 })}
      </span>
      <div className="flex items-center gap-3 pe-10">
        {/* A placeholder for the profile picture: the name's first letter. */}
        <span
          aria-hidden
          className="grid size-11 shrink-0 place-items-center rounded-full bg-foreground/8 font-extrabold text-muted-foreground ring-1 ring-border ring-inset"
        >
          {/* Names can open with decoration (•, |, ▪︎): the first real letter, else the handle's. */}
          {/\p{L}/u.exec(post.name)?.[0] ?? post.handle.charAt(0)}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate font-bold">{post.name}</span>
          <span dir="ltr" className="truncate text-end text-[13px] text-muted-foreground">
            @{post.handle}
          </span>
        </div>
        <platform.Icon aria-label={platform.name} className="size-4 shrink-0 text-muted-foreground" />
      </div>
      {post.replyingTo && (
        <p className="-mb-2 text-[13px] text-muted-foreground">
          در پاسخ به{" "}
          {post.replyingTo.map((handle, i) => (
            <Fragment key={handle}>
              {i > 0 && " و "}
              <bdi dir="ltr" className="text-foreground/70">
                @{handle}
              </bdi>
            </Fragment>
          ))}
        </p>
      )}
      {post.text && (
        <p dir="auto" className="max-w-[60ch] text-[17px]/loose text-pretty whitespace-pre-line text-foreground/90">
          {post.text}
        </p>
      )}
      {post.card && <LinkCard card={post.card} />}
      {post.note && (
        <div className="flex max-w-[60ch] flex-col gap-1.5 border border-dashed border-light/25 bg-light/4 px-4 py-3.5">
          <span className="text-xs font-bold text-light">حرف سازنده</span>
          <p className="text-sm/loose text-pretty whitespace-pre-line text-muted-foreground">{post.note}</p>
        </div>
      )}
      <div className="mt-auto flex items-center justify-between gap-4 text-xs text-muted-foreground/70">
        <time dateTime={post.date}>
          {new Date(post.date).toLocaleDateString("fa-IR", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "Asia/Tehran",
          })}
        </time>
        <span className="flex items-center gap-1.5 text-muted-foreground transition-colors duration-200 ease-out group-hover:text-light group-focus-visible:text-light">
          دیدن در {platform.name}
          <ArrowUpLeft
            aria-hidden
            strokeWidth={1.75}
            className="size-3.5 transition-transform duration-200 ease-snappy motion-safe:group-hover:-translate-0.5 motion-safe:group-focus-visible:-translate-0.5"
          />
        </span>
      </div>
    </a>
  );
}

/** The post's link preview, as the platform shows it: the linked page's social image under its title. */
function LinkCard({ card }: { card: NonNullable<ThanksPost["card"]> }) {
  const door = card === "home" ? undefined : findDoor(card);
  const title = door ? `در ${door.name}` : config.appName;
  const path = door ? `daret.ir/door/${door.slug}` : "daret.ir";

  return (
    <figure className="max-w-[60ch] overflow-hidden border">
      <img
        src={door ? doorSocialImage(door.slug) : "/opengraph-image.png"}
        alt=""
        width={1200}
        height={630}
        loading="lazy"
        decoding="async"
        className="aspect-1200/630 w-full bg-muted object-cover"
      />
      <figcaption className="flex items-center justify-between gap-3 border-t px-4 py-3 text-xs">
        <span className="truncate font-bold text-foreground/90">{title}</span>
        <span dir="ltr" className="truncate text-muted-foreground">
          {path}
        </span>
      </figcaption>
    </figure>
  );
}
