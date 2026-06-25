import { FAQPageJsonLd } from "@/components/seo/FaqJsonLd";

const faqs = [
  {
    question: "Where is FV-Mabalot located?",
    answer:
      "FV-Mabalot is located at Sitio Paa, Taleb, Bantay, Ilocos Sur, Philippines.",
  },
  {
    question: "What products does FV-Mabalot sell?",
    answer:
      "FV-Mabalot sells white eggs, red eggs, pugo (quail eggs), balot, and cooking oil.",
  },
  {
    question: "How can I contact FV-Mabalot for orders?",
    answer:
      "You can call 0906 355 1752 or 0906 306 8210, or message us on Facebook at Francis Mabalot.",
  },
  {
    question: "Does FV-Mabalot deliver in Bantay, Ilocos Sur?",
    answer:
      "Yes. FV-Mabalot serves households and businesses in Bantay, Ilocos Sur and nearby areas. Contact us for delivery details.",
  },
];

export function HomeFaqJsonLd() {
  return <FAQPageJsonLd faqs={faqs} />;
}
