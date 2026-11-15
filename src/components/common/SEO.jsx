import { siteConfig } from "../../data/seoConfig";

const SEO = ({
  title,
  description = siteConfig.defaultDescription,
  image = "/images/og-image.jpg",
  canonical,
}) => {
  const pageTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.defaultTitle;

  const canonicalUrl =
    siteConfig.siteUrl && canonical
      ? `${siteConfig.siteUrl}${canonical}`
      : null;

  const imageUrl =
    siteConfig.siteUrl && image
      ? `${siteConfig.siteUrl}${image}`
      : null;

  return (
    <>
      <title>{pageTitle}</title>

      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />

      {canonicalUrl && (
        <link rel="canonical" href={canonicalUrl} />
      )}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />

      {imageUrl && (
        <meta property="og:image" content={imageUrl} />
      )}

      {canonicalUrl && (
        <meta property="og:url" content={canonicalUrl} />
      )}

      {/* Twitter / X */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />

      {imageUrl && (
        <meta name="twitter:image" content={imageUrl} />
      )}
    </>
  );
};

export default SEO;