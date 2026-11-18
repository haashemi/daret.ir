import type { Metadata } from "next";

import { ThanksWall } from "@/components/thanks-wall";
import { openGraph, twitter } from "@/lib/config/metadata";

const title = "دمتون گرم";
const description = "از همه‌ی کسایی که دَرِت رو توی ایکس و تلگرام به بقیه نشون دادن ممنونیم.";
const url = "/thanks";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { ...openGraph, title, description, url },
  twitter: { ...twitter, title, description },
};

export default function ThanksPage() {
  return <ThanksWall />;
}
