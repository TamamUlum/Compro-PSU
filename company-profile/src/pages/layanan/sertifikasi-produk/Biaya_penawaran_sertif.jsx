import { Link } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import "./Biaya_penawaran_sertif.css";
import LocalizedText from "../../../components/LocalizedText";
import { useLanguage } from "../../../context/useLanguage";
import { getWhatsAppUrl } from "../../../utils/whatsapp";

export default function Biayapenawaransertif() {
  const { lang } = useLanguage();
  const whatsappUrl = getWhatsAppUrl("/layanan/sertif-produk/biaya-sertif", null, lang);

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Product Certification Fees & Quotation" : "Biaya dan Penawaran Sertifikasi Produk"}
        description={
          lang === "en"
            ? "Transparent certification fee factors and quotation inquiry procedure for SNI product certification at LSPro PT Penilai Standar Uji."
            : "Informasi komponen biaya dan prosedur pengajuan penawaran sertifikasi produk SNI di LSPro PT Penilai Standar Uji (PSU)."
        }
        canonical="/layanan/sertif-produk/biaya-sertif"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/lspro" },
          { label: "Lembaga Sertifikasi Produk", href: "/lspro" },
          { label: "Biaya dan Penawaran Sertifikasi", href: "/layanan/sertif-produk/biaya-sertif" },
        ]}
        serviceData={{
          name: lang === "en" ? "Product Certification Fees & Quotation" : "Biaya dan Penawaran Sertifikasi Produk",
          serviceType: "Product Certification Quotation",
        }}
        primaryImage="/images/services/lspro.webp"
        lang={lang}
      />
      <PageHeader
                title="Biaya dan Penawaran Sertifikasi"
        breadcrumbs={[
          { label: "Layanan" },
          { label: "Lembaga Sertifikasi Produk", href: "/lspro" },
          { label: "Biaya dan Penawaran Sertifikasi", href: "/layanan/sertif-produk/biaya-sertif" },
        ]}
      />
      <section className="service-detail--biaya-penawaran-sertif">
        <header className="product-fees__heading">
          <svg
            className="product-fees__heading-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M12 3.5 14.2 5l2.7-.1.7 2.6 2 1.8-1 2.5.5 2.7-2.3 1.5-.9 2.6-2.7-.2L12 20l-2.2-1.6-2.7.2-.9-2.6-2.3-1.5.5-2.7-1-2.5 2-1.8.7-2.6 2.7.1L12 3.5Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="m9 12 2 2 4-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <LocalizedText as="h1">Biaya dan Penawaran Sertifikasi Produk</LocalizedText>
        </header>

        <LocalizedText as="p" className="product-fees__tagline">
          Wujudkan Kepercayaan dan Tingkatkan Daya Saing Produk Anda melalui Sertifikasi Produk.
        </LocalizedText>
        <LocalizedText as="p">
          LSPro PT Penilai Standar Uji (PSU) menyediakan layanan sertifikasi produk sesuai dengan
          ruang lingkup sertifikasi yang berlaku, dengan proses yang profesional, independen,
          transparan, dan mengacu pada persyaratan standar serta ketentuan yang berlaku.
        </LocalizedText>
        <LocalizedText as="p">
          Biaya sertifikasi disesuaikan dengan jenis produk, ruang lingkup sertifikasi, skema
          sertifikasi, kebutuhan pengujian, serta tahapan evaluasi kesesuaian yang diperlukan.
        </LocalizedText>
        <LocalizedText as="p">
          Untuk memperoleh informasi lebih lanjut mengenai rincian biaya, persyaratan, dan
          penawaran sertifikasi produk, silakan menghubungi tim layanan pelanggan LSPro PSU.
        </LocalizedText>

        {/* Section Contact CTA */}
        <aside className="product-fees__consultation">
          <div className="product-fees__consultation-text">
            <div className="product-fees__consultation-heading">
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
              <LocalizedText as="h2">Konsultasikan Kebutuhan Sertifikasi Produk Anda</LocalizedText>
            </div>
            <LocalizedText as="p">
              Tim kami siap membantu memberikan informasi layanan dan penawaran sesuai kebutuhan
              sertifikasi produk Anda.
            </LocalizedText>
          </div>

          <div className="product-fees__cta-actions">
            <a
              className="product-fees__whatsapp-button"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                lang === "en"
                  ? "Consult product certification via WhatsApp"
                  : "Konsultasi sertifikasi produk via WhatsApp"
              }
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
                className="product-fees__btn-icon"
              >
                <path
                  fill="currentColor"
                  d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.05-.52-.099-.148-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.464 3.488"
                />
              </svg>
              <span>
                {lang === "en"
                  ? "Product Certification Consultation"
                  : "Konsultasi Sertifikasi Produk"}
              </span>
            </a>

            <Link
              to="/kontak"
              className="product-fees__contact-button"
              aria-label={
                lang === "en"
                  ? "Contact Admin"
                  : "Hubungi Admin"
              }
            >
              <span>{lang === "en" ? "Contact Admin" : "Hubungi Admin"}</span>
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}
