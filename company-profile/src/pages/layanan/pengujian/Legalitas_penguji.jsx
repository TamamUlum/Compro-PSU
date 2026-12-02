import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import "./Legalitas_penguji.css";
import LocalizedText from "../../../components/LocalizedText";
import LegalitasButtons from "../../../components/LegalitasButtons";
import { useLanguage } from "../../../context/useLanguage";

const testingScopeContent = (t) => (
  <figure className="legalitas-document legalitas-document--pdf">
    <iframe
      className="legalitas-document__pdf"
      src={`${import.meta.env.BASE_URL}pdf/lampiran-akreditasi-pengujian.pdf#toolbar=0&navpanes=0`}
      title={t("Lampiran ruang lingkup akreditasi Laboratorium Pengujian LP-1554-IDN")}
    />
  </figure>
);

export default function Legalitaspenguji() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Testing Laboratory Legality & KAN LP-1554-IDN" : "Legalitas & Akreditasi Laboratorium Penguji LP-1554-IDN"}
        description={
          lang === "en"
            ? "KAN Accreditation Certificate LP-1554-IDN (SNI ISO/IEC 17025:2017), accreditation scope appendix, and NIB for PT Penilai Standar Uji Testing Laboratory."
            : "Sertifikat Akreditasi KAN Laboratorium Penguji LP-1554-IDN (SNI ISO/IEC 17025:2017), lampiran ruang lingkup, dan NIB PT Penilai Standar Uji."
        }
        canonical="/layanan/penguji/legalitas"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/penguji" },
          { label: "Lembaga Pengujian", href: "/layanan/penguji" },
          { label: "Legalitas", href: "/layanan/penguji/legalitas" },
        ]}
        serviceData={{
          name: lang === "en" ? "Testing Laboratory Legality (LP-1554-IDN)" : "Legalitas Lembaga Pengujian (LP-1554-IDN)",
          serviceType: "Testing Laboratory (SNI ISO/IEC 17025:2017)",
        }}
        primaryImage="/images/services/lab-pengujian.webp"
        lang={lang}
      />
      <PageHeader
        headingAs="p"
        title="Legalitas"
        breadcrumbs={[
          { label: "Layanan" },
          { label: "Lembaga Pengujian", href: "/layanan/penguji" },
          { label: "Legalitas", href: "/layanan/penguji/legalitas" },
        ]}
      />
      <section className="service-detail--legalitas-penguji">
        <LocalizedText as="h1">Legalitas</LocalizedText>
        <LegalitasButtons
          documentContent={{
            "Sertifikat Akreditasi": (
              <figure className="legalitas-document">
                <a
                  className="legalitas-document__link"
                  href={`${import.meta.env.BASE_URL}images/brand/akreditas-pengujian.webp`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t("Buka sertifikat akreditasi laboratorium penguji ukuran penuh di tab baru")}
                >
                  <img
                    className="legalitas-document__image"
                    src={`${import.meta.env.BASE_URL}images/brand/akreditas-pengujian.webp`}
                    alt={t("Sertifikat akreditasi Laboratorium Penguji LP-1554-IDN")}
                  />
                </a>
                <figcaption className="legalitas-document__caption">
                  {t("Klik gambar untuk membuka dokumen asli di tab baru.")}
                </figcaption>
              </figure>
            ),
            "Lampiran Ruang Lingkup": testingScopeContent(t),
          }}
        />
      </section>
    </>
  );
}
