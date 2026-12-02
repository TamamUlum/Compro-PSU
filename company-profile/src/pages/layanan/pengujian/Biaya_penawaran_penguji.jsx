import { Link } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import "./Biaya_penawaran_penguji.css";
import LocalizedText from "../../../components/LocalizedText";
import { useLanguage } from "../../../context/useLanguage";
import { getWhatsAppUrl } from "../../../utils/whatsapp";

export default function Biayapenawaranpenguji() {
  const { lang } = useLanguage();
  const whatsappUrl = getWhatsAppUrl("/layanan/penguji/biaya-sertif", null, lang);

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Testing Fees & Quotation" : "Biaya dan Penawaran Pengujian"}
        description={
          lang === "en"
            ? "Information on laboratory testing fees, test parameter estimation, and formal quotation requests at PT Penilai Standar Uji."
            : "Informasi tarif jasa pengujian laboratorium, parameter uji, estimasi waktu, dan permintaan penawaran resmi Laboratorium Pengujian PT Penilai Standar Uji."
        }
        canonical="/layanan/penguji/biaya-sertif"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/penguji" },
          { label: "Lembaga Pengujian", href: "/layanan/penguji" },
          { label: "Biaya dan Penawaran Pengujian", href: "/layanan/penguji/biaya-sertif" },
        ]}
        serviceData={{
          name: lang === "en" ? "Testing Fees & Quotation" : "Biaya dan Penawaran Pengujian",
          serviceType: "Laboratory Testing Quotation",
        }}
        primaryImage="/images/services/lab-pengujian.webp"
        lang={lang}
      />
      <PageHeader
        headingAs="p"
        title="Biaya dan Penawaran Pengujian"
        breadcrumbs={[
          { label: "Layanan" },
          { label: "Lembaga Pengujian", href: "/layanan/penguji" },
          { label: "Biaya dan Penawaran Pengujian", href: "/layanan/penguji/biaya-sertif" },
        ]}
      />
      <section className="service-detail--biaya-penawaran-penguji">
        <header className="testing-fees__heading">
          <svg
            className="testing-fees__heading-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M9 3.5h6M10 3.5v6.2L5.5 18a1.7 1.7 0 0 0 1.5 2.5h10a1.7 1.7 0 0 0 1.5-2.5L14 9.7V3.5M8 15h8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <LocalizedText as="h1">Biaya dan Penawaran Layanan Pengujian</LocalizedText>
        </header>

        <LocalizedText as="p" className="testing-fees__tagline">
          Solusi Pengujian Produk yang Akurat, Andal, dan Profesional.
        </LocalizedText>
        <LocalizedText as="p">
          Laboratorium PT Penilai Standar Uji (PSU) menyediakan layanan pengujian produk
          berdasarkan metode pengujian, standar acuan, serta ruang lingkup kemampuan laboratorium
          yang berlaku.
        </LocalizedText>
        <LocalizedText as="p">
          Kami berkomitmen memberikan layanan pengujian yang profesional, objektif, dan terpercaya
          untuk mendukung pemenuhan persyaratan mutu, keamanan, serta kesesuaian produk terhadap
          standar yang ditetapkan.
        </LocalizedText>
        <LocalizedText as="p">
          Biaya pengujian ditentukan berdasarkan jenis produk atau sampel, parameter pengujian,
          metode atau standar yang digunakan, jumlah sampel, serta kebutuhan teknis pengujian.
        </LocalizedText>
        <LocalizedText as="p">
          Untuk mendapatkan informasi mengenai tarif pengujian, parameter yang tersedia, estimasi
          waktu penyelesaian, dan penawaran harga, silakan menghubungi tim layanan pelanggan
          Laboratorium PSU.
        </LocalizedText>

        {/* Section Contact CTA */}
        <aside className="testing-fees__consultation">
          <div className="testing-fees__consultation-text">
            <div className="testing-fees__consultation-heading">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d="M7 3.75h8l4 4V19a1.25 1.25 0 0 1-1.25 1.25h-10.5A1.25 1.25 0 0 1 6 19V5a1.25 1.25 0 0 1 1-1.25Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.5 4v4h4M9 12h6M9 15.5h6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <LocalizedText as="h2">Dapatkan Penawaran Pengujian Sesuai Kebutuhan Anda</LocalizedText>
            </div>
            <LocalizedText as="p">
              Sampaikan jenis produk dan parameter pengujian yang dibutuhkan. Tim kami siap membantu
              memberikan informasi teknis dan penawaran biaya pengujian.
            </LocalizedText>
          </div>

          <div className="testing-fees__cta-actions">
            <a
              className="testing-fees__whatsapp-button"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                lang === "en"
                  ? "Consult testing via WhatsApp"
                  : "Konsultasi pengujian via WhatsApp"
              }
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
                className="testing-fees__btn-icon"
              >
                <path
                  fill="currentColor"
                  d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.05-.52-.099-.148-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.464 3.488"
                />
              </svg>
              <span>
                {lang === "en"
                  ? "Konsultasi Pengujian"
                  : "Konsultasi Pengujian"}
              </span>
            </a>

            <Link
              to="/kontak"
              className="testing-fees__contact-button"
              aria-label={
                lang === "en"
                  ? "Contact Admin"
                  : "Hubungi Admin"
              }
            >
              <span>{lang === "en" ? "Hubungi Admin" : "Hubungi Admin"}</span>
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}
