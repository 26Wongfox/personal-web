import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://personal-website-eight-gamma-62.vercel.app/sitemap.xml" }; }
