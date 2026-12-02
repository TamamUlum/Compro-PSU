import { Link, useLocation } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import BalancedGrid from "../../../components/BalancedGrid";
import { useLanguage } from "../../../context/useLanguage";
import { getWhatsAppUrl } from "../../../utils/whatsapp";
import "../ServiceLanding.css";

const SUBMENUS = [
  {
    title: "Legalitas & Prinsip Audit LSSM",
    titleEn: "LSSM Legality & Audit Principles",
    desc: "Landasan operasional, komitmen integritas, dan prinsip ketidakberpihakan dalam pelaksanaan audit sistem manajemen.",
    descEn: "Operational foundation, integrity commitments, and impartiality principles in management system auditing.",
    link: "/layanan/sertif-manajemen/legalitas",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>
    ),
  },
  {
    title: "Ruang Lingkup Sistem Manajemen",
    titleEn: "Management System Scope",
    desc: "Cakupan standar sistem manajemen mutu ISO 9001, lingkungan ISO 14001, keamanan pangan ISO 22000, dan lainnya.",
    descEn: "Scope of ISO 9001 (Quality), ISO 14001 (Environment), ISO 22000 (Food Safety), and related standards.",
    link: "/layanan/sertif-manajemen/ruang-lingkup",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
    ),
  },
  {
    title: "Tahapan Proses Sertifikasi",
    titleEn: "Certification Process Stages",
    desc: "Alur audit Stage 1 (kecukupan dokumen), Stage 2 (audit lapangan), penerbitan sertifikat, dan audit surveilan tahunan.",
    descEn: "Workflow covering Stage 1 document review, Stage 2 on-site audit, certification decision, and surveillance audits.",
    link: "/layanan/sertif-manajemen/proses-sertifikasi",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
      </svg>
    ),
  },
  {
    title: "Keluhan dan Banding",
    titleEn: "Complaints & Appeals",
    desc: "Prosedur resmi penanganan ketidakpuasan klien atau permohonan banding terhadap hasil temuan dan keputusan audit.",
    descEn: "Formal channels for submitting complaints or appealing audit findings and certification decisions.",
    link: "/layanan/sertif-manajemen/keluhan-banding",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
    ),
  },
  {
    title: "Hak dan Kewajiban Klien",
    titleEn: "Client Rights & Obligations",
    desc: "Kewajiban pemeliharaan konsistensi sistem manajemen, penggunaan logo sertifikasi, dan hak klien tersertifikasi.",
    descEn: "Obligations for maintaining management system integrity, certification mark rules, and client entitlements.",
    link: "/layanan/sertif-manajemen/hak-kewajiban-klien",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    ),
  },
  {
    title: "Biaya dan Penawaran Sertifikasi",
    titleEn: "Certification Fees & Quotation",
    desc: "Penjelasan dasar perhitungan man-days auditor berdasarkan kompleksitas organisasi serta formulir permintaan penawaran.",
    descEn: "Basis of audit man-days calculation depending on organization size and formal quote request guidelines.",
    link: "/layanan/sertif-manajemen/biaya-sertif",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"></line>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
      </svg>
    ),
  },
];

export default function LembagaSertifikasiSistemManajemenLanding() {
  const { lang, t } = useLanguage();
  const location = useLocation();
  const whatsappUrl = getWhatsAppUrl(location.pathname, null, lang);

  const title =
    lang === "en"
      ? "Management System Certification Body (LSSM)"
      : "Lembaga Sertifikasi Sistem Manajemen (LSSM)";
  const description =
    lang === "en"
      ? "PT Penilai Standar Uji provides independent management system certification services helping organizations achieve international compliance (ISO 9001, ISO 14001, ISO 22000)."
      : "Lembaga Sertifikasi Sistem Manajemen (LSSM) PT Penilai Standar Uji melayani audit dan sertifikasi sistem manajemen mutu ISO 9001, ISO 14001, dan ISO 22000 untuk daya saing industri.";

  return (
    <>
      <SeoHead
        title={title}
        description={description}
        canonical="/layanan/sertif-manajemen"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/sertif-manajemen" },
          { label: title },
        ]}
        serviceData={{
          name: title,
          description: description,
          serviceType: "Management System Certification Body (LSSM)",
          image: "/images/services/sistem-manajemen-mutu.webp",
        }}
        primaryImage="/images/services/sistem-manajemen-mutu.webp"
        lang={lang}
      />

      <PageHeader
        headingAs="p"
        fullWidth
        title={title}
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/sertif-manajemen" },
          { label: title },
        ]}
      />

      <main className="service-landing">
        <div className="service-landing__hero">
          <div className="service-landing__hero-content">
            <div className="service-landing__badge-row">
              <span className="service-landing__badge">{t("SISTEM MANAJEMEN")}</span>
              <span className="service-landing__badge service-landing__badge--gold">ISO 9001 | ISO 14001</span>
              <span className="service-landing__badge">ISO 22000</span>
            </div>
            <h1 className="service-landing__title">{title}</h1>
            <p className="service-landing__lead">
              {lang === "en"
                ? "We support organizations across manufacturing, agriculture, food processing, and public services to build sustainable, efficient, and resilient management systems aligned with global best practices."
                : "Kami mendampingi dan mengaudit organisasi di berbagai sektor industri manufaktur, pertanian, pengolahan pangan, hingga jasa publik dalam membangun tata kelola sistem manajemen yang berkelanjutan, efisien, dan selaras dengan standar internasional."}
            </p>
            <div className="service-landing__hero-actions">
              <Link to="/layanan/sertif-manajemen/proses-sertifikasi" className="service-landing__btn-primary">
                {lang === "en" ? "Audit Process \u2192" : "Alur Proses Audit \u2192"}
              </Link>
              <Link to="/layanan/sertif-manajemen/ruang-lingkup" className="service-landing__btn-secondary">
                {lang === "en" ? "Certification Scopes" : "Ruang Lingkup Standar"}
              </Link>
            </div>
          </div>
          <div className="service-landing__hero-media">
            <img
              src="/images/services/sistem-manajemen-mutu.webp"
              alt={title}
              className="service-landing__hero-img"
              loading="eager"
            />
          </div>
        </div>

        <div className="service-landing__section-header">
          <h2 className="service-landing__section-title">
            {lang === "en" ? "Management System Submenu Structure" : "Struktur Layanan Sertifikasi Sistem"}
          </h2>
          <p className="service-landing__section-subtitle">
            {lang === "en"
              ? "Access full audit procedures, legal compliance, client rights, and fee structures below."
              : "Akses prosedur audit lengkap, landasan legalitas, hak kewajiban klien, dan skema pembiayaan di bawah ini."}
          </p>
        </div>

        <BalancedGrid
          items={SUBMENUS}
          className="service-landing__balanced-grid"
          renderItem={(item) => (
            <Link to={item.link} key={item.link} className="service-landing__card">
              <div className="service-landing__card-icon">{item.icon}</div>
              <h3 className="service-landing__card-title">
                {lang === "en" ? item.titleEn : item.title}
              </h3>
              <p className="service-landing__card-desc">
                {lang === "en" ? item.descEn : item.desc}
              </p>
              <span className="service-landing__card-arrow">
                {lang === "en" ? "Open Details \u2192" : "Buka Informasi \u2192"}
              </span>
            </Link>
          )}
        />

        <div className="service-landing__commitment">
          <div className="service-landing__commitment-text">
            <h3>{lang === "en" ? "Continuous Improvement" : "Peningkatan Mutu Berkelanjutan"}</h3>
            <p>
              {lang === "en"
                ? "Our objective audits add tangible value to your operations, promoting continuous improvement and heightened stakeholder confidence."
                : "Audit objektif dari auditor kompeten kami memberikan nilai tambah nyata bagi organisasi Anda dalam mencapai peningkatan mutu berkelanjutan dan kepercayaan pelanggan."}
            </p>
          </div>
          <div className="service-landing__commitment-cta">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="service-landing__btn-whatsapp"
              aria-label={
                lang === "en"
                  ? "Consult management system via WhatsApp"
                  : "Konsultasi sistem manajemen via WhatsApp"
              }
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
                className="service-landing__btn-icon"
              >
                <path
                  fill="currentColor"
                  d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.05-.52-.099-.148-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.464 3.488"
                />
              </svg>
              <span>{lang === "en" ? "Management System Consultation" : "Konsultasi Sistem Manajemen"}</span>
            </a>
            <Link
              to="/kontak"
              className="service-landing__btn-secondary"
              aria-label={lang === "en" ? "Contact Admin" : "Hubungi Admin"}
            >
              <span>{lang === "en" ? "Contact Admin" : "Hubungi Admin"}</span>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
