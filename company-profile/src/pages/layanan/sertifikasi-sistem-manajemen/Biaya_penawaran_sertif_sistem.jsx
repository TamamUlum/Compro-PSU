import { Link, useLocation } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import "./Biaya_penawaran_sertif_sistem.css";
import LocalizedText from "../../../components/LocalizedText";
import { useLanguage } from "../../../context/useLanguage";
import { getWhatsAppUrl } from "../../../utils/whatsapp";

const PARAMETERS = [
  {
    num: "1",
    titleId: "Jumlah Personel Efektif (Effective Headcount / FTE)",
    titleEn: "Effective Headcount (Full-Time Equivalents)",
    descId:
      "Perhitungan man-days auditor mengacu pada tabel IAF MD 5 berdasarkan total jumlah tenaga kerja purnawaktu, paruh waktu, dan pekerja alih daya (outsourcing) yang memengaruhi sistem manajemen.",
    descEn:
      "Audit man-days calculation is based on IAF MD 5 tables using the aggregate of full-time, part-time, and contracted personnel impacting management system processes.",
  },
  {
    num: "2",
    titleId: "Tingkat Kompleksitas & Kategori Risiko Proses",
    titleEn: "Complexity Level & Operational Risk Category",
    descId:
      "Organisasi diklasifikasikan ke dalam kategori risiko rendah, menengah, atau tinggi (misalnya bahan kimia berbahaya atau manufaktur kompleks) yang memengaruhi kedalaman verifikasi audit.",
    descEn:
      "Organizations are classified into low, medium, or high risk tiers (e.g., hazardous chemicals or complex manufacturing) which dictates required audit depth.",
  },
  {
    num: "3",
    titleId: "Jumlah Lokasi & Topologi Multisite",
    titleEn: "Number of Sites & Multisite Topology",
    descId:
      "Untuk organisasi yang memiliki kantor pusat, pabrik, atau cabang ganda, berlaku pedoman sampling multisite IAF MD 1 guna mengoptimalkan durasi dan efisiensi biaya audit.",
    descEn:
      "For multi-branch operations, IAF MD 1 multisite sampling guidelines apply, optimizing audit duration, travel logistics, and overall audit expenditure.",
  },
  {
    num: "4",
    titleId: "Sifat Audit: Tunggal vs Sistem Terintegrasi (IMS)",
    titleEn: "Audit Nature: Single vs Integrated Management System",
    descId:
      "Audit bersama untuk dua atau lebih standar (misalnya ISO 9001 + ISO 14001) memperoleh pengurangan total man-days audit terintegrasi hingga 20% dibandingkan pelaksanaan audit terpisah.",
    descEn:
      "Combined audits across multiple standards (e.g., ISO 9001 + ISO 14001) qualify for integrated audit man-day discounts of up to 20% compared to separate audits.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    titleId: "Unduh & Lengkapi Kuesioner Data Organisasi",
    titleEn: "Download & Complete Client Questionnaire",
    descId:
      "Klien melengkapi data dasar ruang lingkup bisnis, jumlah karyawan, dan daftar lokasi operasional yang diajukan untuk sertifikasi.",
    descEn:
      "The client fills out essential operational data, employee headcount, and site locations proposed for certification.",
  },
  {
    step: "02",
    titleId: "Penelaahan Teknis & Perhitungan Man-Days IAF",
    titleEn: "Technical Review & IAF Man-Days Calculation",
    descId:
      "Tim penelaah teknis LSSM PSU menghitung kebutuhan hari-orang auditor secara akurat dan transparan sesuai pedoman baku internasional.",
    descEn:
      "LSSM PSU technical reviewers calculate auditor man-days accurately and transparently according to international benchmark tables.",
  },
  {
    step: "03",
    titleId: "Penerbitan Surat Penawaran Biaya Resmi",
    titleEn: "Official Quotation Letter Issuance",
    descId:
      "LSSM PSU menerbitkan surat penawaran biaya resmi yang mencakup biaya Audit Tahap 1, Audit Tahap 2, penerbitan sertifikat, dan estimasi surveilans.",
    descEn:
      "LSSM PSU issues a binding quotation covering Stage 1 Audit, Stage 2 Audit, certificate issuance, and annual surveillance projections.",
  },
  {
    step: "04",
    titleId: "Konfirmasi & Penjadwalan Audit",
    titleEn: "Agreement Confirmation & Audit Scheduling",
    descId:
      "Setelah penawaran disepakati dan perjanjian ditandatangani, tim sekretariat mengoordinasikan penetapan tanggal audit dan komposisi tim auditor.",
    descEn:
      "Upon agreement signing, the secretariat finalizes audit dates and introduces the qualified audit team to the client organization.",
  },
];

export default function Biayapenawaransertifsistem() {
  const { lang } = useLanguage();
  const location = useLocation();
  const whatsappUrl = getWhatsAppUrl(location.pathname, null, lang);

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Management System Certification Fees & Quotation" : "Biaya dan Penawaran Sertifikasi Sistem Manajemen"}
        description={
          lang === "en"
            ? "Transparent ISO certification fee calculation based on FTE headcount, risk category, multisite IAF MD 1, and integrated audit man-days IAF MD 5."
            : "Dasar perhitungan biaya sertifikasi sistem manajemen LSSM PT Penilai Standar Uji berbasis IAF MD 5, jumlah personel efektif, dan kategori risiko."
        }
        canonical="/layanan/sertif-manajemen/biaya-sertif"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/sertif-manajemen" },
          { label: "Lembaga Sertifikasi Sistem Manajemen", href: "/layanan/sertif-manajemen" },
          { label: "Biaya dan Penawaran Sertifikasi", href: "/layanan/sertif-manajemen/biaya-sertif" },
        ]}
        serviceData={{
          name: lang === "en" ? "LSSM Certification Fees & Quotation" : "Biaya dan Penawaran Sertifikasi Sistem Manajemen",
          serviceType: "Management System Certification Quotation",
        }}
        primaryImage="/images/services/sistem-manajemen-mutu.webp"
        lang={lang}
      />
      <PageHeader
        headingAs="p"
        title="Biaya dan Penawaran Sertifikasi"
        breadcrumbs={[
          { label: "Layanan" },
          {
            label: "Lembaga Sertifikasi Sistem Manajemen",
            href: "/layanan/sertif-manajemen",
          },
          {
            label: "Biaya dan Penawaran Sertifikasi",
            href: "/layanan/sertif-manajemen/biaya-sertif",
          },
        ]}
      />

      <section className="service-detail--biaya-penawaran-sertif-sistem site-container">
        <header className="biayasistem-sub__heading">
          <svg
            className="biayasistem-sub__heading-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <line x1="12" y1="1" x2="12" y2="23" stroke="currentColor" strokeWidth="2" />
            <path
              d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <LocalizedText as="h1">
            {lang === "en"
              ? "Management System Certification Fees & Quotation (LSSM)"
              : "Biaya dan Penawaran Sertifikasi Sistem Manajemen"}
          </LocalizedText>
        </header>

        <p className="biayasistem-sub__tagline">
          {lang === "en"
            ? "Transparent Fee Calculations Governed by IAF Mandatory Documents (IAF MD 5 & IAF MD 1)."
            : "Transparansi Biaya Audit Berdasarkan Regulasi Baku Hari-Orang (Man-Days) Auditor IAF MD 5."}
        </p>

        <div className="biayasistem-sub__content-body">
          <p>
            {lang === "en"
              ? "Lembaga Sertifikasi Sistem Manajemen (LSSM) PT Penilai Standar Uji adheres strictly to the International Accreditation Forum (IAF) mandatory requirements for determining audit time. Certification fees are not arbitrarily set; they reflect the precise auditor man-days required to evaluate your organization's processes thoroughly and objectively."
              : "Lembaga Sertifikasi Sistem Manajemen (LSSM) PT Penilai Standar Uji menerapkan transparansi penuh dalam penetapan biaya audit sertifikasi. Seluruh penawaran disusun berdasarkan alokasi hari-orang (man-days) auditor sesuai dokumen wajib International Accreditation Forum (IAF MD 5), menjamin biaya yang proporsional, adil, dan dapat dipertanggungjawabkan."}
          </p>

          <h2 className="biayasistem-sub__subheading">
            {lang === "en"
              ? "Key Parameters Determining Audit Man-Days"
              : "Parameter Penentu Alokasi Man-Days Auditor"}
          </h2>

          <div className="biayasistem-sub__grid">
            {PARAMETERS.map((param) => (
              <div key={param.num} className="biayasistem-sub__param-card">
                <div className="biayasistem-sub__param-num">{param.num}</div>
                <h3>{lang === "en" ? param.titleEn : param.titleId}</h3>
                <p>{lang === "en" ? param.descEn : param.descId}</p>
              </div>
            ))}
          </div>

          <h2 className="biayasistem-sub__subheading">
            {lang === "en"
              ? "Quotation Request Workflow"
              : "Tahapan Permohonan Penawaran Biaya"}
          </h2>

          <div className="biayasistem-sub__workflow-list">
            {WORKFLOW_STEPS.map((wf) => (
              <div key={wf.step} className="biayasistem-sub__workflow-item">
                <div className="biayasistem-sub__workflow-badge">{wf.step}</div>
                <div className="biayasistem-sub__workflow-content">
                  <h3>{lang === "en" ? wf.titleEn : wf.titleId}</h3>
                  <p>{lang === "en" ? wf.descEn : wf.descId}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="biayasistem-sub__subheading">
            {lang === "en"
              ? "Commitment to Transparent Pricing"
              : "Komitmen Transparansi Biaya"}
          </h2>
          <p>
            {lang === "en"
              ? "Our quotation clearly itemizes initial certification fees (Stage 1 and Stage 2 audits), registration, annual surveillance audit estimations, and recertification cycles. No surprise administrative costs or hidden charges."
              : "Surat penawaran resmi LSSM PSU merinci seluruh komponen secara transparan: biaya evaluasi kecukupan dokumen (Stage 1), audit lapangan (Stage 2), penerbitan sertifikat, serta estimasi audit surveilan tahunan. Tidak ada biaya tersembunyi atau pungutan di luar perjanjian resmi."}
          </p>

          {/* Consultation CTA Box */}
          <div className="biayasistem-sub__consultation">
            <div className="biayasistem-sub__consultation-text">
              <div className="biayasistem-sub__consultation-heading">
                <svg
                  className="biayasistem-sub__consultation-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <h3>
                  {lang === "en"
                    ? "Request an Official Management System Quotation"
                    : "Minta Surat Penawaran Biaya Sertifikasi Resmi"}
                </h3>
              </div>
              <p>
                {lang === "en"
                  ? "Chat directly with our certification coordinator via WhatsApp to obtain the organizational questionnaire and calculate your estimated IAF audit man-days."
                  : "Konsultasikan kebutuhan sertifikasi organisasi Anda langsung via WhatsApp untuk mendapatkan kuesioner profil organisasi dan estimasi perhitungan man-days auditor."}
              </p>
            </div>
            <div className="biayasistem-sub__cta-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="biayasistem-sub__btn-whatsapp"
                aria-label="Konsultasi Sistem Manajemen via WhatsApp"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                  className="biayasistem-sub__btn-icon"
                >
                  <path
                    fill="currentColor"
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.05-.52-.099-.148-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.464 3.488"
                  />
                </svg>
                <span>
                  {lang === "en"
                    ? "Konsultasi Sistem Manajemen"
                    : "Konsultasi Sistem Manajemen"}
                </span>
              </a>
              <Link to="/kontak" className="biayasistem-sub__btn-secondary">
                {lang === "en" ? "Hubungi Admin" : "Hubungi Admin"}
              </Link>
            </div>
          </div>

          {/* Related Links */}
          <div className="biayasistem-sub__related">
            <h3>
              {lang === "en"
                ? "Related Management System Pages:"
                : "Informasi Terkait LSSM:"}
            </h3>
            <div className="biayasistem-sub__related-links">
              <Link
                to="/layanan/sertif-manajemen/proses-sertifikasi"
                className="biayasistem-sub__related-card"
              >
                <span className="biayasistem-sub__related-title">
                  {lang === "en"
                    ? "Certification Workflow →"
                    : "Tahapan Proses Sertifikasi →"}
                </span>
                <span className="biayasistem-sub__related-desc">
                  {lang === "en"
                    ? "Step-by-step audit journey from Stage 1 to renewal."
                    : "Alur tahapan audit Stage 1, Stage 2, dan surveilan."}
                </span>
              </Link>
              <Link
                to="/layanan/sertif-manajemen/ruang-lingkup"
                className="biayasistem-sub__related-card"
              >
                <span className="biayasistem-sub__related-title">
                  {lang === "en"
                    ? "Scope of Services →"
                    : "Ruang Lingkup LSSM →"}
                </span>
                <span className="biayasistem-sub__related-desc">
                  {lang === "en"
                    ? "Management standards: ISO 9001, 14001, 22000, and more."
                    : "Daftar skema sertifikasi sistem manajemen mutu dan lingkungan."}
                </span>
              </Link>
              <Link
                to="/layanan/sertif-manajemen/hak-kewajiban-klien"
                className="biayasistem-sub__related-card"
              >
                <span className="biayasistem-sub__related-title">
                  {lang === "en"
                    ? "Client Rights & Duties →"
                    : "Hak dan Kewajiban Klien →"}
                </span>
                <span className="biayasistem-sub__related-desc">
                  {lang === "en"
                    ? "Client rights, responsibilities, and logo usage rules."
                    : "Pedoman hak dan kewajiban klien serta penggunaan logo."}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
