import "./Ruang_lingkup_sertif.css";
import PageHeader from "../../../components/PageHeader";
import LocalizedText from "../../../components/LocalizedText";
import { useLanguage } from "../../../context/useLanguage";
import { FaDownload } from "react-icons/fa";
import useStickyTable from "../../../utils/useStickyTable";

import { dataSertifikasi } from "../../../data/productScopes";


export default function RuangLingkupSertif() {
  const { lang, t } = useLanguage();
  useStickyTable(".ruang-lingkup__table");

  return (
    <>
      <PageHeader
        title="Ruang Lingkup"
        breadcrumbs={[
          { label: "Layanan" },
          {
            label: "Lembaga Sertifikasi Produk",
            href: "/layanan/sertif-produk",
          },
          {
            label: "Ruang Lingkup",
            href: "/layanan/sertif-produk/ruang-lingkup",
          },
        ]}
      />
      <section className="ruang-lingkup">
      <div className="ruang-lingkup__header">
        <LocalizedText as="h1">
          Ruang Lingkup Sertifikasi Produk
        </LocalizedText>
      </div>

      <div className="ruang-lingkup__content">
        <div className="ruang-lingkup__table-wrapper">
          <table className="ruang-lingkup__table" lang={lang}>
            <thead>
              <tr>
                <th>{t("No")}</th>
                <th>{t("Skema")}</th>
                <th>{t("Kategori")}</th>
                <th>{t("Sub Kategori")}</th>
                <th>{t("Jenis Produk/Proses/Jasa")}</th>
                <th>{t("Nomor Acuan Standar")}</th>
                <th>{t("Judul Acuan Standar")}</th>
                <th>{t("Skema Sertifikasi")}</th>
              </tr>
            </thead>

            <tbody>
              {dataSertifikasi.map((item, itemIndex) =>
                item.standar.map((standar, index) => (
                  <tr key={`${item.no}-${itemIndex}-${standar.nomor}`}>
                    {index === 0 && (
                      <>
                        <td
                          className="ruang-lingkup__no"
                          rowSpan={item.standar.length}
                        >
                          {item.no}.
                        </td>
                        <td rowSpan={item.standar.length}>{t(item.skema)}</td>
                        <td rowSpan={item.standar.length}>{t(item.kategori)}</td>
                        <td rowSpan={item.standar.length}>{t(item.subKategori)}</td>
                        <td rowSpan={item.standar.length}>{t(item.jenis)}</td>
                      </>
                    )}

                    <td>{standar.nomor}</td>
                    <td>{t(standar.judul)}</td>

                    {index === 0 && (
                      <td rowSpan={item.standar.length}>
                        <div className="ruang-lingkup__certification">
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ruang-lingkup__download"
                            aria-label={`${t("Download dokumen")} No. ${item.no}`}
                            title={`${t("Download")} No. ${item.no}`}
                          >
                            <FaDownload />
                          </a>
                        </div>
                      </td>
                    )}
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </div>
      </section>
    </>
  );
}
