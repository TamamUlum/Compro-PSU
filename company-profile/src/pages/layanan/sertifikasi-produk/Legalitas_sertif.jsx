import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import "./Legalitas_sertif.css";
import LocalizedText from "../../../components/LocalizedText";
import LegalitasButtons from "../../../components/LegalitasButtons";
import { useLanguage } from "../../../context/useLanguage";

const accreditationScope = (t) => (
  <figure className="legalitas-document legalitas-document--pdf">
    <iframe
      className="legalitas-document__pdf"
      src={`${import.meta.env.BASE_URL}pdf/lampiran-akreditasi-lspro.pdf#toolbar=0&navpanes=0`}
      title={t("Lampiran ruang lingkup akreditasi LSPr-051-IDN")}
    />
  </figure>
);

const accreditationCertificate = (t) => (
  <figure className="legalitas-document">
    <a
      className="legalitas-document__link"
      href={`${import.meta.env.BASE_URL}images/brand/akreditas-lspro.webp`}
      target="_blank"
      rel="noreferrer"
      aria-label={t("Buka sertifikat akreditasi ukuran penuh di tab baru")}
    >
      <img
        className="legalitas-document__image"
        src={`${import.meta.env.BASE_URL}images/brand/akreditas-lspro.webp`}
        alt={t("Sertifikat akreditasi LSPr-051-IDN dari Komite Akreditasi Nasional")}
      />
    </a>
    <figcaption className="legalitas-document__caption">
      {t("Klik gambar untuk membuka dokumen asli di tab baru.")}
    </figcaption>
  </figure>
);

const businessLicense = (t) => (
  <figure className="legalitas-document">
    <a
      className="legalitas-document__link"
      href={`${import.meta.env.BASE_URL}images/brand/nib.webp`}
      target="_blank"
      rel="noreferrer"
      aria-label={t("Buka gambar NIB ukuran penuh di tab baru")}
    >
      <img
        className="legalitas-document__image"
        src={`${import.meta.env.BASE_URL}images/brand/nib.webp`}
        alt={t("Dokumen Nomor Induk Berusaha PT PENILAI STANDAR UJI")}
      />
    </a>
    <figcaption className="legalitas-document__caption">
      {t("Klik gambar untuk membuka dokumen asli di tab baru.")}
    </figcaption>
  </figure>
);

export default function Legalitassertif() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Product Certification Body Legality (LSPr-051-IDN)" : "Legalitas & Akreditasi LSPro (LSPr-051-IDN)"}
        description={
          lang === "en"
            ? "KAN Accreditation Certificate LSPr-051-IDN (SNI ISO/IEC 17065:2012), scope appendix, and NIB of PT Penilai Standar Uji Product Certification Body."
            : "Sertifikat Akreditasi KAN LSPr-051-IDN (SNI ISO/IEC 17065:2012), lampiran ruang lingkup akreditasi, dan NIB Lembaga Sertifikasi Produk PT Penilai Standar Uji."
        }
        canonical="/layanan/sertif-produk/legalitas"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/lspro" },
          { label: "Lembaga Sertifikasi Produk", href: "/lspro" },
          { label: "Legalitas", href: "/layanan/sertif-produk/legalitas" },
        ]}
        serviceData={{
          name: lang === "en" ? "LSPro Legality & Accreditation (LSPr-051-IDN)" : "Legalitas LSPro (LSPr-051-IDN)",
          serviceType: "Product Certification Body (SNI ISO/IEC 17065:2012)",
        }}
        primaryImage="/images/services/lspro.webp"
        lang={lang}
      />
      <PageHeader
        headingAs="p"
                title="Legalitas"
        breadcrumbs={[
          { label: "Layanan" },
          { label: "Lembaga Sertifikasi Produk", href: "/lspro" },
          { label: "Legalitas", href: "/layanan/sertif-produk/legalitas" },
        ]}
      />
      <section className="service-detail--legalitas-sertif">
        <LocalizedText as="h1">Legalitas</LocalizedText>
        <LegalitasButtons
          documentContent={{
            "Sertifikat Akreditasi": accreditationCertificate(t),
            "Lampiran Ruang Lingkup": accreditationScope(t),
            NIB: businessLicense(t),
          }}
        />
      </section>
    </>
  );
}
