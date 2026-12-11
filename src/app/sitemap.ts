import type { MetadataRoute } from "next";
import { travelReports } from "@/data/travel-reports";
import { siteConfig } from "@/data/site-config";

export const dynamic = "force-static";

function parseDate(value: string | Date): Date | undefined {
    if (value instanceof Date) {
        return isNaN(value.getTime()) ? undefined : value;
    }
    // German format: 26.10.2026
    const de = value.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    const date = de
        ? new Date(Number(de[3]), Number(de[2]) - 1, Number(de[1]))
        : new Date(value);
    return isNaN(date.getTime()) ? undefined : date;
}

export default function sitemap(): MetadataRoute.Sitemap {
    const staticPages = [
        "",
        "about",
        "travel-reports",
        "expertise",
        "contact",
        "impressum",
        "data-protection",
    ].map((path) => ({
        url: `${siteConfig.url}/${path}`.replace(/\/$/, "") + "/",
        lastModified: new Date(),
    }));

    const reportPages = travelReports.map((report) => ({
        url: `${siteConfig.url}/travel-reports/${report.slug}/`,
        lastModified: parseDate(report.date),
    }));

    return [...staticPages, ...reportPages];
}