import { BASE_SITE_URL } from "./imageMetadata";

export const GOOGLE_MAPS_SHORT_URL = "https://maps.app.goo.gl/wXCtNo121irZwkw57";
export const GOOGLE_MAPS_PLACE_URL =
  "https://www.google.com/maps/place/PT+Penilai+Standar+Uji+(PSU)/@-6.2285764,106.8905158,17z/data=!4m6!3m5!1s0x2f6c5e4f86905ffb:0xcd11f36599c2c95c!8m2!3d-6.2285764!4d106.8930907!16s%2Fg%2F11q3dzk4zp?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";
export const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.266324701697!2d106.89051577499029!3d-6.228576393759539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2f6c5e4f86905ffb%3A0xcd11f36599c2c95c!2sPT%20Penilai%20Standar%20Uji%20(PSU)!5e0!3m2!1sid!2sid!4v1796170565198!5m2!1sid!2sid";
export const GOOGLE_MAPS_READ_REVIEW_URL = "https://g.page/r/CVzJwpll8xHNECE/review";
export const GOOGLE_MAPS_WRITE_REVIEW_URL = "https://g.page/r/CVzJwpll8xHNEBM/review";

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${BASE_SITE_URL}/#organization`,
  name: "PT Penilai Standar Uji (PSU)",
  alternateName: ["PT PENILAI STANDAR UJI", "PT PSU", "PSU Indonesia"],
  url: `${BASE_SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    "@id": `${BASE_SITE_URL}/images/brand/logo-psu-kotak.webp#logo`,
    url: `${BASE_SITE_URL}/images/brand/logo-psu-kotak.webp`,
    contentUrl: `${BASE_SITE_URL}/images/brand/logo-psu-kotak.webp`,
    name: "Logo PT PENILAI STANDAR UJI",
    width: 512,
    height: 512,
    encodingFormat: "image/webp",
  },
  image: `${BASE_SITE_URL}/images/banners/logo-psu-banner1.webp`,
  description:
    "Lembaga Penilaian Kesesuaian (LPK) independen terakreditasi KAN untuk Sertifikasi Produk (LSPr-051-IDN), Laboratorium Pengujian (LP-1554-IDN), Kalibrasi, Pelatihan, dan Sertifikasi Sistem Manajemen.",
  email: "psuindonesia.info@gmail.com",
  telephone: "+62-819-0834-4114",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Cipinang Muara I No.21, RT.006/RW.3, Pd. Bambu, Kec. Duren Sawit",
    addressLocality: "Kota Jakarta Timur",
    addressRegion: "Daerah Khusus Ibukota Jakarta",
    postalCode: "13430",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -6.2285764,
    longitude: 106.8930907,
  },
  hasMap: GOOGLE_MAPS_PLACE_URL,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  sameAs: [
    "https://instagram.com/penilaistandaruji",
    GOOGLE_MAPS_SHORT_URL,
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Accreditation",
      name: "Akreditasi KAN LSPr-051-IDN (SNI ISO/IEC 17065:2012)",
      recognizedBy: {
        "@type": "Organization",
        name: "Komite Akreditasi Nasional (KAN)",
        url: "https://kan.or.id",
      },
      validFrom: "2025-06-30",
      validThrough: "2030-05-29",
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Accreditation",
      name: "Akreditasi KAN LP-1554-IDN (SNI ISO/IEC 17025:2017)",
      recognizedBy: {
        "@type": "Organization",
        name: "Komite Akreditasi Nasional (KAN)",
        url: "https://kan.or.id",
      },
      validFrom: "2026-11-24",
      validThrough: "2031-11-23",
    },
  ],
  knowsAbout: [
    "SNI ISO/IEC 17065",
    "SNI ISO/IEC 17025",
    "SNI ISO 9001",
    "Metrologi Kalibrasi",
    "Sertifikasi Produk SNI",
    "Pengujian Mutu Laboratorium",
    "Sertifikasi Sistem Manajemen",
  ],
  areaServed: {
    "@type": "Country",
    name: "Indonesia",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+62-819-0834-4114",
      contactType: "customer service",
      areaServed: "ID",
      availableLanguage: ["Indonesian", "English"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+62-21-8602367",
      contactType: "customer service",
      areaServed: "ID",
      availableLanguage: ["Indonesian", "English"],
    },
  ],
};

export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_SITE_URL}/#website`,
  url: `${BASE_SITE_URL}/`,
  name: "PT Penilai Standar Uji (PSU)",
  publisher: {
    "@id": `${BASE_SITE_URL}/#organization`,
  },
  inLanguage: ["id-ID", "en-US"],
};
