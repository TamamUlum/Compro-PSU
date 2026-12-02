import { Link, useLocation } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import "./Exhouse_training.css";
import LocalizedText from "../../../components/LocalizedText";
import { useLanguage } from "../../../context/useLanguage";
import { getWhatsAppUrl } from "../../../utils/whatsapp";

export default function ExhouseTraining() {
  const { lang } = useLanguage();
  const location = useLocation();
  const whatsappUrl = getWhatsAppUrl(location.pathname, null, lang);

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Exhouse Training & Lab Workshop" : "Program Exhouse Training & Workshop"}
        description={
          lang === "en"
            ? "Intensive off-site laboratory workshop and practical instrumentation training at accredited testing facilities by PT Penilai Standar Uji."
            : "Program Exhouse Training praktik langsung pengujian laboratorium, kalibrasi instrumen, dan verifikasi metode uji bersama PT Penilai Standar Uji."
        }
        canonical="/layanan/pelatihan/exhouse-training"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/pelatihan" },
          { label: "Lembaga Pelatihan", href: "/layanan/pelatihan" },
          { label: "Exhouse Training", href: "/layanan/pelatihan/exhouse-training" },
        ]}
        serviceData={{
          name: "Exhouse Training",
          serviceType: "Practical Laboratory Workshop",
        }}
        primaryImage="/images/services/pelatihan.webp"
        lang={lang}
      />
      <PageHeader
        headingAs="p"
        title="Exhouse Training"
        breadcrumbs={[
          { label: "Layanan" },
          { label: "Lembaga Pelatihan", href: "/layanan/pelatihan" },
          {
            label: "Exhouse Training",
            href: "/layanan/pelatihan/exhouse-training",
          },
        ]}
      />

      <section className="service-detail--exhouse-training site-container">
        <header className="exhouse-sub__heading">
          <svg
            className="exhouse-sub__heading-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <LocalizedText as="h1">
            {lang === "en"
              ? "Exhouse Training (Off-Site & Lab Workshop)"
              : "Program Pelatihan Praktik & Laboratorium (Exhouse Training)"}
          </LocalizedText>
        </header>

        <p className="exhouse-sub__tagline">
          {lang === "en"
            ? "Hands-on Laboratory Practice, Metrology Instrumentation, and Method Validation at Accredited Testing Facilities."
            : "Praktik Langsung Pengujian Laboratorium, Instrumentasi Kalibrasi, dan Verifikasi Metode di Fasilitas Terakreditasi."}
        </p>

        <div className="exhouse-sub__content-body">
          <p>
            {lang === "en"
              ? "Exhouse Training by PT Penilai Standar Uji (PSU) is an intensive, practical workshop program conducted off-site at accredited testing laboratories and partner specialized facilities. This program provides participants with direct, hands-on experience using modern analytical instruments, testing apparatus, and calibration standards under the supervision of senior technical practitioners."
              : "Program Exhouse Training oleh PT Penilai Standar Uji (PSU) merupakan pelatihan praktik intensif yang diselenggarakan di fasilitas laboratorium pengujian dan kalibrasi terakreditasi milik PSU maupun sentra pengujian mitra. Program ini memberikan pengalaman praktik langsung kepada peserta dalam mengoperasikan instrumen analitis modern, peralatan uji standar, serta fasilitas kalibrasi di bawah supervisi langsung praktisi dan analis teknis senior."}
          </p>

          <p>
            {lang === "en"
              ? "Unlike traditional theoretical seminars, Exhouse Training focuses on direct laboratory operations, measurement uncertainty calculation, equipment verification, troubleshooting test anomalies, and validating test results in strict compliance with ISO/IEC 17025 standards."
              : "Berbeda dari seminar teori konvensional, Exhouse Training menitikberatkan pada keterampilan teknis lapangan: pengoperasian instrumen, estimasi ketidakpastian pengukuran, verifikasi peralatan, identifikasi anomali hasil uji, serta pemenuhan Good Laboratory Practice berbasis SNI ISO/IEC 17025."}
          </p>

          <h2 className="exhouse-sub__subheading">
            {lang === "en"
              ? "Core Laboratory & Workshop Training Topics"
              : "Fokus Bidang Pelatihan Praktik Laboratorium"}
          </h2>
          <ul className="exhouse-sub__list">
            <li>
              <strong>
                {lang === "en"
                  ? "Practical Testing for Consumer & Industrial Goods:"
                  : "Praktik Pengujian Produk Konsumen & Industri:"}
              </strong>{" "}
              {lang === "en"
                ? "Physical, mechanical, flammability, and migration testing for toys (SNI ISO 8124), garment tensile and colorfastness, footwear adhesion/flexing, ceramic tableware durability, and audio/video safety testing."
                : "Pengujian mekanik, fisik, sifat mudah terbakar, dan migrasi zat pada mainan anak (SNI ISO 8124), uji kuat tarik & ketahanan luntur kain/pakaian, fleksibilitas & ketahanan rekat alas kaki, uji ketahanan tableware keramik, serta uji keselamatan peralatan elektronika audio/video."}
            </li>
            <li>
              <strong>
                {lang === "en"
                  ? "Calibration & Metrology Bench Practice:"
                  : "Praktik Instrumentasi & Kalibrasi Metrologi:"}
              </strong>{" "}
              {lang === "en"
                ? "Calibration techniques for mass & analytical balances, thermal enclosures (ovens, incubators), pressure gauges, dimensional metrology (calipers, micrometers), and electrical testing instruments."
                : "Teknik kalibrasi neraca analitis & anak timbangan, oven/inkubator/suhu, pressure gauge & transmitter, instrumen dimensi (caliper, mikrometer), serta instrumentasi kelistrikan (multimeter & power analyzer)."}
            </li>
            <li>
              <strong>
                {lang === "en"
                  ? "ISO/IEC 17025 Technical Competence:"
                  : "Kompetensi Teknis SNI ISO/IEC 17025:"}
              </strong>{" "}
              {lang === "en"
                ? "Method validation/verification, measurement uncertainty calculation, quality control charts, proficiency testing participation, and equipment intermediate checks."
                : "Validasi & verifikasi metode pengujian, estimasi ketidakpastian pengukuran (measurement uncertainty), penyusunan control chart QC, keikutsertaan uji banding antarlaboratorium, dan uji antara peralatan."}
            </li>
            <li>
              <strong>
                {lang === "en"
                  ? "Equipment Maintenance & Calibration Troubleshooting:"
                  : "Pemeliharaan & Pemecahan Masalah Alat Uji:"}
              </strong>{" "}
              {lang === "en"
                ? "Preventive maintenance, drift detection, trace-level calibration records, and laboratory safety handling."
                : "Pemeliharaan preventif, deteksi pergeseran (drift) alat, dokumentasi rekaman kalibrasi tertelusur, serta tata kelola keselamatan dan kesehatan kerja (K3) laboratorium."}
            </li>
          </ul>

          <h2 className="exhouse-sub__subheading">
            {lang === "en"
              ? "Key Advantages of Exhouse Training"
              : "Keunggulan Program Exhouse Training PSU"}
          </h2>
          <div className="exhouse-sub__grid">
            <div className="exhouse-sub__feature-card">
              <div className="exhouse-sub__feature-number">01</div>
              <h3>
                {lang === "en"
                  ? "Accredited Lab Facilities"
                  : "Fasilitas Lab Terakreditasi"}
              </h3>
              <p>
                {lang === "en"
                  ? "Participants train directly using high-precision instruments and accredited testing apparatus under real working conditions."
                  : "Peserta berlatih langsung menggunakan instrumen presisi tinggi dan peralatan uji di laboratorium terakreditasi dalam kondisi operasional riil."}
              </p>
            </div>
            <div className="exhouse-sub__feature-card">
              <div className="exhouse-sub__feature-number">02</div>
              <h3>
                {lang === "en"
                  ? "Real Test Specimens"
                  : "Spesimen Pengujian Riil"}
              </h3>
              <p>
                {lang === "en"
                  ? "Practical sessions utilize genuine product samples, simulating realistic industrial testing challenges and troubleshooting."
                  : "Sesi praktik menggunakan sampel produk nyata dari berbagai industri, mensimulasikan tantangan pengujian dan pemecahan masalah riil."}
              </p>
            </div>
            <div className="exhouse-sub__feature-card">
              <div className="exhouse-sub__feature-number">03</div>
              <h3>
                {lang === "en"
                  ? "Senior Technical Mentors"
                  : "Instruktur Praktisi Senior"}
              </h3>
              <p>
                {lang === "en"
                  ? "Direct guidance from certified laboratory analysts, metrologists, and technical assessors with decades of field experience."
                  : "Bimbingan langsung dari analis laboratorium bersertifikat, ahli metrologi, dan asesor teknis dengan jam terbang industri yang tinggi."}
              </p>
            </div>
            <div className="exhouse-sub__feature-card">
              <div className="exhouse-sub__feature-number">04</div>
              <h3>
                {lang === "en"
                  ? "Competency Certification"
                  : "Sertifikat Pelatihan Resmi"}
              </h3>
              <p>
                {lang === "en"
                  ? "Graduates receive an official Certificate of Competence / Completion issued by PT Penilai Standar Uji."
                  : "Peserta yang menyelesaikan program dan evaluasi praktik memperoleh Sertifikat Pelatihan resmi dari PT Penilai Standar Uji."}
              </p>
            </div>
          </div>

          {/* Consultation CTA Box */}
          <div className="exhouse-sub__consultation">
            <div className="exhouse-sub__consultation-text">
              <div className="exhouse-sub__consultation-heading">
                <svg
                  className="exhouse-sub__consultation-icon"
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
                    ? "Register or Inquire for Upcoming Exhouse Workshops"
                    : "Konsultasi & Pendaftaran Jadwal Exhouse Training"}
                </h3>
              </div>
              <p>
                {lang === "en"
                  ? "Exhouse training batches have limited seats to guarantee hands-on laboratory time for each participant. Connect with our training coordinator to check schedule availability, lab facility locations, and course syllabi."
                  : "Jumlah peserta setiap angkatan pelatihan exhouse dibatasi agar setiap peserta mendapatkan kesempatan praktik instrumen yang maksimal. Hubungi koordinator pelatihan kami untuk mengetahui jadwal terdekat, lokasi lab, dan silabus lengkap."}
              </p>
            </div>
            <div className="exhouse-sub__cta-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="exhouse-sub__btn-whatsapp"
                aria-label="Hubungi kami melalui WhatsApp untuk konsultasi Exhouse Training"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                  className="exhouse-sub__btn-icon"
                >
                  <path
                    fill="currentColor"
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.05-.52-.099-.148-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.464 3.488"
                  />
                </svg>
                <span>
                  {lang === "en"
                    ? "Konsultasi Exhouse Training"
                    : "Konsultasi Exhouse Training"}
                </span>
              </a>
              <Link to="/kontak" className="exhouse-sub__btn-secondary">
                {lang === "en" ? "Hubungi Admin" : "Hubungi Admin"}
              </Link>
            </div>
          </div>

          {/* Related Links */}
          <div className="exhouse-sub__related">
            <h3>
              {lang === "en"
                ? "Other Training Programs:"
                : "Program Pelatihan Lainnya:"}
            </h3>
            <div className="exhouse-sub__related-links">
              <Link
                to="/layanan/pelatihan/general-training"
                className="exhouse-sub__related-card"
              >
                <span className="exhouse-sub__related-title">
                  General Training →
                </span>
                <span className="exhouse-sub__related-desc">
                  {lang === "en"
                    ? "Public courses on ISO standards and audit management."
                    : "Pelatihan publik reguler pemahaman standar SNI ISO."}
                </span>
              </Link>
              <Link
                to="/layanan/pelatihan/inhouse-training"
                className="exhouse-sub__related-card"
              >
                <span className="exhouse-sub__related-title">
                  Inhouse Training →
                </span>
                <span className="exhouse-sub__related-desc">
                  {lang === "en"
                    ? "Customized corporate training at your facility."
                    : "Pelatihan khusus in-company di fasilitas organisasi Anda."}
                </span>
              </Link>
              <Link
                to="/layanan/pelatihan"
                className="exhouse-sub__related-card"
              >
                <span className="exhouse-sub__related-title">
                  Training Centre →
                </span>
                <span className="exhouse-sub__related-desc">
                  {lang === "en"
                    ? "Comprehensive training programs & accreditations."
                    : "Informasi lengkap seluruh program pelatihan PSU."}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
