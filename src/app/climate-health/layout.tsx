import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Climate & Health Resilience | Early warning for children and young people",
  description:
    "Care Bora Kenya's planned youth-led programme: local weather and climate data combined with community health data to anticipate climate-sensitive disease and malnutrition in marginalised communities.",
  alternates: { canonical: "https://carebora.co.ke/climate-health" },
  openGraph: {
    title: "Climate & Health Resilience | Care Bora Kenya",
    description:
      "A youth-led early warning programme for climate-sensitive disease and malnutrition in Kenya's marginalised communities.",
    url: "https://carebora.co.ke/climate-health",
  },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carebora.co.ke/" },
    { "@type": "ListItem", position: 2, name: "Climate & Health", item: "https://carebora.co.ke/climate-health" },
  ],
};

export default function ClimateHealthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      {children}
    </>
  );
}
