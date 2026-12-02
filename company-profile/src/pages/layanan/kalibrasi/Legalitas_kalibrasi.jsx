import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import "./Legalitas_kalibrasi.css";
import LocalizedText from "../../../components/LocalizedText";
import LegalitasButtons from "../../../components/LegalitasButtons";
import { useLanguage } from "../../../context/useLanguage";

export default function Legalitaskalibrasi() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Calibration Laboratory Legality & Workflow" : "Legalitas & Alur Proses Kalibrasi"}
        description={
          lang === "en"
            ? "Legal documentation, NIB, and calibration workflow diagram for PT Penilai Standar Uji (PSU) Calibration Laboratory."
            : "Informasi legalitas NIB, dokumen operasional, dan alur proses layanan Laboratorium Kalibrasi PT Penilai Standar Uji (PSU)."
        }
        canonical="/layanan/kalibrasi/legalitas"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/kalibrasi" },
          { label: "Lembaga Kalibrasi", href: "/layanan/kalibrasi" },
          { label: "Legalitas", href: "/layanan/kalibrasi/legalitas" },
        ]}
        serviceData={{
          name: lang === "en" ? "Calibration Laboratory Legality" : "Legalitas Lembaga Kalibrasi",
          serviceType: "Calibration Laboratory",
        }}
        primaryImage="/images/services/lab-kalibrasi.webp"
        lang={lang}
      />
      <PageHeader
                title="Legalitas"
        breadcrumbs={[
          { label: "Layanan" },
          { label: "Lembaga Kalibrasi", href: "/layanan/kalibrasi" },
          { label: "Legalitas", href: "/layanan/kalibrasi/legalitas" },
        ]}
      />
      <section className="service-detail--legalitas-kalibrasi">
        <LocalizedText as="h1">Legalitas</LocalizedText>
        <LegalitasButtons
          additionalDocuments={[
            {
              label: "Alur Bisnis",
              content: (
                <figure className="legalitas-document">
                  <a
                    className="legalitas-document__link"
                    href={`${import.meta.env.BASE_URL}images/workflows/alur-proses-kalibrasi.webp`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={t(
                      "Buka gambar alur proses kalibrasi ukuran penuh di tab baru",
                    )}
                  >
                    <img
                      className="legalitas-document__image"
                      src={`${import.meta.env.BASE_URL}images/workflows/alur-proses-kalibrasi.webp`}
                      alt={t("Alur Proses Kalibrasi")}
                    />
                  </a>
                  <figcaption className="legalitas-document__caption">
                    {t("Klik gambar untuk membuka dokumen asli di tab baru.")}
                  </figcaption>
                </figure>
              ),
            },
          ]}
        />
      </section>
    </>
  );
}
