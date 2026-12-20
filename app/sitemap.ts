import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { const base = "https://personal-website-public-six.vercel.app"; return ["", "/about", "/experience", "/projects", "/writing", "/contact"].map((path) => ({ url: `${base}${path}`, lastModified: new Date() })); }
