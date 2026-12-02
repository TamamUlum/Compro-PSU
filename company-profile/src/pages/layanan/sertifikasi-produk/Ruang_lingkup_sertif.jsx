import "./Ruang_lingkup_sertif.css";
import { Link } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import LocalizedText from "../../../components/LocalizedText";
import { useLanguage } from "../../../context/useLanguage";
import { FaEye, FaFilePdf } from "react-icons/fa";
import useStickyTable from "../../../utils/useStickyTable";

import { dataSertifikasi } from "../../../data/productScopes";
import { PRODUCT_ARTICLES } from "../../../data/productArticles";

const scopeToSlug = new Map();
for (const product of PRODUCT_ARTICLES) {
  const nos = Array.isArray(product.scopeNos)
    ? product.scopeNos
    : product.scopeNo != null
      ? [product.scopeNo]
      : [];
  for (const no of nos) {
    scopeToSlug.set(no, product.slug);
  }
}


export default function RuangLingkupSertif() {
  const { lang, t } = useLanguage();
  useStickyTable(".ruang-lingkup__table");

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Product Certification Scope (SNI)" : "Ruang Lingkup Sertifikasi Produk SNI"}
        description={
          lang === "en"
            ? "Official LSPro PT Penilai Standar Uji (LSPr-051-IDN) certification scope covering agriculture, plantations, processed food, fertilizers, metallic cookware, and services."
            : "Daftar lengkap ruang lingkup sertifikasi produk SNI LSPro PT Penilai Standar Uji (LSPr-051-IDN) sektor pertanian, tanaman, kimia/pupuk, logam, dan jasa."
        }
        canonical="/layanan/sertif-produk/ruang-lingkup"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/lspro" },
          { label: "Lembaga Sertifikasi Produk", href: "/lspro" },
          { label: "Ruang Lingkup", href: "/layanan/sertif-produk/ruang-lingkup" },
        ]}
        serviceData={{
          name: lang === "en" ? "Product Certification Scope (LSPr-051-IDN)" : "Ruang Lingkup Sertifikasi Produk (LSPr-051-IDN)",
          serviceType: "SNI Product Certification Scope",
        }}
        primaryImage="/images/services/lspro.webp"
        lang={lang}
      />
      <PageHeader
        headingAs="p"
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
          <p className="ruang-lingkup__scroll-hint">
            {t("Geser tabel ke samping untuk melihat seluruh kolom.")}
          </p>
        </div>

        <div className="ruang-lingkup__content">
          <div
            className="ruang-lingkup__table-wrapper"
            role="region"
            tabIndex={0}
            aria-label={t("Ruang Lingkup Sertifikasi Produk")}
          >
            <table className="ruang-lingkup__table" lang={lang}>
              <thead>
                <tr>
                  <th scope="col" className="ruang-lingkup__col-no">
                    {t("No")}
                  </th>
                  <th scope="col" className="ruang-lingkup__col-skema">
                    {t("Skema")}
                  </th>
                  <th scope="col" className="ruang-lingkup__col-kategori">
                    {t("Kategori")}
                  </th>
                  <th scope="col" className="ruang-lingkup__col-subkategori">
                    {t("Sub Kategori")}
                  </th>
                  <th scope="col" className="ruang-lingkup__col-jenis">
                    {t("Jenis Produk/Proses/Jasa")}
                  </th>
                  <th scope="col" className="ruang-lingkup__col-sni">
                    {t("Nomor Acuan Standar")}
                  </th>
                  <th scope="col" className="ruang-lingkup__col-judul">
                    {t("Judul Acuan Standar")}
                  </th>
                  <th scope="col" className="ruang-lingkup__col-cert">
                    {t("Skema Sertifikasi")}
                  </th>
                </tr>
              </thead>

              <tbody>
                {dataSertifikasi.map((item, itemIndex) => {
                  const productSlug = scopeToSlug.get(item.no);
                  return item.standar.map((standar, index) => (
                    <tr key={`${item.no}-${itemIndex}-${standar.nomor}`}>
                      {index === 0 && (
                        <>
                          <td
                            className="ruang-lingkup__no"
                            rowSpan={item.standar.length}
                          >
                            {item.no}.
                          </td>
                          <td
                            className="ruang-lingkup__col-skema"
                            rowSpan={item.standar.length}
                          >
                            {t(item.skema)}
                          </td>
                          <td
                            className="ruang-lingkup__col-kategori"
                            rowSpan={item.standar.length}
                          >
                            {t(item.kategori)}
                          </td>
                          <td
                            className="ruang-lingkup__col-subkategori"
                            rowSpan={item.standar.length}
                          >
                            {t(item.subKategori)}
                          </td>
                          <td
                            className="ruang-lingkup__col-jenis"
                            rowSpan={item.standar.length}
                          >
                            <div className="ruang-lingkup__jenis-cell">
                              <span>{t(item.jenis)}</span>
                              {item.keterangan && (
                                <span
                                  className="ruang-lingkup__status-badge"
                                  role="note"
                                >
                                  {t(item.keterangan)}
                                </span>
                              )}
                            </div>
                          </td>
                        </>
                      )}

                      <td className="ruang-lingkup__col-sni">
                        <div className="ruang-lingkup__sni-cell">
                          <span className="ruang-lingkup__sni-code">
                            {standar.nomor}
                          </span>
                          {productSlug && (
                            <Link
                              to={`/produk/${productSlug}`}
                              className="ruang-lingkup__eye-link"
                              aria-label={`${t("Lihat detail produk")} ${t(item.jenis)}`}
                              title={`${t("Lihat detail produk")} ${t(item.jenis)}`}
                            >
                              <FaEye aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </td>
                      <td className="ruang-lingkup__col-judul">
                        {t(standar.judul)}
                      </td>

                      {index === 0 && (
                        <td
                          className="ruang-lingkup__certification-cell"
                          rowSpan={item.standar.length}
                        >
                          <div className="ruang-lingkup__certification">
                            <a
                              href={item.link}
                              download
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ruang-lingkup__download"
                              aria-label={`${t("Download dokumen")} No. ${item.no}`}
                              title={`${t("Download dokumen")} No. ${item.no}`}
                            >
                              <FaFilePdf
                                className="ruang-lingkup__download-icon"
                                aria-hidden="true"
                              />
                              <span>{t("Unduh PDF")}</span>
                            </a>
                          </div>
                        </td>
                      )}
                    </tr>
                  ));
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
