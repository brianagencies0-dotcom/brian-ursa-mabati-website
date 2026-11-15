
const organizationId = "/#organization";
const websiteId = "/#website";

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      "name": "Brian Agencies",
      "description":
        "Brian Agencies is a leading URSA Mabati products sales representative with over seven years of sales experience, helping customers across Kenya explore roofing products and find suitable roofing solutions.",
      "knowsAbout": [
        "URSA Mabati roofing products",
        "Roofing sheets",
        "Box profile mabati",
        "Corrugated mabati",
        "Tile profile mabati",
        "Roofing materials",
        "Roofing product selection"
      ],
      "areaServed": {
        "@type": "Country",
        "name": "Kenya"
      }
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      "name": "Brian Agencies",
      "description":
        "Explore URSA Mabati products, learn about Brian's experience, view roofing projects and customer testimonials, and contact Brian for product enquiries and quotations across Kenya.",
      "inLanguage": "en-KE",
      "publisher": {
        "@id": organizationId
      }
    }
  ]
};
