import "./Ruang_lingkup_penguji.css";
import { Link } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";
import SeoHead from "../../../components/SeoHead";
import LocalizedText from "../../../components/LocalizedText";
import { FaDownload, FaEye, FaFilePdf } from "react-icons/fa";
import { useLanguage } from "../../../context/useLanguage";
import useStickyTable from "../../../utils/useStickyTable";
import {
  ACCREDITATION_METADATA,
  accreditationScope,
} from "../../../data/accreditationScope";

const TESTING_PRODUCT_SLUG_MAP = {
  P001: "pupuk-sp-36",
  P002: "pupuk-fosfat-alam",
  P003: "pupuk-kalium-klorida",
  P004: "pupuk-tsp",
  P005: "pupuk-npk-padat",
  P006: "pupuk-amonium-sulfat-za",
  P007: "pupuk-urea",
  P008: "cookware",
  P009: "flatware",
  P010: "beras",
  P011: "minyak-goreng-sawit",
};

export default function Ruanglingkuppenguji() {
  const { lang, t } = useLanguage();
  useStickyTable(".ruang-lingkup--penguji .ruang-lingkup__table");

  const verifiedScopes = accreditationScope
    .filter((item) => item.verificationStatus === "verified")
    .map((item) => ({
      ...item,
      parameters: (item.parameters || []).filter(
        (param) => param.verificationStatus === "verified",
      ),
    }))
    .filter((item) => item.parameters.length > 0);

  return (
    <>
      <SeoHead
        title={lang === "en" ? "Testing Laboratory Scope (LP-1554-IDN)" : "Ruang Lingkup Pengujian Laboratorium (LP-1554-IDN)"}
        description={
          lang === "en"
            ? "Verified testing laboratory scope under KAN accreditation LP-1554-IDN covering agricultural fertilizers, rice, palm cooking oil, cookware, and stainless steel flatware."
            : "Daftar ruang lingkup Laboratorium Pengujian terakreditasi KAN LP-1554-IDN meliputi pupuk pertanian, beras, minyak goreng sawit, cookware, dan flatware."
        }
        canonical="/layanan/penguji/ruang-lingkup"
        type="service"
        breadcrumbs={[
          { label: "Layanan", href: "/layanan/penguji" },
          { label: "Lembaga Pengujian", href: "/layanan/penguji" },
          { label: "Ruang Lingkup", href: "/layanan/penguji/ruang-lingkup" },
        ]}
        serviceData={{
          name: lang === "en" ? "Testing Laboratory Scope (LP-1554-IDN)" : "Ruang Lingkup Pengujian (LP-1554-IDN)",
          serviceType: "Testing Laboratory (SNI ISO/IEC 17025:2017)",
        }}
        primaryImage="/images/services/lab-pengujian.webp"
        lang={lang}
      />
      <PageHeader
        title="Ruang Lingkup"
        breadcrumbs={[
          { label: "Layanan" },
          { label: "Lembaga Pengujian", href: "/layanan/penguji" },
          { label: "Ruang Lingkup", href: "/layanan/penguji/ruang-lingkup" },
        ]}
      />
      <section className="ruang-lingkup ruang-lingkup--penguji">
        <div className="ruang-lingkup__header">
          <LocalizedText as="h2">
            Ruang Lingkup Pengujian
          </LocalizedText>
        </div>

        <div
          className="ruang-lingkup__meta-card"
          aria-label={t("Sertifikat & Lampiran Akreditasi KAN")}
        >
          <div className="ruang-lingkup__meta-grid">
            <div className="ruang-lingkup__meta-item">
              <span className="ruang-lingkup__meta-label">
                {t("Nomor Akreditasi")}
              </span>
              <strong className="ruang-lingkup__meta-value">
                {ACCREDITATION_METADATA.accreditationNumber}
              </strong>
            </div>
            <div className="ruang-lingkup__meta-item">
              <span className="ruang-lingkup__meta-label">
                {t("Standar Akreditasi")}
              </span>
              <strong className="ruang-lingkup__meta-value">
                {ACCREDITATION_METADATA.standard}
              </strong>
            </div>
            <div className="ruang-lingkup__meta-item">
              <span className="ruang-lingkup__meta-label">
                {t("Bidang Pengujian")}
              </span>
              <strong className="ruang-lingkup__meta-value">
                {lang === "en"
                  ? ACCREDITATION_METADATA.testingField.en
                  : ACCREDITATION_METADATA.testingField.id}
              </strong>
            </div>
            <div className="ruang-lingkup__meta-item">
              <span className="ruang-lingkup__meta-label">
                {t("Masa Berlaku")}
              </span>
              <strong className="ruang-lingkup__meta-value">
                {ACCREDITATION_METADATA.validFrom[lang]} –{" "}
                {ACCREDITATION_METADATA.validUntil[lang]}
              </strong>
            </div>
            <div className="ruang-lingkup__meta-item">
              <span className="ruang-lingkup__meta-label">
                {t("Jumlah Produk Terakreditasi")}
              </span>
              <strong className="ruang-lingkup__meta-value">
                {t("11 Bahan / Produk")}
              </strong>
            </div>
          </div>

          <a
            href={ACCREDITATION_METADATA.documentUrl}
            download
            className="ruang-lingkup__meta-doc"
            aria-label={`${t("Unduh dokumen resmi KAN LP-1554-IDN")}`}
            title={`${t("Unduh dokumen resmi KAN LP-1554-IDN")}`}
          >
            <span className="ruang-lingkup__meta-doc-main">
              <FaFilePdf
                className="ruang-lingkup__download-icon"
                aria-hidden="true"
              />
              <span>
                <strong>{t("Sertifikat & Lampiran Akreditasi KAN")}</strong>
                <small>{ACCREDITATION_METADATA.accreditationNumber}</small>
              </span>
            </span>
            <span className="ruang-lingkup__meta-doc-action">
              <FaDownload aria-hidden="true" />
              <span>{t("Unduh PDF")}</span>
            </span>
          </a>
        </div>

        <div className="ruang-lingkup__content">
          {verifiedScopes.length === 0 ? (
            <div className="ruang-lingkup__empty" role="status">
              <p>{t("Data ruang lingkup pengujian terverifikasi belum tersedia.")}</p>
            </div>
          ) : (
            <div className="ruang-lingkup__table-wrapper">
              <table className="ruang-lingkup__table" lang={lang}>
                <thead>
                  <tr>
                    <th>{t("Bahan atau Produk yang Diuji")}</th>
                    <th>{t("Jenis Pengujian atau Sifat-Sifat yang Diukur")}</th>
                    <th>{t("Metode Pengujian, Teknik yang Digunakan")}</th>
                    <th>{t("Dokumen")}</th>
                  </tr>
                </thead>

                <tbody>
                  {verifiedScopes.map((item, itemIdx) => {
                    const productName =
                      lang === "en" ? item.product.en : item.product.display;
                    const productSlug = TESTING_PRODUCT_SLUG_MAP[item.id];
                    const productRemarks = item.remarks
                      ? lang === "en"
                        ? item.remarks.en
                        : item.remarks.display
                      : null;

                    return item.parameters.map((param, paramIdx) => {
                      const paramName =
                        lang === "en" ? param.name.en : param.name.display;

                      return (
                        <tr
                          key={param.id}
                          className={
                            itemIdx % 2 === 1
                              ? "ruang-lingkup__row--alt"
                              : undefined
                          }
                        >
                          {paramIdx === 0 && (
                            <td
                              rowSpan={item.parameters.length}
                              className="ruang-lingkup__produk"
                            >
                              <div className="ruang-lingkup__product-head">
                                <div className="ruang-lingkup__product-title">
                                  <span className="ruang-lingkup__product-num">
                                    {itemIdx + 1}.
                                  </span>
                                  <span className="ruang-lingkup__product-name">
                                    {productName}
                                  </span>
                                </div>
                                {productSlug && (
                                  <Link
                                    to={`/produk/${productSlug}`}
                                    className="ruang-lingkup__eye-link"
                                    aria-label={`${t("Lihat detail produk")} ${productName}`}
                                    title={`${t("Lihat detail produk")} ${productName}`}
                                  >
                                    <FaEye aria-hidden="true" />
                                  </Link>
                                )}
                              </div>
                              <div className="ruang-lingkup__product-meta">
                                <span className="ruang-lingkup__field-pill">
                                  {t(item.testingField)}
                                </span>
                                <span className="ruang-lingkup__page-pill">
                                  {t("Lampiran hal.")} {item.sourcePage}
                                </span>
                              </div>
                              {productRemarks && (
                                <div className="ruang-lingkup__remark" role="note">
                                  <strong>{t("Keterangan")}:</strong>{" "}
                                  <span>{productRemarks}</span>
                                </div>
                              )}
                            </td>
                          )}

                          <td className="ruang-lingkup__parameter">
                            {paramName}
                          </td>

                          <td className="ruang-lingkup__method">
                            <div className="ruang-lingkup__method-list">
                              {param.methods.map((method) => (
                                <div
                                  key={method}
                                  className="ruang-lingkup__method-item"
                                >
                                  {method}
                                </div>
                              ))}
                            </div>
                            {param.remarks && (
                              <div
                                className="ruang-lingkup__param-remark"
                                role="note"
                              >
                                <span>{t("Keterangan")}:</span>{" "}
                                <strong>{param.remarks}</strong>
                              </div>
                            )}
                          </td>

                          {paramIdx === 0 && (
                            <td
                              rowSpan={item.parameters.length}
                              className="ruang-lingkup__buku"
                            >
                              <div className="ruang-lingkup__sni ruang-lingkup__sni--stack">
                                {item.sniDocumentUrl && (
                                  <a
                                    href={item.sniDocumentUrl}
                                    className="ruang-lingkup__download"
                                    download
                                    aria-label={`${t("Download dokumen")} ${productName}`}
                                    title={`${t("Download dokumen")} ${productName}`}
                                  >
                                    <FaFilePdf
                                      className="ruang-lingkup__download-icon"
                                      aria-hidden="true"
                                    />
                                    <span>{t("Unduh SNI")}</span>
                                  </a>
                                )}
                                <a
                                  href={item.documentUrl}
                                  className="ruang-lingkup__download ruang-lingkup__download--secondary"
                                  download
                                  aria-label={`${t("Unduh dokumen resmi KAN LP-1554-IDN")} — ${productName}`}
                                  title={`${t("Unduh dokumen resmi KAN LP-1554-IDN")} — ${productName}`}
                                >
                                  <FaFilePdf
                                    className="ruang-lingkup__download-icon"
                                    aria-hidden="true"
                                  />
                                  <span>{t("Lampiran KAN")}</span>
                                </a>
                              </div>
                            </td>
                          )}
                        </tr>
                      );
                    });
                  })}
                </tbody>
              </table>
            </div>
          )}

          <p className="ruang-lingkup__legal-note">
            {t(
              "Lampiran sertifikat akreditasi ini tidak boleh digandakan kecuali seluruhnya, tanpa persetujuan tertulis dari pihak KAN.",
            )}
          </p>
        </div>
      </section>
    </>
  );
}
