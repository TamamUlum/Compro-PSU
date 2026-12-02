import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/useLanguage";
import { buildImageObjectSchema, BASE_SITE_URL } from "../data/imageMetadata";
import { ORGANIZATION_SCHEMA, WEBSITE_SCHEMA } from "../data/seoSchemas";

function upsertMeta(attrName, attrValue, content) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export default function SeoHead({
  title,
  description,
  canonical,
  type = "website", // "website" | "article" | "service" | "about" | "contact"
  breadcrumbs = [],
  articleData = null,
  serviceData = null,
  faqItems = [],
  primaryImage = "/images/banners/logo-psu-banner1.webp",
  lang: propLang,
}) {
  const { lang: contextLang, t } = useLanguage();
  const lang = propLang || contextLang || "id";
  const location = useLocation();
  const canonicalPath = canonical || location.pathname;
  const canonicalUrl = `${BASE_SITE_URL}${canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`}`;

  const siteTitle = "PT PENILAI STANDAR UJI (PSU)";
  const localizedTitle = title ? t(title) : "";
  const fullTitle = localizedTitle ? `${localizedTitle} | ${siteTitle}` : siteTitle;
  const metaDescription =
    description
      ? t(description)
      : lang === "en"
      ? "PT Penilai Standar Uji (PSU) - Independent Conformity Assessment Body (CAB) accredited by KAN for SNI Product Certification, Laboratory Testing, Calibration, and Training."
      : "PT Penilai Standar Uji (PSU) - Lembaga Penilaian Kesesuaian (LPK) independen terakreditasi KAN untuk Sertifikasi Produk SNI (LSPr-051-IDN), Pengujian Laboratorium (LP-1554-IDN), Kalibrasi, dan Pelatihan.";

  const imageObj = buildImageObjectSchema(primaryImage);
  const imageUrl = imageObj ? imageObj.url : `${BASE_SITE_URL}/images/banners/logo-psu-banner1.webp`;

  // 1. Breadcrumb Schema (language-aware)
  let breadcrumbSchema = null;
  if (Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
    const itemListElement = [
      {
        "@type": "ListItem",
        position: 1,
        name: t("Beranda"),
        item: `${BASE_SITE_URL}/`,
      },
    ];

    breadcrumbs.forEach((bc, idx) => {
      const bcUrl = bc.href
        ? `${BASE_SITE_URL}${bc.href.startsWith("/") ? bc.href : `/${bc.href}`}`
        : canonicalUrl;
      const rawName = bc.name || bc.label || "Halaman";
      itemListElement.push({
        "@type": "ListItem",
        position: idx + 2,
        name: t(rawName),
        item: bcUrl,
      });
    });

    breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement,
    };
  }

  // 2. Specific Entity Schema
  const graphEntities = [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA];

  if (breadcrumbSchema) {
    graphEntities.push(breadcrumbSchema);
  }

  if (type === "article" && articleData) {
    const localizedArticleTitle =
      lang === "en"
        ? articleData.title_en || localizedTitle || articleData.title_id
        : articleData.title_id || localizedTitle;
    const localizedArticleExcerpt =
      lang === "en"
        ? articleData.excerpt_en || metaDescription || articleData.excerpt_id
        : articleData.excerpt_id || metaDescription;
    const articleBodyText =
      lang === "en" && articleData.content_en
        ? articleData.content_en
        : articleData.content_id;
    const wordCount = articleBodyText
      ? String(articleBodyText).split(/\s+/).filter(Boolean).length
      : 0;

    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${canonicalUrl}#article`,
      isPartOf: {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: localizedArticleTitle,
        isPartOf: { "@id": `${BASE_SITE_URL}/#website` },
      },
      headline: localizedArticleTitle,
      description: localizedArticleExcerpt,
      image: imageObj || {
        "@type": "ImageObject",
        url: imageUrl,
      },
      datePublished: `${articleData.published_at}T08:00:00+07:00`,
      dateModified: `${articleData.published_at}T08:00:00+07:00`,
      author: {
        "@type":
          articleData.author?.includes("Divisi") ||
          articleData.author?.includes("Tim") ||
          articleData.author?.includes("Corporate")
            ? "Organization"
            : "Person",
        name: articleData.author || "Corporate Secretary PSU",
      },
      publisher: {
        "@id": `${BASE_SITE_URL}/#organization`,
      },
      inLanguage: lang === "en" ? "en-US" : "id-ID",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
      articleSection: articleData.category || "News",
      keywords: Array.isArray(articleData.tags)
        ? articleData.tags.join(", ")
        : "PSU, Standar Uji, SNI",
      wordCount: wordCount > 0 ? wordCount : undefined,
      url: canonicalUrl,
    };

    graphEntities.push(articleSchema);
  } else if (type === "service") {
    const serviceName = serviceData?.name ? t(serviceData.name) : localizedTitle || title;
    const serviceDesc = serviceData?.description ? t(serviceData.description) : metaDescription;
    const serviceType = serviceData?.serviceType || "Conformity Assessment & Certification";

    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${canonicalUrl}#service`,
      name: serviceName,
      serviceType: serviceType,
      description: serviceDesc,
      provider: {
        "@id": `${BASE_SITE_URL}/#organization`,
      },
      areaServed: {
        "@type": "Country",
        name: "Indonesia",
      },
      url: canonicalUrl,
      image: imageObj || {
        "@type": "ImageObject",
        url: imageUrl,
      },
      termsOfService: `${BASE_SITE_URL}/layanan/sertif-produk/hak-kewajiban-klien`,
    };

    const webPageSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: fullTitle,
      description: metaDescription,
      isPartOf: { "@id": `${BASE_SITE_URL}/#website` },
      about: { "@id": `${canonicalUrl}#service` },
      primaryImageOfPage: imageObj,
      inLanguage: lang === "en" ? "en-US" : "id-ID",
    };

    graphEntities.push(serviceSchema);
    graphEntities.push(webPageSchema);
  } else {
    const pageType =
      type === "about"
        ? "AboutPage"
        : type === "contact"
        ? "ContactPage"
        : "WebPage";

    const webPageSchema = {
      "@context": "https://schema.org",
      "@type": pageType,
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: fullTitle,
      description: metaDescription,
      isPartOf: { "@id": `${BASE_SITE_URL}/#website` },
      about: { "@id": `${BASE_SITE_URL}/#organization` },
      primaryImageOfPage: imageObj,
      inLanguage: lang === "en" ? "en-US" : "id-ID",
    };

    graphEntities.push(webPageSchema);
  }

  // 3. FAQ Schema (only if valid visible FAQ items provided)
  if (Array.isArray(faqItems) && faqItems.length > 0) {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: typeof item.question === "string" ? t(item.question) : item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: typeof item.answer === "string" ? t(item.answer) : item.answer,
        },
      })),
    };
    graphEntities.push(faqSchema);
  }

  const jsonString = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graphEntities,
  });

  // Single authoritative DOM head synchronization (prevents React 19 + static HTML tag duplicates)
  useEffect(() => {
    document.title = fullTitle;
    document.documentElement.lang = lang === "en" ? "en" : "id";

    upsertMeta("name", "description", metaDescription);

    let linkCanonicalEl = document.querySelector('link[rel="canonical"]');
    if (!linkCanonicalEl) {
      linkCanonicalEl = document.createElement("link");
      linkCanonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(linkCanonicalEl);
    }
    linkCanonicalEl.setAttribute("href", canonicalUrl);

    // Open Graph Tags
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", metaDescription);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", imageUrl);
    upsertMeta("property", "og:type", type === "article" ? "article" : "website");
    upsertMeta("property", "og:site_name", "PT PENILAI STANDAR UJI");
    upsertMeta("property", "og:locale", lang === "en" ? "en_US" : "id_ID");
    upsertMeta("property", "og:locale:alternate", lang === "en" ? "id_ID" : "en_US");

    // Twitter Card Tags
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", metaDescription);
    upsertMeta("name", "twitter:image", imageUrl);

    // JSON-LD Script tag in head (single node)
    let scriptEl = document.getElementById("psu-jsonld");
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = "psu-jsonld";
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = jsonString;
  }, [fullTitle, metaDescription, canonicalUrl, imageUrl, type, jsonString, lang]);

  return null;
}
