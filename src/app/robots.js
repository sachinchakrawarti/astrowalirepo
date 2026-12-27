import { QT_ORIGIN } from "@/lib/qubit-seo/origin";

export default function robots() {
  const live = process.env.NEXT_PUBLIC_APP_ENV !== "dev";
  return live ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${QT_ORIGIN}/sitemap.xml` } : { rules: { userAgent: "*", disallow: "/" } };
}
