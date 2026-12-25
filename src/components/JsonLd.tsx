import { getSiteUrl, siteConfig } from "@/lib/site";

export function JsonLd() {
  const siteUrl = getSiteUrl();

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${siteUrl}/#business`,
        name: siteConfig.name,
        description: siteConfig.description,
        url: siteUrl,
        telephone: siteConfig.phoneE164,
        image: `${siteUrl}/images/villa.jpg`,
        logo: `${siteUrl}/brand/logo.png`,
        areaServed: {
          "@type": "City",
          name: "Dubai",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
        currenciesAccepted: "AED",
        sameAs: [`https://wa.me/${siteConfig.whatsappNumber}`],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": `${siteUrl}/#business` },
        inLanguage: "en-AE",
      },
      {
        "@type": "Offer",
        name: "10% off first clean",
        description: siteConfig.offer,
        seller: { "@id": `${siteUrl}/#business` },
      },
      {
        "@type": "Service",
        name: "Apartment cleaning in Dubai",
        serviceType: "Apartment cleaning",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: "Dubai",
        description:
          "Apartment cleaning from studios to penthouses, including floors, bathrooms, kitchens and balcony dust.",
      },
      {
        "@type": "Service",
        name: "Villa and townhouse cleaning in Dubai",
        serviceType: "Villa cleaning",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: "Dubai",
        description:
          "Villa and townhouse cleaning with the same cleaner every visit, so your home is remembered from room to room.",
      },
      {
        "@type": "Service",
        name: "Office cleaning in Dubai",
        serviceType: "Office cleaning",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: "Dubai",
        description:
          "Office cleaning around your working hours, including desks, washrooms and kitchens.",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
