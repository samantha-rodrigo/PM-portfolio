import type { MetadataRoute } from "next";
import { CASE_STUDIES, PROJECTS } from "@/lib/content";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/work",
    ...CASE_STUDIES.map((study) => `/work/${study.slug}`),
    "/projects",
    ...PROJECTS.map((project) => `/projects/${project.slug}`),
    "/conoce-tu-credito",
  ];
  return paths.map((path) => ({ url: `${SITE.url}${path}` }));
}
