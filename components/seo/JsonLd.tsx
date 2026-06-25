import {
  getLocalBusinessJsonLd,
  getOrganizationJsonLd,
  getWebsiteJsonLd,
} from "@/lib/seo";

export function JsonLd() {
  const schemas = [
    getWebsiteJsonLd(),
    getOrganizationJsonLd(),
    getLocalBusinessJsonLd(),
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}
