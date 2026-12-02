import { Link, useLocation } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import BalancedGrid from "../../../components/BalancedGrid";
import { useLanguage } from "../../../context/useLanguage";
import { getWhatsAppUrl } from "../../../utils/whatsapp";
import { MEDICAL_CALIBRATION_SERVICES } from "../../../data/calibrationScopes";
import "../ServiceLanding.css";

const MEDICAL_EQUIPMENT_COUNT = MEDICAL_CALIBRATION_SERVICES.length;

const SUBMENUS = [
  {
    title: "Legalitas & Komitmen Mutu Kalibrasi",
    titleEn: "Calibration Legality & Quality Commitment",
    desc: "Komitmen ketertelusuran standar metrologi nasional dan internasional serta alur proses pelayanan kalibrasi.",
    descEn: "Traceability commitment to national and international metrology standards and calibration service workflows.",
    link: "/layanan/kalibrasi/legalitas",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>
    ),
  },
  {
    title: "Ruang Lingkup Kalibrasi Alat Kesehatan",
    titleEn: "Medical Device Calibration Scope",
    desc: `Daftar ${MEDICAL_EQUIPMENT_COUNT} jenis alat kesehatan yang berpotensi dilayani PSU (Ventilator ICU, Baby Incubator, ECG Monitor, Tensimeter, Defibrillator, dan Timbangan Medis).`,
    descEn: `Scope listing ${MEDICAL_EQUIPMENT_COUNT} medical equipment types served based on PSU calibrators (ICU Ventilator, Baby Incubator, ECG Monitor, Tensimeter, Defibrillator, and Medical Scales).`,
    link: "/layanan/kalibrasi/ruang-lingkup/alat-kesehatan",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
    ),
  },
  {
    title: "Biaya dan Penawaran Kalibrasi",
    titleEn: "Calibration Fees & Quotation",
    desc: "Informasi skema tarif jasa kalibrasi alat ukur presisi dan prosedur permohonan surat penawaran resmi.",
    descEn: "Information on precision measurement calibration fee schedules and formal quotation request procedures.",
    link: "/layanan/kalibrasi/biaya-sertif",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"></line>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
      </svg>
    ),
  },
];

export default function LembagaKalibrasiLanding() {
  const { lang, t } = useLanguage();
  const location = useLocation();
  const whatsappUrl = getWhatsAppUrl(location.pathname, null, lang);

  const title =
    lang === "en" ? "Calibration Laboratory" : "Lembaga Kalibrasi";
  const description =
    lang === "en"
      ? "PT Penilai Standar Uji provides precision calibration services for measuring instruments and healthcare equipment to guarantee measurement accuracy and metrological traceability."
      : "Lembaga Kalibrasi PT Penilai Standar Uji menyediakan layanan kalibrasi instrumen ukur presisi dan alat kesehatan guna menjamin akurasi pengukuran dan ketertelusuran metrologi.";

  return (
    <>
      <SeoHead
        title={title}
        description={description}
        canonical="/layanan/kalibrasi"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/kalibrasi" },
          { label: title },
        ]}
        serviceData={{
          name: title,
          description: description,
          serviceType: "Metrological Calibration Laboratory",
          image: "/images/services/lab-kalibrasi.webp",
        }}
        primaryImage="/images/services/lab-kalibrasi.webp"
        lang={lang}
      />

      <PageHeader
        headingAs="p"
        fullWidth
        title={title}
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/kalibrasi" },
          { label: title },
        ]}
      />

      <main className="service-landing">
        <div className="service-landing__hero">
          <div className="service-landing__hero-content">
            <div className="service-landing__badge-row">
              <span className="service-landing__badge">{t("KETERTELUSURAN METROLOGI")}</span>
              <span className="service-landing__badge service-landing__badge--gold">{t("STANDAR NASIONAL")}</span>
              <span className="service-landing__badge">{t("ALAT KESEHATAN")}</span>
            </div>
            <h1 className="service-landing__title">{title}</h1>
            <p className="service-landing__lead">
              {lang === "en"
                ? "Our calibration services ensure that critical measuring instruments and clinical healthcare devices operate with guaranteed accuracy and direct traceability to International System of Units (SI)."
                : "Layanan kalibrasi kami memastikan bahwa instrumen pengukuran industri dan peralatan medis fasilitas kesehatan bekerja dengan akurasi terverifikasi dan tertelusur langsung ke Standar Satuan Internasional (SI)."}
            </p>
            <div className="service-landing__hero-actions">
              <Link to="/layanan/kalibrasi/ruang-lingkup/alat-kesehatan" className="service-landing__btn-primary">
                {lang === "en" ? "View Medical Devices Scope \u2192" : "Lihat Alat Kesehatan \u2192"}
              </Link>
              <Link to="/layanan/kalibrasi/legalitas" className="service-landing__btn-secondary">
                {lang === "en" ? "Calibration Workflow" : "Alur Proses Kalibrasi"}
              </Link>
            </div>
          </div>
          <div className="service-landing__hero-media">
            <img
              src="/images/services/lab-kalibrasi.webp"
              alt={title}
              className="service-landing__hero-img"
              loading="eager"
            />
          </div>
        </div>

        <div className="service-landing__section-header">
          <h2 className="service-landing__section-title">
            {lang === "en" ? "Calibration Information & Scopes" : "Informasi & Ruang Lingkup Kalibrasi"}
          </h2>
          <p className="service-landing__section-subtitle">
            {lang === "en"
              ? "Explore medical equipment scopes, legal compliance, and service request details below."
              : "Jelajahi ruang lingkup alat kesehatan, alur proses kalibrasi, dan permohonan penawaran biaya di bawah ini."}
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
            <h3>{lang === "en" ? "Measurement Confidence" : "Kepastian Akurasi & Keamanan Pasien"}</h3>
            <p>
              {lang === "en"
                ? "Calibrated medical devices reduce clinical diagnosis risks and ensure patient safety throughout hospital facilities."
                : "Kalibrasi berkala pada peralatan medis menjamin keandalan diagnosis klinis dan keselamatan pasien di seluruh fasilitas pelayanan kesehatan."}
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
                  ? "Consult calibration via WhatsApp"
                  : "Konsultasi kalibrasi via WhatsApp"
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
              <span>{lang === "en" ? "Calibration Consultation" : "Konsultasi Kalibrasi"}</span>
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
