import { Link, useLocation } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import "./Keluhan_banding_sertif_sistem.css";
import LocalizedText from "../../../components/LocalizedText";
import { useLanguage } from "../../../context/useLanguage";
import { getWhatsAppUrl } from "../../../utils/whatsapp";

const SECTIONS = [
  {
    id: "keluhan",
    titleId: "Mekanisme Penanganan Keluhan (Complaints)",
    titleEn: "Complaint Handling Mechanism",
    itemsId: [
      "Setiap organisasi klien, pemangku kepentingan (stakeholder), maupun masyarakat umum berhak menyampaikan keluhan atas pelayanan, etika dan perilaku auditor, ketepatan waktu, atau aspek teknis audit yang diselenggarakan LSSM PT Penilai Standar Uji.",
      "Keluhan diajukan secara tertulis melalui surat resmi atau surat elektronik ke saluran resmi LSSM PSU dengan menyertakan identitas pengadu, kronologi kejadian, serta bukti atau rekaman pendukung yang relevan.",
      "Sekretariat LSSM PSU akan meregistrasi dan mengirimkan konfirmasi penerimaan keluhan selambat-lambatnya 3 (tiga) hari kerja sejak pengaduan diterima.",
      "Penyelidikan dan evaluasi keluhan dilakukan oleh personel yang independen, kompeten, dan tidak memiliki benturan kepentingan dengan objek atau auditor yang diadukan.",
      "Hasil investigasi dan tindakan perbaikan (korektif) akan dikomunikasikan secara resmi dan tertulis kepada pihak pengadu.",
      "Pengajuan keluhan dijamin tidak akan menimbulkan perlakuan diskriminatif atau konsekuensi negatif terhadap status sertifikasi klien.",
    ],
    itemsEn: [
      "Any client organization, stakeholder, or member of the public has the right to submit complaints regarding services, auditor conduct, responsiveness, or technical audit aspects conducted by LSSM PT Penilai Standar Uji.",
      "Complaints must be submitted in writing via official letter or email to the official LSSM PSU channels, detailing complainant identity, chronology of events, and relevant supporting evidence.",
      "The LSSM PSU Secretariat logs and issues formal acknowledgment of the complaint within 3 (three) business days of receipt.",
      "Investigation and evaluation are conducted by competent personnel who are strictly independent and have no conflict of interest with the subject or auditor being complained about.",
      "Findings, corrective actions, and conclusions are formally communicated in writing to the complainant.",
      "Submitting a complaint is guaranteed not to result in any discriminatory treatment or negative consequence toward the client's certification status.",
    ],
  },
  {
    id: "banding",
    titleId: "Mekanisme Pengajuan Banding (Appeals)",
    titleEn: "Appeals Process & Independent Panel",
    itemsId: [
      "Klien berhak mengajukan banding terhadap keputusan sertifikasi LSSM PSU, meliputi penolakan permohonan, penolakan penerbitan, pengurangan ruang lingkup, pembekuan (penangguhan), atau pencabutan sertifikat.",
      "Permohonan banding harus disampaikan secara tertulis kepada Direktur/Ketua LSSM PSU paling lambat 30 (tiga puluh) hari kalender setelah surat keputusan sertifikasi diterima oleh klien.",
      "Surat banding wajib menguraikan alasan keberatan secara substantif dan dilampiri bukti objektif pendukung.",
      "Penanganan banding diserahkan kepada Panel Banding Independen yang dibentuk khusus, beranggotakan para pakar teknis yang tidak terlibat dalam proses evaluasi maupun pengambilan keputusan sertifikasi yang dibanding.",
      "Panel Banding memeriksa dokumen, dapat memanggil para pihak untuk dengar pendapat (hearing), dan mengeluarkan rekomendasi keputusan akhir.",
      "Keputusan banding disampaikan secara tertulis kepada pemohon banding dan bersifat final pada tingkat penyelesaian internal LSSM PSU, tanpa mengurangi hak para pihak untuk menempuh jalur hukum sesuai perundang-undangan.",
    ],
    itemsEn: [
      "Clients have the right to appeal against certification decisions issued by LSSM PSU, including refusal to accept applications, refusal to grant certification, scope reductions, suspensions, or certificate revocations.",
      "Appeals must be submitted in writing to the Director/Head of LSSM PSU no later than 30 (thirty) calendar days following receipt of the certification decision notice.",
      "The appeal submission must specify the substantive grounds for objection and provide relevant objective supporting documentation.",
      "Appeals are adjudicated by an ad-hoc Independent Appeals Panel comprising competent technical experts who had no prior involvement in the evaluation or initial certification decision.",
      "The Appeals Panel reviews records, may convene formal hearings with all parties, and formulates the final ruling recommendation.",
      "The appeal resolution is formally communicated in writing and represents the final internal remedy within LSSM PSU, without prejudicing either party's statutory legal rights.",
    ],
  },
  {
    id: "kerahasiaan",
    titleId: "Komitmen Kerahasiaan & Non-Diskriminasi",
    titleEn: "Confidentiality & Non-Discrimination Commitment",
    itemsId: [
      "Seluruh informasi, dokumen pendukung, dan rekaman dalam proses penanganan keluhan dan banding diklasifikasikan sebagai dokumen rahasia.",
      "LSSM PSU menjamin identitas pengadu atau pemohon banding tidak akan dibuka kepada pihak ketiga tanpa persetujuan tertulis, kecuali diwajibkan oleh ketentuan hukum dan regulasi yang berlaku.",
      "Penanganan keluhan dan banding diawasi oleh Komite Ketidakberpihakan (Impartiality Committee) untuk menjamin objektivitas proses secara menyeluruh.",
    ],
    itemsEn: [
      "All information, supporting records, and documentation involved in complaint and appeal proceedings are strictly confidential.",
      "LSSM PSU guarantees that complainant or appellant identities will not be disclosed to third parties without written consent, unless required by statutory regulations.",
      "All complaint and appeal resolutions are overseen by the Impartiality Committee to ensure continuous fairness, integrity, and objectivity.",
    ],
  },
];

export default function Keluhanbandingsertifsistem() {
  const { lang } = useLanguage();
  const location = useLocation();
  const whatsappUrl = getWhatsAppUrl(location.pathname, null, lang);

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Complaints & Appeals (LSSM)" : "Keluhan dan Banding Sertifikasi Sistem Manajemen"}
        description={
          lang === "en"
            ? "Formal complaint handling and independent appeals procedure under ISO/IEC 17021-1 at PT Penilai Standar Uji LSSM."
            : "Mekanisme resmi penanganan keluhan dan pengajuan banding independen di Lembaga Sertifikasi Sistem Manajemen (LSSM) PT Penilai Standar Uji."
        }
        canonical="/layanan/sertif-manajemen/keluhan-banding"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/sertif-manajemen" },
          { label: "Lembaga Sertifikasi Sistem Manajemen", href: "/layanan/sertif-manajemen" },
          { label: "Keluhan dan Banding", href: "/layanan/sertif-manajemen/keluhan-banding" },
        ]}
        serviceData={{
          name: lang === "en" ? "Complaints & Appeals (LSSM)" : "Keluhan dan Banding LSSM",
          serviceType: "Management System Complaints and Appeals",
        }}
        primaryImage="/images/services/sistem-manajemen-mutu.webp"
        lang={lang}
      />
      <PageHeader
        headingAs="p"
        title="Keluhan dan Banding"
        breadcrumbs={[
          { label: "Layanan" },
          {
            label: "Lembaga Sertifikasi Sistem Manajemen",
            href: "/layanan/sertif-manajemen",
          },
          {
            label: "Keluhan dan Banding",
            href: "/layanan/sertif-manajemen/keluhan-banding",
          },
        ]}
      />

      <section className="service-detail--keluhan-banding-sertif-sistem site-container">
        <header className="keluhan-sub__heading">
          <svg
            className="keluhan-sub__heading-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" strokeWidth="2" />
            <line x1="12" y1="16" x2="12.01" y2="16" stroke="currentColor" strokeWidth="2" />
          </svg>
          <LocalizedText as="h1">
            {lang === "en"
              ? "Complaints and Appeals Procedure (LSSM)"
              : "Prosedur Keluhan dan Banding Sertifikasi Sistem Manajemen"}
          </LocalizedText>
        </header>

        <p className="keluhan-sub__tagline">
          {lang === "en"
            ? "Impartial, Transparent, and Confidential Resolution Framework in Accordance with ISO/IEC 17021-1."
            : "Mekanisme Penyelesaian yang Objektif, Transparan, Bebas Benturan Kepentingan, dan Menjaga Kerahasiaan."}
        </p>

        <div className="keluhan-sub__content-body">
          <p>
            {lang === "en"
              ? "In compliance with international accreditation standards ISO/IEC 17021-1, Lembaga Sertifikasi Sistem Manajemen (LSSM) PT Penilai Standar Uji maintains formal, documented procedures to receive, evaluate, and make decisions on complaints and appeals objectively and without discrimination."
              : "Sebagai komitmen terhadap pemenuhan standar akreditasi SNI ISO/IEC 17021-1, Lembaga Sertifikasi Sistem Manajemen (LSSM) PT Penilai Standar Uji memberlakukan prosedur tertulis yang baku untuk menerima, mengevaluasi, menindaklanjuti, dan menetapkan keputusan atas setiap keluhan maupun banding secara objektif dan non-diskriminatif."}
          </p>

          {SECTIONS.map((sec) => (
            <div key={sec.id} className="keluhan-sub__section-card">
              <h2 className="keluhan-sub__subheading">
                {lang === "en" ? sec.titleEn : sec.titleId}
              </h2>
              <ul className="keluhan-sub__list">
                {(lang === "en" ? sec.itemsEn : sec.itemsId).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}

          {/* Consultation CTA Box */}
          <div className="keluhan-sub__consultation">
            <div className="keluhan-sub__consultation-text">
              <div className="keluhan-sub__consultation-heading">
                <svg
                  className="keluhan-sub__consultation-icon"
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
                    ? "Submit Inquiry or Formal Grievance to Secretariat"
                    : "Saluran Resmi Pengaduan dan Komunikasi Sekretariat"}
                </h3>
              </div>
              <p>
                {lang === "en"
                  ? "For guidance regarding formal dispute procedures, submission formats, or status updates on active appeals, contact our customer relations officer or secretariat directly."
                  : "Untuk panduan format surat pengajuan banding, registrasi keluhan, atau pengecekan status penanganan pengaduan aktif, hubungi petugas sekretariat kami."}
              </p>
            </div>
            <div className="keluhan-sub__cta-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="keluhan-sub__btn-whatsapp"
                aria-label="Konsultasi Sistem Manajemen via WhatsApp"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                  className="keluhan-sub__btn-icon"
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
              <Link to="/kontak" className="keluhan-sub__btn-secondary">
                {lang === "en" ? "Hubungi Admin" : "Hubungi Admin"}
              </Link>
            </div>
          </div>

          {/* Related Links */}
          <div className="keluhan-sub__related">
            <h3>
              {lang === "en"
                ? "Related Management System Pages:"
                : "Informasi Terkait LSSM:"}
            </h3>
            <div className="keluhan-sub__related-links">
              <Link
                to="/layanan/sertif-manajemen/hak-kewajiban-klien"
                className="keluhan-sub__related-card"
              >
                <span className="keluhan-sub__related-title">
                  {lang === "en"
                    ? "Client Rights & Duties →"
                    : "Hak dan Kewajiban Klien →"}
                </span>
                <span className="keluhan-sub__related-desc">
                  {lang === "en"
                    ? "Rights of certified clients and compliance responsibilities."
                    : "Pedoman hak dan kewajiban klien tersertifikasi LSSM."}
                </span>
              </Link>
              <Link
                to="/layanan/sertif-manajemen/proses-sertifikasi"
                className="keluhan-sub__related-card"
              >
                <span className="keluhan-sub__related-title">
                  {lang === "en"
                    ? "Certification Workflow →"
                    : "Tahapan Proses Sertifikasi →"}
                </span>
                <span className="keluhan-sub__related-desc">
                  {lang === "en"
                    ? "Complete lifecycle: Stage 1, Stage 2, and annual audits."
                    : "Alur tahapan audit, keputusan sertifikasi, dan surveilan."}
                </span>
              </Link>
              <Link
                to="/layanan/sertif-manajemen/legalitas"
                className="keluhan-sub__related-card"
              >
                <span className="keluhan-sub__related-title">
                  {lang === "en"
                    ? "Legality & Principles →"
                    : "Legalitas & Prinsip Audit →"}
                </span>
                <span className="keluhan-sub__related-desc">
                  {lang === "en"
                    ? "Impartiality policies and institutional accreditation."
                    : "Landasan operasional dan komitmen ketidakberpihakan."}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
