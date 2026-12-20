import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { const base = "https://example.com"; return ["", "/about", "/experience", "/projects", "/writing", "/contact"].map((path) => ({ url: `${base}${path}`, lastModified: new Date() })); }
