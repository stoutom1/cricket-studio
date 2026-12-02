import { absoluteCric4AllUrl } from "@/lib/seo";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: absoluteCric4AllUrl("/sitemap.xml"),
  };
}
