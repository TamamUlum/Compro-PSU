import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import "./Proses_penguji.css";
import LocalizedText from "../../../components/LocalizedText";
import { useLanguage } from "../../../context/useLanguage";

export default function Prosespenguji() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Laboratory Testing Workflow" : "Alur Proses Pengujian Laboratorium"}
        description={
          lang === "en"
            ? "Step-by-step laboratory analysis workflow at PT Penilai Standar Uji (PSU), from test sample submission to verified test report issuance."
            : "Panduan 11 tahapan alur proses pengujian laboratorium PT Penilai Standar Uji (PSU) mulai dari penerimaan sampel hingga penerbitan laporan hasil uji."
        }
        canonical="/layanan/penguji/proses-pengujian"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/penguji" },
          { label: "Lembaga Pengujian", href: "/layanan/penguji" },
          { label: "Proses Pengujian", href: "/layanan/penguji/proses-pengujian" },
        ]}
        serviceData={{
          name: lang === "en" ? "Testing Process" : "Proses Pengujian",
          serviceType: "Laboratory Testing Process",
        }}
        primaryImage="/images/workflows/alur-proses-analisa.webp"
        lang={lang}
      />
      <PageHeader
                title="Proses Pengujian"
        breadcrumbs={[
          { label: "Layanan" },
          { label: "Lembaga Pengujian", href: "/layanan/penguji" },
          { label: "Proses Pengujian", href: "/layanan/penguji/proses-pengujian" },
        ]}
      />
      <section className="service-detail--proses-penguji">
        <header className="testing-process__header">
          <div className="testing-process__heading">
            <span className="testing-process__eyebrow">
              <LocalizedText>LABORATORIUM PENGUJIAN</LocalizedText>
            </span>
            <LocalizedText as="h1">Alur Proses Pengujian</LocalizedText>
            <LocalizedText as="p">
              Dari permohonan hingga hasil diterima, setiap tahap dilakukan
              secara terencana dan terdokumentasi.
            </LocalizedText>
          </div>
          <div className="testing-process__index" aria-hidden="true">
            <span>01</span>
            <span className="testing-process__index-line" />
            <span>11</span>
            <small><LocalizedText>TAHAPAN</LocalizedText></small>
          </div>
        </header>

        <figure className="testing-process__figure">
          <div className="testing-process__image-wrap">
            <a
              className="testing-process__image-link"
              href="/images/workflows/alur-proses-analisa.webp"
              target="_blank"
              rel="noreferrer"
              aria-label={t("Buka infografik alur proses analisa ukuran penuh")}
            >
              <img
                className="testing-process__image"
                src="/images/workflows/alur-proses-analisa.webp"
                alt={t(
                  "Infografik alur proses analisa laboratorium dari permohonan pengujian hingga arsip dan rekaman"
                )}
                loading="lazy"
              />
            </a>
          </div>
          <figcaption className="testing-process__caption">
            <span className="testing-process__caption-mark" aria-hidden="true">
              ↗
            </span>
            <span>
              <LocalizedText as="strong">
                Alur proses analisa laboratorium
              </LocalizedText>
              <LocalizedText as="small">
                Pilih gambar untuk melihat infografik dalam ukuran penuh.
              </LocalizedText>
            </span>
          </figcaption>
        </figure>
      </section>
    </>
  );
}
