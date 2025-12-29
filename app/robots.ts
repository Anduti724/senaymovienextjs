import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/private/"],
    },
    sitemap: "https://smovies-studio.vercel.app/sitemap.xml", // Replace with actual domain if known, else use placeholder
  };
}
