import { Link, useLocation } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import BalancedGrid from "../../../components/BalancedGrid";
import { useLanguage } from "../../../context/useLanguage";
import { getWhatsAppUrl } from "../../../utils/whatsapp";
import "../ServiceLanding.css";

const SUBMENUS = [
  {
    title: "General Training",
    titleEn: "General Training",
    desc: "Pelatihan publik terjadwal untuk pemahaman standar SNI ISO 9001, 14001, 22000, 17025, dan teknik audit mutu.",
    descEn: "Scheduled public training courses covering SNI ISO 9001, 14001, 22000, 17025, and quality auditing techniques.",
    link: "/layanan/pelatihan/general-training",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
      </svg>
    ),
  },
  {
    title: "Inhouse Training",
    titleEn: "In-House Training",
    desc: "Program pelatihan khusus yang diselenggarakan langsung di fasilitas perusahaan klien dengan materi terarah.",
    descEn: "Tailored on-site training sessions conducted directly at client enterprise premises with customized syllabus.",
    link: "/layanan/pelatihan/inhouse-training",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
      </svg>
    ),
  },
  {
    title: "Exhouse Training",
    titleEn: "Ex-House Training",
    desc: "Pelatihan eksternal interaktif yang memadukan teori audit standar mutu dengan simulasi praktikum laboratorium pengujian.",
    descEn: "Interactive external training workshops combining standard theory with hands-on laboratory testing simulations.",
    link: "/layanan/pelatihan/exhouse-training",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    ),
  },
];

export default function LembagaPelatihanLanding() {
  const { lang, t } = useLanguage();
  const location = useLocation();
  const whatsappUrl = getWhatsAppUrl(location.pathname, null, lang);

  const title =
    lang === "en" ? "Training Institution" : "Lembaga Pelatihan";
  const description =
    lang === "en"
      ? "PT Penilai Standar Uji provides comprehensive industrial training programs in management systems, laboratory testing, and auditing to develop competent human capital."
      : "Lembaga Pelatihan PT Penilai Standar Uji menyelenggarakan program pelatihan teknis, sistem manajemen mutu, dan audit untuk meningkatkan kompetensi sumber daya manusia industri.";

  return (
    <>
      <SeoHead
        title={title}
        description={description}
        canonical="/layanan/pelatihan"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/pelatihan" },
          { label: title },
        ]}
        serviceData={{
          name: title,
          description: description,
          serviceType: "Professional Industrial Quality & Testing Training",
          image: "/images/services/pelatihan.webp",
        }}
        primaryImage="/images/services/pelatihan.webp"
        lang={lang}
      />

      <PageHeader
        headingAs="p"
        fullWidth
        title={title}
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/pelatihan" },
          { label: title },
        ]}
      />

      <main className="service-landing">
        <div className="service-landing__hero">
          <div className="service-landing__hero-content">
            <div className="service-landing__badge-row">
              <span className="service-landing__badge">{t("PENGEMBANGAN SDM")}</span>
              <span className="service-landing__badge service-landing__badge--gold">{t("SNI & ISO")}</span>
              <span className="service-landing__badge">{t("INSTRUKTUR PRAKTISI")}</span>
            </div>
            <h1 className="service-landing__title">{title}</h1>
            <p className="service-landing__lead">
              {lang === "en"
                ? "Enhance your workforce's technical capabilities and quality management competencies. Led by certified practitioners with hands-on conformity assessment experience, our courses offer actionable insights for industry professionals."
                : "Tingkatkan kapabilitas teknis dan kompetensi personel mutu industri Anda. Dibimbing langsung oleh praktisi tersertifikasi yang berpengalaman di bidang pengujian dan sertifikasi, materi pelatihan kami aplikatif dan relevan dengan tantangan operasional industri."}
            </p>
            <div className="service-landing__hero-actions">
              <Link to="/layanan/pelatihan/general-training" className="service-landing__btn-primary">
                {lang === "en" ? "View Training Schedule \u2192" : "Jadwal Pelatihan \u2192"}
              </Link>
              <Link to="/layanan/pelatihan/inhouse-training" className="service-landing__btn-secondary">
                {lang === "en" ? "In-House Training Inquiry" : "Konsultasi Inhouse"}
              </Link>
            </div>
          </div>
          <div className="service-landing__hero-media">
            <img
              src="/images/services/pelatihan.webp"
              alt={title}
              className="service-landing__hero-img"
              loading="eager"
            />
          </div>
        </div>

        <div className="service-landing__section-header">
          <h2 className="service-landing__section-title">
            {lang === "en" ? "Training Modalities" : "Skema & Modalitas Pelatihan"}
          </h2>
          <p className="service-landing__section-subtitle">
            {lang === "en"
              ? "Choose the learning format that best fits your organizational requirements."
              : "Pilih skema pelatihan yang paling sesuai dengan kebutuhan peningkatan kompetensi organisasi Anda."}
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
            <h3>{lang === "en" ? "Empowering Industrial Excellence" : "Membangun SDM Mutu Berdaya Saing"}</h3>
            <p>
              {lang === "en"
                ? "Our training alumni lead quality management and laboratory operations in key industries across the nation."
                : "Alumni pelatihan PT Penilai Standar Uji telah memimpin operasional penjaminan mutu dan laboratorium di berbagai industri strategis nasional."}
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
                  ? "Consult training via WhatsApp"
                  : "Konsultasi pelatihan via WhatsApp"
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
              <span>{lang === "en" ? "Training Consultation" : "Konsultasi Pelatihan"}</span>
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
