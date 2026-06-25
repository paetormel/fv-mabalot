import { absoluteUrl } from "@/lib/seo";

type FaqItem = {
  question: string;
  answer: string;
};

type FAQPageJsonLdProps = {
  faqs: FaqItem[];
};

export function FAQPageJsonLd({ faqs }: FAQPageJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
    url: absoluteUrl("/"),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
