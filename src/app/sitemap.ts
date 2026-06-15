import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://aurelia-rings.example.com";
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/#collection`, lastModified: now, priority: 0.8 },
    { url: `${base}/#configurator`, lastModified: now, priority: 0.8 },
    { url: `${base}/#booking`, lastModified: now, priority: 0.7 },
  ];
}
