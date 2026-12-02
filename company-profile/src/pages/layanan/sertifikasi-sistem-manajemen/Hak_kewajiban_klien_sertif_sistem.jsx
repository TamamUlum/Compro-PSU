import { Link, useLocation } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import "./Hak_kewajiban_klien_sertif_sistem.css";
import LocalizedText from "../../../components/LocalizedText";
import { useLanguage } from "../../../context/useLanguage";
import { getWhatsAppUrl } from "../../../utils/whatsapp";

const CLIENT_RIGHTS = [
  {
    id: "Memperoleh layanan audit dan sertifikasi sistem manajemen secara profesional, objektif, transparan, dan tidak berpihak sesuai kaidah ISO/IEC 17021-1.",
    en: "Receive management system audit and certification services professionally, objectively, transparently, and impartially under ISO/IEC 17021-1 guidelines.",
  },
  {
    id: "Memperoleh Sertifikat Sistem Manajemen resmi dan pengakuan kesesuaian apabila organisasi telah terbukti memenuhi seluruh kriteria standar.",
    en: "Receive the official Management System Certificate and formal conformity recognition once the organization fulfills all standard requirements.",
  },
  {
    id: "Mendapatkan hak penggunaan tanda kesesuaian (logo sertifikasi LSSM dan simbol akreditasi) sesuai aturan pedoman penggunaan merek sertifikasi yang sah.",
    en: "Entitled to display certification marks (LSSM PSU logo and accreditation symbols) in accordance with official certification brand usage rules.",
  },
  {
    id: "Memperoleh rincian jadwal, komposisi tim auditor, rencana audit (audit plan), dan transparansi dasar perhitungan biaya sebelum audit dilaksanakan.",
    en: "Receive detailed audit plans, auditor team composition, and transparent man-days calculation basis prior to on-site audit execution.",
  },
  {
    id: "Jaminan perlindungan kerahasiaan atas seluruh rahasia dagang, data proses bisnis, dan dokumentasi internal yang disampaikan kepada tim auditor.",
    en: "Guaranteed confidentiality protection over all proprietary trade secrets, operational processes, and internal documentation shared with the audit team.",
  },
  {
    id: "Hak untuk mengajukan keluhan atau permohonan banding terhadap hasil temuan audit maupun keputusan sertifikasi melalui mekanisme panel independen.",
    en: "Right to lodge formal complaints or appeals against audit findings or certification decisions through the independent appeals panel.",
  },
];

const CLIENT_OBLIGATIONS = [
  {
    id: "Senantiasa memelihara komitmen implementasi dan efektivitas sistem manajemen sesuai standar yang disertifikasi selama masa berlaku siklus sertifikat.",
    en: "Continuously maintain commitment, implementation, and effectiveness of the certified management system throughout the certificate validity cycle.",
  },
  {
    id: "Memberikan akses terbuka kepada tim auditor untuk memeriksa seluruh area operasional, fasilitas, rekaman mutu, dan personel yang relevan dengan ruang lingkup audit.",
    en: "Grant open access to the audit team to inspect all operational areas, facilities, management records, and personnel relevant to the audit scope.",
  },
  {
    id: "Mengizinkan kehadiran observer atau asesor badan akreditasi (seperti KAN) apabila dilakukan audit penyaksian (witness audit) sesuai ketentuan skema.",
    en: "Permit the presence of observers or accreditation body assessors (such as KAN) during scheduled witness audits under scheme requirements.",
  },
  {
    id: "Menyelesaikan tindakan perbaikan beserta analisis akar penyebab terhadap seluruh temuan ketidaksesuaian (non-conformity) dalam batas waktu yang ditentukan.",
    en: "Execute root cause analyses and corrective actions for all identified non-conformities within specified contractual timeframes.",
  },
  {
    id: "Memberitahukan secara tertulis kepada LSSM PSU atas setiap perubahan signifikan organisasi, seperti perubahan kepemilikan hukum, struktur manajemen kunci, relokasi pabrik/kantor, atau perubahan proses operasional.",
    en: "Promptly inform LSSM PSU in writing of any significant organizational changes, such as legal ownership, key management, operational site relocation, or major process alterations.",
  },
  {
    id: "Mematuhi tata cara penggunaan logo sertifikasi sistem manajemen, antara lain tidak mencantumkan logo sistem manajemen secara langsung pada kemasan produk yang dapat menyesatkan konsumen seolah-olah produk tersebut telah disertifikasi.",
    en: "Comply strictly with certification mark guidelines, including never displaying management system marks directly on product packages in a way that implies product certification.",
  },
  {
    id: "Memenuhi seluruh kewajiban administrasi dan pelunasan biaya audit sertifikasi maupun surveilans sesuai perjanjian kontrak yang disepakati.",
    en: "Fulfill all administrative and financial obligations, including timely settlement of initial audit and annual surveillance fees per agreement.",
  },
  {
    id: "Segera menghentikan seluruh penggunaan logo, sertifikat, dan klaim promosi sertifikasi apabila sertifikat mengalami pembekuan (penangguhan), pencabutan, atau berakhirnya masa berlaku.",
    en: "Cease all usage of certification logos, certificates, and promotional claims immediately if the certificate is suspended, revoked, or expired.",
  },
];

export default function Hakkewajibankliensertifsistem() {
  const { lang } = useLanguage();
  const location = useLocation();
  const whatsappUrl = getWhatsAppUrl(location.pathname, null, lang);

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Client Rights & Obligations (LSSM)" : "Hak dan Kewajiban Klien (LSSM)"}
        description={
          lang === "en"
            ? "Client rights, obligations, certification mark governance, and audit compliance terms for certified organizations at PT Penilai Standar Uji LSSM."
            : "Hak dan kewajiban klien sertifikasi sistem manajemen LSSM PT Penilai Standar Uji meliputi penggunaan logo, kerahasiaan, dan kewajiban audit."
        }
        canonical="/layanan/sertif-manajemen/hak-kewajiban-klien"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/sertif-manajemen" },
          { label: "Lembaga Sertifikasi Sistem Manajemen", href: "/layanan/sertif-manajemen" },
          { label: "Hak dan Kewajiban Klien", href: "/layanan/sertif-manajemen/hak-kewajiban-klien" },
        ]}
        serviceData={{
          name: lang === "en" ? "Client Rights & Obligations (LSSM)" : "Hak dan Kewajiban Klien LSSM",
          serviceType: "Management System Client Terms",
        }}
        primaryImage="/images/services/sistem-manajemen-mutu.webp"
        lang={lang}
      />
      <PageHeader
        headingAs="p"
        title="Hak dan Kewajiban Klien"
        breadcrumbs={[
          { label: "Layanan" },
          {
            label: "Lembaga Sertifikasi Sistem Manajemen",
            href: "/layanan/sertif-manajemen",
          },
          {
            label: "Hak dan Kewajiban Klien",
            href: "/layanan/sertif-manajemen/hak-kewajiban-klien",
          },
        ]}
      />

      <section className="service-detail--hak-kewajiban-klien-sertif-sistem site-container">
        <header className="hakkewajiban-sub__heading">
          <svg
            className="hakkewajiban-sub__heading-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="7" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
            <path
              d="M23 21v-2a4 4 0 0 0-3-3.87"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M16 3.13a4 4 0 0 1 0 7.75"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          <LocalizedText as="h1">
            {lang === "en"
              ? "Client Rights & Obligations (LSSM PSU)"
              : "Hak dan Kewajiban Klien Sertifikasi Sistem Manajemen"}
          </LocalizedText>
        </header>

        <p className="hakkewajiban-sub__tagline">
          {lang === "en"
            ? "Ethical Partnership, Governance Standards, and Mutual Obligations for Certified Organizations."
            : "Kemitraan Profesional Berlandaskan Standar Mutu, Ketertiban Hukum, dan Saling Menghormati Komitmen."}
        </p>

        <div className="hakkewajiban-sub__content-body">
          <p>
            {lang === "en"
              ? "The relationship between Lembaga Sertifikasi Sistem Manajemen (LSSM) PT Penilai Standar Uji and client organizations is founded on transparency, mutual accountability, and integrity. Both parties are bound by the certification contract and international accreditation stipulations under ISO/IEC 17021-1."
              : "Hubungan kerja sama antara Lembaga Sertifikasi Sistem Manajemen (LSSM) PT Penilai Standar Uji dengan organisasi klien dilandaskan pada prinsip transparansi, akuntabilitas bersama, dan kepatuhan hukum. Seluruh ketentuan dirumuskan mengacu pada standar akreditasi internasional SNI ISO/IEC 17021-1 guna menjaga kredibilitas sertifikasi."}
          </p>

          <div className="hakkewajiban-sub__block">
            <h2 className="hakkewajiban-sub__subheading">
              {lang === "en"
                ? "A. Certified Client Rights"
                : "A. Hak-Hak Organisasi Klien"}
            </h2>
            <ol className="hakkewajiban-sub__list">
              {CLIENT_RIGHTS.map((item, idx) => (
                <li key={idx}>{lang === "en" ? item.en : item.id}</li>
              ))}
            </ol>
          </div>

          <div className="hakkewajiban-sub__block">
            <h2 className="hakkewajiban-sub__subheading">
              {lang === "en"
                ? "B. Client Obligations & Compliance"
                : "B. Kewajiban & Tanggung Jawab Klien"}
            </h2>
            <ol className="hakkewajiban-sub__list">
              {CLIENT_OBLIGATIONS.map((item, idx) => (
                <li key={idx}>{lang === "en" ? item.en : item.id}</li>
              ))}
            </ol>
          </div>

          {/* Consultation CTA Box */}
          <div className="hakkewajiban-sub__consultation">
            <div className="hakkewajiban-sub__consultation-text">
              <div className="hakkewajiban-sub__consultation-heading">
                <svg
                  className="hakkewajiban-sub__consultation-icon"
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
                    ? "Questions About Logo Usage or Contract Terms?"
                    : "Konsultasi Ketentuan Penggunaan Logo & Perjanjian Sertifikasi"}
                </h3>
              </div>
              <p>
                {lang === "en"
                  ? "If you require guidance on certification logo guidelines, marketing claims, or contractual scope amendments, contact our legal and compliance team via WhatsApp."
                  : "Bila organisasi Anda memerlukan panduan mengenai tata cara pencantuman logo akreditasi, materi promosi, atau perubahan ruang lingkup sertifikasi, hubungi tim compliance kami via WhatsApp."}
              </p>
            </div>
            <div className="hakkewajiban-sub__cta-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hakkewajiban-sub__btn-whatsapp"
                aria-label="Konsultasi Hak dan Kewajiban via WhatsApp"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                  className="hakkewajiban-sub__btn-icon"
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
              <Link to="/kontak" className="hakkewajiban-sub__btn-secondary">
                {lang === "en" ? "Hubungi Admin" : "Hubungi Admin"}
              </Link>
            </div>
          </div>

          {/* Related Links */}
          <div className="hakkewajiban-sub__related">
            <h3>
              {lang === "en"
                ? "Related Management System Pages:"
                : "Informasi Terkait LSSM:"}
            </h3>
            <div className="hakkewajiban-sub__related-links">
              <Link
                to="/layanan/sertif-manajemen/proses-sertifikasi"
                className="hakkewajiban-sub__related-card"
              >
                <span className="hakkewajiban-sub__related-title">
                  {lang === "en"
                    ? "Certification Workflow →"
                    : "Tahapan Proses Sertifikasi →"}
                </span>
                <span className="hakkewajiban-sub__related-desc">
                  {lang === "en"
                    ? "Audit stages from Stage 1 to surveillance and renewal."
                    : "Tahapan audit dokumen, evaluasi lapangan, dan surveilan."}
                </span>
              </Link>
              <Link
                to="/layanan/sertif-manajemen/keluhan-banding"
                className="hakkewajiban-sub__related-card"
              >
                <span className="hakkewajiban-sub__related-title">
                  {lang === "en"
                    ? "Complaints & Appeals →"
                    : "Keluhan dan Banding →"}
                </span>
                <span className="hakkewajiban-sub__related-desc">
                  {lang === "en"
                    ? "Procedures for submitting grievances and formal appeals."
                    : "Prosedur resmi penanganan ketidakpuasan dan banding."}
                </span>
              </Link>
              <Link
                to="/layanan/sertif-manajemen/ruang-lingkup"
                className="hakkewajiban-sub__related-card"
              >
                <span className="hakkewajiban-sub__related-title">
                  {lang === "en"
                    ? "Certification Scope →"
                    : "Ruang Lingkup LSSM →"}
                </span>
                <span className="hakkewajiban-sub__related-desc">
                  {lang === "en"
                    ? "Standards covered: ISO 9001, ISO 14001, ISO 22000."
                    : "Cakupan standar sistem manajemen yang dilayani."}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
