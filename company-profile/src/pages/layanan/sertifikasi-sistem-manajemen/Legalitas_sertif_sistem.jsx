import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import "./Legalitas_sertif_sistem.css";
import LocalizedText from "../../../components/LocalizedText";
import LegalitasButtons from "../../../components/LegalitasButtons";
import { useLanguage } from "../../../context/useLanguage";

export default function Legalitassertifsistem() {
  const { lang } = useLanguage();

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Management System Certification Body Legality" : "Legalitas Lembaga Sertifikasi Sistem Manajemen"}
        description={
          lang === "en"
            ? "Legal entity documentation and Business Identification Number (NIB) of PT Penilai Standar Uji Management System Certification Body."
            : "Informasi legalitas usaha dan Nomor Induk Berusaha (NIB) Lembaga Sertifikasi Sistem Manajemen (LSSM) PT Penilai Standar Uji."
        }
        canonical="/layanan/sertif-manajemen/legalitas"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/sertif-manajemen" },
          { label: "Lembaga Sertifikasi Sistem Manajemen", href: "/layanan/sertif-manajemen" },
          { label: "Legalitas", href: "/layanan/sertif-manajemen/legalitas" },
        ]}
        serviceData={{
          name: lang === "en" ? "LSSM Legality" : "Legalitas Lembaga Sertifikasi Sistem Manajemen",
          serviceType: "Management System Certification Body",
        }}
        primaryImage="/images/services/sistem-manajemen-mutu.webp"
        lang={lang}
      />
      <PageHeader
                title="Legalitas"
        breadcrumbs={[
          { label: "Layanan" },
          { label: "Lembaga Sertifikasi Sistem Manajemen", href: "/layanan/sertif-manajemen" },
          { label: "Legalitas", href: "/layanan/sertif-manajemen/legalitas" },
        ]}
      />
      <section className="service-detail--legalitas-sertif-sistem">
      <LocalizedText as="h1">Legalitas</LocalizedText>
      <LegalitasButtons />
      </section>
    </>
  );
}
