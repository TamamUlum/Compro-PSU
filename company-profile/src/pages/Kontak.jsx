import "./Kontak.css";
import PageHeader from "../components/PageHeader";
import SeoHead from "../components/SeoHead";
import { useLanguage } from "../context/useLanguage";
import {
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_READ_REVIEW_URL,
  GOOGLE_MAPS_SHORT_URL,
  GOOGLE_MAPS_WRITE_REVIEW_URL,
} from "../data/seoSchemas";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const PinIcon = () => (
  <svg {...iconProps}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg {...iconProps}>
    <path d="M4 20l1.3-4.2A8 8 0 1 1 8.3 18.8L4 20z" />
    <path d="M9.2 8.8c.2 2.4 2.8 5 5.8 5.8l1.2-1.4-2-1-.9.8c-.9-.4-1.7-1.2-2.1-2.1l.8-.9-1-2-1.8.8z" />
  </svg>
);

const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M6.5 4h3l1.5 4-2 1.3a11 11 0 0 0 5.7 5.7l1.3-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 6a2 2 0 0 1 2-2z" />
  </svg>
);

const InstagramIcon = () => (
  <svg {...iconProps}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <circle cx="12" cy="12" r="3.5" />
    <circle cx="16.8" cy="7.2" r="0.6" fill="currentColor" />
  </svg>
);

const ClockIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

const ContactBenefitIcon = ({ type }) => {
  const paths = {
    response: <path d="m13.5 2.5-9 11h6l-.5 8 9-11h-6l.5-8z" />,
    professional: (
      <>
        <rect x="3.5" y="4" width="17" height="16" rx="2" />
        <circle cx="9" cy="10" r="2" />
        <path d="M6.5 16a2.5 2.5 0 0 1 5 0M14 9h4M14 12h4M14 15h2" />
      </>
    ),
    security: (
      <>
        <path d="M12 3 19 6v5.2c0 4.3-2.8 7.4-7 9.3-4.2-1.9-7-5-7-9.3V6l7-3z" />
        <path d="M9.5 11V9.5a2.5 2.5 0 0 1 5 0V11M9 11h6v4H9z" />
      </>
    ),
  };

  return (
    <svg
      {...iconProps}
      fill={type === "response" ? "currentColor" : "none"}
      strokeWidth={type === "response" ? 0 : iconProps.strokeWidth}
    >
      {paths[type]}
    </svg>
  );
};

const contactBenefits = [
  {
    title: "Dukungan Responsif",
    description: "Kami bantu tindak lanjuti kebutuhan Anda",
    icon: "response",
  },
  {
    title: "Pendampingan Kompeten",
    description: "Informasi dari tim yang memahami layanan",
    icon: "professional",
  },
  {
    title: "Kerahasiaan Terjaga",
    description: "Informasi ditangani secara bertanggung jawab",
    icon: "security",
  },
];

function ContactItem({ icon, label, children }) {
  const { t } = useLanguage();

  return (
    <li className="contact-item">
      <span className="contact-item__icon">{icon}</span>
      <div className="contact-item__body">
        <h4>{t(label)}</h4>
        {children}
      </div>
    </li>
  );
}

export default function Kontak() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SeoHead
        title={t("Hubungi Kami")}
        description={
          lang === "en"
            ? "Contact PT PENILAI STANDAR UJI (PSU) for SNI product certification, accredited laboratory testing, calibration, and management system certification consultations."
            : "Hubungi PT PENILAI STANDAR UJI (PSU) untuk konsultasi sertifikasi produk SNI, pengujian laboratorium terakreditasi, kalibrasi, dan sertifikasi sistem manajemen."
        }
        canonical="/kontak"
        lang={lang}
        type="contact"
        breadcrumbs={[{ label: t("Hubungi Kami"), href: "/kontak" }]}
        primaryImage="/images/banners/banner-contact.webp"
      />
      <PageHeader
        title="Hubungi Kami"
        breadcrumbs={[{ label: "Hubungi Kami", href: "/kontak" }]}
      />
      <section className="contact-section">
        <div className="contact-container">
          <h2 className="contact-benefits-title">{t("Hubungi Kami")}</h2>
          <ul className="contact-benefits">
            {contactBenefits.map(({ title, description, icon }) => (
              <li className="contact-benefit" key={title}>
                <div className="contact-benefit__header">
                  <span className="contact-benefit__icon">
                    <ContactBenefitIcon type={icon} />
                  </span>
                  <strong>{t(title)}</strong>
                </div>
                <small className="contact-benefit__desc">{t(description)}</small>
              </li>
            ))}
          </ul>
          <div className="contact-card">
            <div className="contact-card__title">
              <PinIcon />
              <span>
                {t("PT PENILAI STANDAR UJI | Lembaga Penilaian Kesesuaian (LPK)")}
              </span>
            </div>

            <div className="contact-content">
              <div className="contact-info">
                <ul className="contact-list">
                  <ContactItem icon={<PinIcon />} label="Alamat">
                    <p>
                      {t(
                        "Jl. Cipinang Muara I No.21, RT.006/RW.3, Pd. Bambu, Kec. Duren Sawit, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13430"
                      )}
                    </p>
                    <p className="contact-item__plus-code">
                      <strong>{t("Plus Code")}:</strong> QVCV+H6 Pd. Bambu, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta
                    </p>
                  </ContactItem>

                  <ContactItem icon={<MailIcon />} label="Email">
                    <p>
                      <a href="mailto:psuindonesia.info@gmail.com">
                        psuindonesia.info@gmail.com
                      </a>
                    </p>
                  </ContactItem>

                  <ContactItem icon={<WhatsAppIcon />} label="WhatsApp">
                    <p>
                      <a
                        href="https://wa.me/6281908344114"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        +62 819-0834-4114
                      </a>
                    </p>
                  </ContactItem>

                  <ContactItem icon={<PhoneIcon />} label="Telepon">
                    <p>
                      <a href="tel:+6281908344114">0819-0834-4114</a>
                    </p>
                  </ContactItem>

                  <ContactItem icon={<InstagramIcon />} label="Instagram">
                    <p>
                      <a
                        href="https://instagram.com/penilaistandaruji"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        @penilaistandaruji
                      </a>
                    </p>
                  </ContactItem>

                  <ContactItem icon={<ClockIcon />} label="Jam Kerja">
                    <p>
                      {t("Senin – Sabtu")}: 09.00 – 17.00 WIB
                      <br />
                      {t("Minggu")}: {lang === "en" ? "Closed" : "Tutup"}
                    </p>
                  </ContactItem>
                </ul>

                <div className="contact-maps-actions">
                  <a
                    className="contact-maps-button"
                    href={GOOGLE_MAPS_SHORT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <PinIcon />
                    <span>{t("Buka di Google Maps")}</span>
                  </a>

                  <div className="contact-review-links">
                    <a
                      className="contact-review-link"
                      href={GOOGLE_MAPS_READ_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("Lihat Ulasan Google")}
                    </a>
                    <a
                      className="contact-review-link"
                      href={GOOGLE_MAPS_WRITE_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("Beri Ulasan Google")}
                    </a>
                  </div>
                </div>
              </div>

              <div className="map-container">
                <iframe
                  src={GOOGLE_MAPS_EMBED_URL}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title={t("Lokasi PT PENILAI STANDAR UJI")}
                ></iframe>
              </div>
            </div>
          </div>

          <div className="contact-cta-card">
            <div className="contact-cta-card__text">
              <h3>{t("Ingin Mengetahui Lebih Lanjut Tentang Layanan Kami?")}</h3>
              <h2>{t("Silahkan Hubungi Kami")}</h2>
            </div>
            <a
              href="https://wa.me/6281908344114"
              target="_blank"
              rel="noreferrer"
              className="contact-cta-card__button"
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}