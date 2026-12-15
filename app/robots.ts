import { metaData } from "./lib/config";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
      },
    ],
    sitemap: `${metaData.baseUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
