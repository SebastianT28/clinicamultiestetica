import type { MetadataRoute } from "next";
import {
  ALL_SERVICE_SLUGS,
  SERVICE_CATALOGS,
} from "@/components/services/services-data";
import { SITE_CONFIG } from "@/config/site";
import { BLOG_SLUGS } from "@/data/blog-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    SERVICE_CATALOGS.facial.href,
    SERVICE_CATALOGS.corporal.href,
    "/portafolio",
    "/quien-soy",
    "/faqs",
    "/contactanos",
    "/testimonios",
    "/blog",
  ].map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.85,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = ALL_SERVICE_SLUGS.map(
    (slug) => ({
      url: `${baseUrl}/servicios/${slug}`,
      changeFrequency: "weekly",
      priority: 0.85,
    })
  );

  const blogRoutes: MetadataRoute.Sitemap = BLOG_SLUGS.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
