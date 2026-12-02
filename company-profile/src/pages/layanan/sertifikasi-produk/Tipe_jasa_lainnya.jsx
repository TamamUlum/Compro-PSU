import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import LocalizedText from "../../../components/LocalizedText";
import { useLanguage } from "../../../context/useLanguage";
import "./Tipe_jasa_lainnya.css";

const lsproSteps = [
  {
    number: "01",
    title: "Permohonan Sertifikasi",
    paragraphs: [
      "Pelaku usaha mengajukan permohonan sertifikasi produk kepada LSPro PT. PSU dengan melengkapi dokumen persyaratan, informasi produk, identitas perusahaan, lokasi produksi, serta dokumen pendukung lainnya.",
    ],
  },
  {
    number: "02",
    title: "Tinjauan Permohonan",
    paragraphs: [
      "LSPro PT. PSU melakukan peninjauan terhadap permohonan untuk memastikan kelengkapan administrasi, ruang lingkup sertifikasi, kesesuaian SNI yang diajukan, skema sertifikasi, serta kemampuan LSPro untuk melaksanakan proses sertifikasi.",
    ],
  },
  {
    number: "03",
    title: "Penetapan dan Perjanjian Sertifikasi",
    paragraphs: [
      "LSPro PT. PSU menyampaikan penawaran sertifikasi kepada pelaku usaha, termasuk ruang lingkup, biaya, persyaratan, hak dan kewajiban masing-masing pihak, serta ketentuan pelaksanaan sertifikasi. Proses dilanjutkan setelah perjanjian sertifikasi disetujui.",
    ],
  },
  {
    number: "04",
    title: "Evaluasi Kesesuaian",
    paragraphs: [
      "LSPro PT. PSU melaksanakan kegiatan evaluasi sesuai skema sertifikasi yang berlaku, yang dapat meliputi:",
    ],
    bullets: [
      "Evaluasi dokumen;",
      "Verifikasi terhadap pemenuhan persyaratan SNI.",
    ],
  },
  {
    number: "05",
    title: "Tindakan Perbaikan",
    paragraphs: [
      "Apabila ditemukan ketidaksesuaian selama proses evaluasi, pelaku usaha wajib melakukan koreksi dan tindakan perbaikan serta menyampaikan bukti penyelesaian kepada LSPro PT. PSU untuk dilakukan verifikasi.",
    ],
  },
  {
    number: "06",
    title: "Review dan Keputusan Sertifikasi",
    paragraphs: [
      "Hasil evaluasi sertifikasi ditinjau oleh personel yang kompeten dan independen dari kegiatan evaluasi. Berdasarkan hasil review, ditetapkan keputusan sertifikasi apakah produk telah memenuhi persyaratan SNI dan layak untuk memperoleh sertifikasi.",
    ],
  },
  {
    number: "07",
    title: "Penerbitan Sertifikat Kesesuaian",
    paragraphs: [
      "Apabila hasil evaluasi dan keputusan sertifikasi menyatakan memenuhi persyaratan, LSPro PT. PSU menerbitkan Sertifikat Kesesuaian terhadap SNI.",
    ],
    authorityNote: {
      heading: "Kewenangan LSPro PT. PSU",
      paragraphs: [
        "LSPro PT. PSU berwenang menerbitkan Sertifikat Kesesuaian (Certificate of Conformity) sebagai bukti bahwa produk telah memenuhi persyaratan SNI sesuai ruang lingkup sertifikasi.",
        "LSPro PT. PSU tidak menerbitkan SPPT SNI. Penerbitan SPPT SNI merupakan proses yang dilakukan oleh BSN sesuai ketentuan dan sistem yang berlaku.",
      ],
    },
  },
];

const bsnSteps = [
  {
    number: "08",
    title: "Pelaporan Sertifikat Kesesuaian kepada BSN",
    paragraphs: [
      "Setelah Sertifikat Kesesuaian diterbitkan, LSPro PT. PSU melakukan pelaporan sertifikat kesesuaian klien kepada Badan Standardisasi Nasional (BSN) melalui sistem BangBeni (Bang Beni) yang disediakan BSN.",
      "Tahap ini merupakan proses pelaporan Sertifikat Kesesuaian oleh LSPro kepada BSN.",
    ],
  },
  {
    number: "09",
    title: "Permohonan SPPT SNI oleh Pelaku Usaha",
    paragraphs: [
      "Setelah LSPro PT. PSU selesai melakukan pelaporan Sertifikat Kesesuaian kepada BSN melalui BangBeni, LSPro PT. PSU akan memberitahukan kepada pelaku usaha bahwa pelaku usaha wajib melanjutkan proses dengan mengajukan permohonan penerbitan SPPT SNI melalui sistem BangBeni BSN.",
      "Pelaku usaha bertanggung jawab untuk melakukan permohonan dan melengkapi persyaratan yang diperlukan dalam proses penerbitan SPPT SNI sesuai ketentuan BSN.",
    ],
  },
  {
    number: "10",
    title: "Penerbitan SPPT SNI oleh BSN",
    paragraphs: [
      "BSN melakukan proses verifikasi dan penerbitan SPPT SNI berdasarkan persyaratan dan mekanisme yang berlaku.",
    ],
    hasSpptImage: true,
  },
  {
    number: "11",
    title: "Penggunaan Logo SNI",
    paragraphs: [
      "Setelah SPPT SNI diterbitkan oleh BSN dan pelaku usaha telah memenuhi ketentuan yang berlaku, pelaku usaha dapat menggunakan Logo SNI pada produk, kemasan, atau media lain yang diperbolehkan sesuai ketentuan penggunaan tanda SNI.",
    ],
  },
];

function StageCard({ step, phase }) {
  const { t } = useLanguage();

  return (
    <li className={`tipe-jasa-lainnya__step-item tipe-jasa-lainnya__step-item--${phase}`}>
      <article className="tipe-jasa-lainnya__step-card">
        <div className="tipe-jasa-lainnya__step-header">
          <span className="tipe-jasa-lainnya__step-number" aria-hidden="true">
            {step.number}
          </span>
          <h3>
            <LocalizedText>{step.title}</LocalizedText>
          </h3>
        </div>

        <div className="tipe-jasa-lainnya__step-body">
          {step.paragraphs.map((text) => (
            <LocalizedText as="p" key={text}>
              {text}
            </LocalizedText>
          ))}

          {step.bullets && (
            <ul className="tipe-jasa-lainnya__bullet-list">
              {step.bullets.map((bullet) => (
                <li key={bullet}>
                  <LocalizedText>{bullet}</LocalizedText>
                </li>
              ))}
            </ul>
          )}

          {step.authorityNote && (
            <aside className="tipe-jasa-lainnya__authority-box">
              <h4>
                <LocalizedText>{step.authorityNote.heading}</LocalizedText>
              </h4>
              {step.authorityNote.paragraphs.map((note) => (
                <LocalizedText as="p" key={note}>
                  {note}
                </LocalizedText>
              ))}
            </aside>
          )}

          {step.hasSpptImage && (
            <figure className="tipe-jasa-lainnya__sppt-figure">
              <img
                className="tipe-jasa-lainnya__sppt-image"
                src={`${import.meta.env.BASE_URL}images/brand/sppt-sni-diterbitkan-bsn.webp`}
                alt={t(
                  "SPPT SNI (Surat Persetujuan Penggunaan Tanda SNI) diterbitkan oleh BSN, bukan oleh LSPro PT. PSU.",
                )}
                loading="lazy"
              />
            </figure>
          )}
        </div>
      </article>
    </li>
  );
}

export default function TipeJasaLainnya() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Other Services Certification Process" : "Proses Sertifikasi Tipe Jasa Lainnya"}
        description={
          lang === "en"
            ? "11-stage service sector SNI conformity certification workflow (Stages 01-07 by LSPro PSU and Stages 08-11 SPPT SNI via BSN BangBeni)."
            : "Panduan 11 tahapan alur proses sertifikasi jasa sektor layanan (LSPro PSU dan penerbitan SPPT SNI melalui sistem BangBeni BSN)."
        }
        canonical="/layanan/sertif-produk/tipe-jasa-lainnya"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/lspro" },
          { label: "Lembaga Sertifikasi Produk", href: "/lspro" },
          { label: "Tipe Jasa Lainnya", href: "/layanan/sertif-produk/tipe-jasa-lainnya" },
        ]}
        serviceData={{
          name: lang === "en" ? "Other Services Certification Process" : "Proses Sertifikasi Tipe Jasa Lainnya",
          serviceType: "Service Sector SNI Certification Scheme",
        }}
        primaryImage="/images/workflows/alur-sertifikasi-layanan-pt-psu.webp"
        lang={lang}
      />
      <PageHeader
                title="Tipe Jasa Lainnya"
        breadcrumbs={[
          { label: "Layanan" },
          { label: "Lembaga Sertifikasi Produk" },
          { label: "Proses Sertifikasi" },
          {
            label: "Tipe Jasa Lainnya",
            href: "/layanan/sertif-produk/tipe-jasa-lainnya",
          },
        ]}
      />

      <section className="service-detail--tipe-jasa-lainnya">
        <LocalizedText as="h1">Proses Sertifikasi Tipe Jasa Lainnya</LocalizedText>

        <div className="tipe-jasa-lainnya__content">
          {/* Diagram Alur Sertifikasi Layanan PT. PSU */}
          <section
            className="tipe-jasa-lainnya__section"
            aria-labelledby="tipe-jasa-lainnya-flow-title"
          >
            <h2 id="tipe-jasa-lainnya-flow-title">
              <LocalizedText>
                Alur Proses Service Certification di LSPro PT. PSU
              </LocalizedText>
            </h2>

            <figure className="tipe-jasa-lainnya__diagram-figure">
              <a
                className="tipe-jasa-lainnya__diagram-link"
                href={`${import.meta.env.BASE_URL}images/workflows/alur-sertifikasi-layanan-pt-psu.webp`}
                target="_blank"
                rel="noreferrer"
                aria-label={t("Buka diagram alur sertifikasi layanan ukuran penuh di tab baru")}
              >
                <img
                  className="tipe-jasa-lainnya__diagram-image"
                  src={`${import.meta.env.BASE_URL}images/workflows/alur-sertifikasi-layanan-pt-psu.webp`}
                  alt={t(
                    "Diagram Alur Proses Service Certification di LSPro PT. PSU dan Proses di BSN (BangBeni)",
                  )}
                />
              </a>
              <figcaption className="tipe-jasa-lainnya__diagram-caption">
                <LocalizedText>
                  Klik gambar untuk membuka diagram alur sertifikasi layanan dalam ukuran penuh di tab baru.
                </LocalizedText>
              </figcaption>
            </figure>
          </section>

          {/* Penjelasan Tahapan Proses (01 - 11) */}
          <section
            className="tipe-jasa-lainnya__section"
            aria-labelledby="tipe-jasa-lainnya-stages-title"
          >
            <h2 id="tipe-jasa-lainnya-stages-title">
              <LocalizedText>Penjelasan Tahapan Proses</LocalizedText>
            </h2>

            <div className="tipe-jasa-lainnya__phase-group">
              <div className="tipe-jasa-lainnya__phase-badge tipe-jasa-lainnya__phase-badge--lspro">
                <LocalizedText>
                  Proses Sertifikasi di LSPro PT. PSU (Penerbitan Sertifikat Kesesuaian Layanan)
                </LocalizedText>
              </div>
              <ol className="tipe-jasa-lainnya__steps">
                {lsproSteps.map((step) => (
                  <StageCard key={step.number} step={step} phase="lspro" />
                ))}
              </ol>
            </div>

            <div className="tipe-jasa-lainnya__phase-group">
              <div className="tipe-jasa-lainnya__phase-badge tipe-jasa-lainnya__phase-badge--bsn">
                <LocalizedText>
                  Proses di BSN (BangBeni) (Penerbitan SPPT SNI)
                </LocalizedText>
              </div>
              <ol className="tipe-jasa-lainnya__steps">
                {bsnSteps.map((step) => (
                  <StageCard key={step.number} step={step} phase="bsn" />
                ))}
              </ol>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
