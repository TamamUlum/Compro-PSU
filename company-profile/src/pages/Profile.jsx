import "./Profile.css";
import { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import SeoHead from "../components/SeoHead";
import { useLanguage } from "../context/useLanguage";

const ABOUT_IMAGE = "/images/banners/logo-psu-banner1.webp";
const VISIMISI_IMAGE = `${import.meta.env.BASE_URL}images/banners/vis-misi-2026.webp`;

export default function Profile() {
  const { lang, t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const timelineData = [
    {
      period: "2021",
      titleId: "Pendirian PT Penilai Standar Uji (PSU)",
      titleEn: "Establishment of PT Penilai Standar Uji (PSU)",
      descId: <><strong>PT Penilai Standar Uji (PSU)</strong> resmi didirikan pada <strong>27 Agustus 2021</strong> berdasarkan <strong>Akta Pendirian Nomor 1052</strong> dan memperoleh <strong>Nomor Induk Berusaha (NIB)</strong> pada <strong>11 Oktober 2021</strong>.<br /><br />Berawal di Jakarta Timur, pendirian perusahaan ini menjadi tonggak awal komitmen PSU dalam membangun layanan penilaian kesesuaian yang kompeten, independen, dan tidak berpihak bagi industri nasional.</>,
      descEn: <><strong>PT Penilai Standar Uji (PSU)</strong> was officially established on <strong>August 27, 2021</strong> under <strong>Deed of Establishment No. 1052</strong> and obtained its <strong>Business Identification Number (NIB)</strong> on <strong>October 11, 2021</strong>.<br /><br />Founded in East Jakarta, this establishment marked the beginning of PSU's commitment to building competent, independent, and impartial conformity assessment services for national industry.</>
    },
    {
      period: "2023",
      titleId: "Pengembangan Ruang Lingkup dan Kapabilitas Layanan",
      titleEn: "Development of Service Scope and Capabilities",
      descId: <>Seiring meningkatnya kebutuhan industri terhadap jaminan mutu, PT Penilai Standar Uji terus mengembangkan kapabilitas teknis dan memperluas cakupan layanan penilaian kesesuaian.<br /><br />Pengembangan layanan mencakup bidang sertifikasi, pengujian laboratorium, kalibrasi, pelatihan teknis, serta konsultasi kepatuhan guna mendukung penerapan standar mutu dan pemenuhan persyaratan regulasi.</>,
      descEn: <>As industry demand for quality assurance grew, PT Penilai Standar Uji continuously developed its technical capabilities and expanded its conformity assessment service scope.<br /><br />Service development spans certification, laboratory testing, calibration, technical training, and compliance consulting to support quality standard implementation and regulatory compliance.</>
    },
    {
      period: "2025",
      titleId: "Penguatan Kompetensi dan Sistem Manajemen Mutu",
      titleEn: "Strengthening of Competence and Quality Management System",
      descId: <>PT Penilai Standar Uji terus memperkuat sistem manajemen mutu, kompetensi personel, serta kesiapan infrastruktur teknis untuk memastikan pelayanan penilaian kesesuaian yang konsisten, objektif, dan terpercaya.<br /><br />Pada periode ini, perusahaan semakin mempertegas komitmennya terhadap ketidakberpihakan, kerahasiaan, profesionalisme, dan kepuasan pelanggan.</>,
      descEn: <>PT Penilai Standar Uji continued strengthening its quality management system, personnel competence, and technical infrastructure readiness to ensure consistent, objective, and reliable conformity assessment services.<br /><br />During this period, the company further reinforced its commitment to impartiality, confidentiality, professionalism, and customer satisfaction.</>
    },
    {
      period: "2026",
      titleId: "Pembaruan Tata Kelola dan Penguatan Layanan Terintegrasi",
      titleEn: "Governance Renewal and Integrated Service Strengthening",
      descId: <>Tahun 2026 menjadi momentum penting bagi <strong>PT Penilai Standar Uji (PSU)</strong> melalui pembaruan anggaran dasar perusahaan berdasarkan <strong>Akta Nomor 16 tanggal 24 Februari 2026</strong> (<strong>SK Kemenkum RI No. AHU-0012661.AH.01.02.TAHUN 2026</strong>) serta pembaruan NIB pada <strong>3 Maret 2026</strong>.<br /><br />Langkah ini memperkuat tata kelola perusahaan sekaligus mendorong pengembangan layanan sertifikasi, pengujian, kalibrasi, dan pelatihan yang semakin profesional, inovatif, dan berorientasi pada kebutuhan pelanggan.</>,
      descEn: <>The year 2026 marks an important milestone for <strong>PT Penilai Standar Uji (PSU)</strong> with the corporate amendment under <strong>Deed No. 16 dated February 24, 2026</strong> (<strong>Ministry of Law Decree No. AHU-0012661.AH.01.02.TAHUN 2026</strong>) and NIB update on <strong>March 3, 2026</strong>.<br /><br />This step strengthens corporate governance while advancing certification, testing, calibration, and training services that are increasingly professional, innovative, and customer-focused.</>
    }
  ];

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Company Profile" : "Profil Perusahaan"}
        description={
          lang === "en"
            ? "Learn about PT Penilai Standar Uji (PSU), established in 2021, its milestones, vision, mission, and commitment to industrial conformity assessment."
            : "Profil lengkap PT Penilai Standar Uji (PSU), sejarah pendirian sejak 2021, visi, misi, dan komitmen penjaminan mutu produk industri nasional."
        }
        canonical="/about/profile"
        type="about"
        breadcrumbs={[{ label: lang === "en" ? "About Us" : "Tentang Kami", href: "/about/profile" }]}
        primaryImage="/images/banners/logo-psu-banner1.webp"
        lang={lang}
      />
      <PageHeader
        title="Tentang Kami"
        breadcrumbs={[{ label: "Tentang Kami", href: "/about/profile" }]}
      />
      <main className="profile-page">
        <section aria-label={t("Tentang Kami")}>
        <div className="about-showcase">
          <div className="about-showcase__portrait reveal reveal-left">
            <div className="about-showcase__img-wrapper">
              <img
                className="about-showcase__photo"
                src={ABOUT_IMAGE}
                alt={t("Kantor PT PENILAI STANDAR UJI")}
              />
            </div>
            <div className="about-showcase__overlay-text">
              <strong>{t("Akreditasi KAN")}</strong>
              <span>LSPr-051-IDN</span>
              <span>LP-1554-IDN</span>
              <span>LSSM</span>
              <span>{t("Penunjukkan Kemenperin")}</span>
              <span>{t("Penunjukkan Kemendag")}</span>
              <span>{t("Penunjukkan Kementan")}</span>
            </div>
          </div>

          <div className="about-showcase__landscape reveal reveal-right reveal-dark">
            <div className="about-showcase__text-content">
              <p>
                <strong className="about-showcase__company-name">PT PENILAI STANDAR UJI (PSU)</strong>{" "}
                {lang === "en"
                  ? "is a company operating in the conformity assessment ecosystem and providing quality support services. We offer a range of services to help industries ensure their products, processes, and services meet applicable standards and requirements."
                  : "merupakan perusahaan yang bergerak dalam ekosistem penilaian kesesuaian dan layanan pendukung mutu. Kami menyediakan berbagai layanan yang mendukung kebutuhan industri dalam memastikan produk, proses, dan layanan memenuhi standar serta persyaratan yang berlaku."}
              </p>
              <p>
                {lang === "en"
                  ? "Supported by professional, competent, and experienced personnel, PSU continues to develop its services in product certification, laboratory testing, calibration, training, and laboratory and compliance consulting."
                  : "Didukung oleh tenaga profesional, kompeten, dan berpengalaman, PSU terus mengembangkan layanan melalui sertifikasi produk, pengujian laboratorium, kalibrasi, pelatihan, serta konsultasi laboratorium dan kepatuhan."}
              </p>
              <p>
                {lang === "en"
                  ? "We are committed to delivering services with integrity, competence, independence, collaboration, and sustainability, helping industries, communities, and stakeholders improve the quality and trustworthiness of products and services."
                  : "Kami berkomitmen memberikan layanan yang integritas, kompeten, independen, kolaboratif, dan berkelanjutan untuk membantu industri, masyarakat, dan para pemangku kepentingan meningkatkan kualitas dan kepercayaan terhadap produk maupun layanan."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <h2 className="profile-page__section-title reveal reveal-dark">
        {t("Sejarah PT PENILAI STANDAR UJI (PSU)")}
      </h2>

      <div className="profile-page__intro reveal reveal-dark">
        {lang === "en" ? (
          <>
            <p><strong>PT Penilai Standar Uji (PSU)</strong> was officially established on <strong>August 27, 2021</strong> under Deed of Establishment No. 1052 in East Jakarta and obtained its Business Identification Number (NIB) on <strong>October 11, 2021</strong> as a company operating in conformity assessment and quality support services in Indonesia.</p>
            <p>Since its establishment, the company has been committed to supporting the implementation of <strong>Indonesian National Standards (SNI)</strong>, improving product and service quality, protecting consumers, and strengthening the competitiveness of national industry.</p>
            <p>As industry needs evolved and demand for quality assurance grew, PT Penilai Standar Uji has continuously enhanced its competence, expanded its service scope across certification, laboratory testing, calibration, training, and compliance consulting, and strengthened the implementation of national and international standards.</p>
            <p>In 2026, through corporate governance renewal and institutional strengthening, <strong>PT Penilai Standar Uji (PSU)</strong> continues moving forward to deliver integrated, independent, professional, and sustainable conformity assessment services.</p>
          </>
        ) : (
          <>
            <p><strong>PT Penilai Standar Uji (PSU)</strong> resmi didirikan pada <strong>27 Agustus 2021</strong> berdasarkan Akta Pendirian Nomor 1052 di Jakarta Timur dan memperoleh Nomor Induk Berusaha (NIB) pada <strong>11 Oktober 2021</strong> sebagai perusahaan yang bergerak di bidang penilaian kesesuaian serta layanan pendukung mutu di Indonesia.</p>
            <p>Sejak pendiriannya, perusahaan berkomitmen mendukung penerapan <strong>Standar Nasional Indonesia (SNI)</strong>, peningkatan mutu produk dan layanan, perlindungan konsumen, serta penguatan daya saing industri nasional.</p>
            <p>Seiring perkembangan kebutuhan industri dan tuntutan terhadap jaminan mutu, PT Penilai Standar Uji terus meningkatkan kompetensi, memperluas ruang lingkup layanan sertifikasi, pengujian laboratorium, kalibrasi, pelatihan, serta konsultasi kepatuhan dengan berlandaskan standar nasional dan internasional.</p>
            <p>Pada tahun 2026, melalui pembaruan tata kelola dan penguatan kelembagaan, <strong>PT Penilai Standar Uji (PSU)</strong> terus melangkah maju menghadirkan layanan penilaian kesesuaian yang terintegrasi, independen, profesional, dan berkelanjutan.</p>
          </>
        )}
      </div>

      <h3 className="profile-page__subtitle reveal reveal-dark">
        {t("Masa Perkembangan dan Milestones Utama")}
      </h3>

      <div className="sejarah__timeline">
        {timelineData.map((item, index) => {
          const isEven = index % 2 !== 0; 
          const isFirst = index === 0;
          const isLast = index === timelineData.length - 1;

          return (
            <div 
              key={index}
              className={`timeline-row reveal ${isEven ? 'row-right' : 'row-left'} ${isFirst ? 'row-first' : ''} ${isLast ? 'row-last' : ''}`}
            >
              {!isFirst && <div className="line-in"></div>}

              <div className="timeline-node">
                <span className="timeline-year">{item.period}</span>
              </div>

              <div className="timeline-content-wrapper">
                <div className="sejarah__timeline-content">
                  <h4>{lang === "en" ? item.titleEn : item.titleId}</h4>
                  <p>{lang === "en" ? item.descEn : item.descId}</p>
                </div>
              </div>

              {!isLast && (
                <>
                  <div className="line-out-v1"></div>
                  <div className="line-out-h"></div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <section aria-labelledby="visimisi-title" className="vision-mission-section">
        <div className="vision-mission-showcase">
          <div className="vision-mission__image-side reveal reveal-left">
            <img 
              src={VISIMISI_IMAGE} 
              alt={t("Tim bekerja sama dalam diskusi")}
              className="vision-mission__photo"
            />
          </div>

          <div className="vision-mission__text-side reveal reveal-right">
            <div className="vision-mission__header-box">
              <h2>{t("Visi & Misi")}</h2>
              <h3>PT. PENILAI STANDAR UJI</h3>
            </div>

            <div className="vision-mission__content-box">
              <h4 className="vision-mission__label">{t("Visi")}</h4>
              <p className="vision-mission__desc">
                {t("Menjadi lembaga penilaian kesesuaian dan pengembangan kompetensi yang unggul, independen, profesional, inovatif, serta terpercaya di tingkat nasional dan internasional dalam mendukung peningkatan mutu, keselamatan, keandalan, dan daya saing industri secara berkelanjutan.")}
              </p>
            </div>

            <div className="vision-mission__content-box">
              <h4 className="vision-mission__label">{t("Misi")}</h4>
              <ul className="vision-mission__list">
                <li>{t("Menyelenggarakan Layanan Penilaian Kesesuaian yang Profesional dan Terpercaya")}.</li>
                <li>{t("Menjamin Mutu, Akurasi, dan Keandalan Layanan")}.</li>
                <li>{t("Mengembangkan Kompetensi dan Profesionalisme Sumber Daya Manusia")}.</li>
                <li>{t("Mendorong Inovasi dan Transformasi Digital")}.</li>
                <li>{t("Memperkuat Kemitraan dan Daya Saing Industri Nasional")}.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="commitment-title" className="commitment-section reveal reveal-dark">
        <div className="commitment-wrapper">
          <h2 id="commitment-title" className="commitment__title">{t("KOMITMEN PSU")}</h2>
          
          <p className="commitment__desc">
            {lang === "en" ? (
              "PT Penilai Standar Uji continues striving to be a trusted partner to the industrial world through competent, objective, transparent, and sustainable conformity assessment services."
            ) : (
              "PT Penilai Standar Uji terus berupaya menjadi mitra terpercaya bagi dunia industri melalui layanan penilaian kesesuaian yang kompeten, objektif, transparan, dan berkelanjutan."
            )}
          </p>
          
          <p className="commitment__desc">
            {lang === "en" ? (
              "Grounded in experience, accreditation recognition, and the development of human resources and technology, PSU is committed to supporting improvements in product quality and the competitiveness of Indonesian industry."
            ) : (
              "Dengan berlandaskan pengalaman, pengakuan akreditasi, serta pengembangan sumber daya manusia dan teknologi, PSU berkomitmen mendukung peningkatan kualitas produk dan daya saing industri Indonesia."
            )}
          </p>
        </div>
        </section>
      </main>
    </>
  );
}