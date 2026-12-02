import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaFilePdf } from "react-icons/fa";
import PageHeader from "../../components/PageHeader";
import SeoHead from "../../components/SeoHead";
import LoadingImage from "../../components/LoadingImage";
import { useLanguage } from "../../context/useLanguage";
import { dataSertifikasi } from "../../data/productScopes";
import { getProductArticleBySlug } from "../../data/productArticles";
import "./ProductDetail.css";

function cleanDocumentFilename(filename) {
  if (!filename) return "";
  return String(filename)
    .trim()
    .replace(/^\d+\.\s*/, "")
    .replace(/\.(?:pdf|docx?|xlsx?)(?=\s|\(|$)/gi, "")
    .replace(
      /^(.*?\bSNI\b.*?)\s+-\s+(?:Permenperin|PBSN|Kepka|Lamp\.?|Peraturan\s+BSN)\b.*$/i,
      "$1"
    )
    .replace(/\s*-\s*(?:Permenperin|PBSN|Kepka|Lamp\.?)\s+No\.?$/i, "")
    .trim();
}

export default function ProductDetail() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();

  const product = getProductArticleBySlug(slug);

  if (!product) {
    return (
      <section className="product-detail-page product-detail-page--not-found">
        <PageHeader
          headingAs="p"
          title={lang === "en" ? "Product Not Found" : "Produk Tidak Ditemukan"}
          breadcrumbs={[
            { label: lang === "en" ? "Products" : "Produk", href: "/produk" },
            { label: lang === "en" ? "Product Detail" : "Detail Produk" },
          ]}
        />
        <div className="product-detail-container">
          <div className="product-detail-empty">
            <h1>
              {lang === "en"
                ? "Product article not found"
                : "Artikel produk tidak ditemukan"}
            </h1>
            <p>
              {lang === "en"
                ? "The requested product document is not available."
                : "Dokumen produk yang Anda cari belum tersedia."}
            </p>
            <Link className="product-detail__back-btn" to="/">
              <FaArrowLeft aria-hidden="true" />
              <span>{lang === "en" ? "Back to Home" : "Kembali ke Beranda"}</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const title = lang === "en" ? product.titleEn : product.titleId;
  const articleTitle =
    lang === "en" ? product.articleTitleEn || title : product.articleTitleId || title;
  const metaDescription =
    lang === "en"
      ? product.metaDescriptionEn || product.informasiProdukEn
      : product.metaDescriptionId || product.informasiProdukId;
  const categoryLabel =
    lang === "en" ? product.categoryLabelEn : product.categoryLabelId;
  const sections =
    lang === "en" ? product.sectionsEn : product.sectionsId;

  const scopeRows = dataSertifikasi.filter((row) =>
    Array.isArray(product.scopeNos)
      ? product.scopeNos.includes(row.no)
      : row.no === product.scopeNo,
  );

  const buildVerticalRows = (item) => {
    const formatTextField = (value) => {
      if (typeof value !== "string" || !value.trim()) return "-";
      const translated = t(value);
      return typeof translated === "string" && translated.trim()
        ? translated.trim()
        : "-";
    };

    const nomorList = (item.standar || [])
      .map((s) => s.nomor?.trim())
      .filter(Boolean);
    const judulList = (item.standar || [])
      .map((s) => (s.judul ? t(s.judul).trim() : ""))
      .filter(Boolean);

    const rows = [
      {
        atribut: t("Jenis Produk/Proses/Jasa"),
        keterangan: formatTextField(item.jenis),
      },
      {
        atribut: t("Kategori"),
        keterangan: formatTextField(item.kategori),
      },
      {
        atribut: t("Sub Kategori"),
        keterangan: formatTextField(item.subKategori),
      },
      {
        atribut: t("Judul Acuan Standar"),
        keterangan: judulList.length > 0 ? judulList.join(", ") : "-",
      },
      {
        atribut: t("Nomor Acuan Standar"),
        keterangan: nomorList.length > 0 ? nomorList.join(", ") : "-",
        isSni: true,
        sniFiles: item.sniFiles || [],
      },
      {
        atribut: t("Download Skema"),
        isDownload: true,
        link: item.link,
        jenis: item.jenis,
      },
    ];
    return rows;
  };

  const cleanedDocName = cleanDocumentFilename(product.dokumenReferensi);

  const standardDocs = [];
  const seenDocUrls = new Set();
  const fallbackStandardNumbers = [];
  for (const row of scopeRows) {
    for (const file of row.sniFiles || []) {
      if (file?.url && !seenDocUrls.has(file.url)) {
        seenDocUrls.add(file.url);
        standardDocs.push(file);
      }
    }
    for (const st of row.standar || []) {
      if (st?.nomor) fallbackStandardNumbers.push(st.nomor.trim());
    }
  }
  const fallbackStandardLabel = fallbackStandardNumbers.join(", ");
  const schemaUrl = product.pdfUrl || scopeRows[0]?.link || "";

  return (
    <section className="product-detail-page">
      <SeoHead
        title={`${articleTitle} — ${categoryLabel}`}
        description={metaDescription}
        canonical={`/produk/${product.slug}`}
        type="service"
        breadcrumbs={[
          { label: lang === "en" ? "Products" : "Produk", href: "/produk" },
          { label: categoryLabel, href: product.categoryPath },
          { label: title, href: `/produk/${product.slug}` },
        ]}
        serviceData={{
          name: articleTitle,
          description: metaDescription,
          serviceType: `SNI Product Certification — ${categoryLabel}`,
        }}
        primaryImage={product.image}
        lang={lang}
      />
      <PageHeader
        headingAs="p"
        title={title}
        breadcrumbs={[
          { label: lang === "en" ? "Products" : "Produk", href: "/produk" },
          { label: categoryLabel, href: product.categoryPath },
          { label: title },
        ]}
      />

      <div className="product-detail-container">
        <div className="product-detail-top-nav">
          <Link
            className="product-detail__back-link"
            to={product.categoryPath}
            state={{ restoreScroll: true }}
          >
            <FaArrowLeft aria-hidden="true" />
            <span>
              {lang === "en"
                ? `Back to ${categoryLabel}`
                : `Kembali ke ${categoryLabel}`}
            </span>
          </Link>
        </div>

        {/* Gambar Produk tepat di atas tabel spesifikasi produk */}
        <div className="product-article__hero-wrap">
          <LoadingImage
            src={product.image}
            alt={title}
            className="product-article__hero-img"
          />
        </div>

        {/* Bagian Kedua: Artikel Produk Satu Kolom */}
        <article className="product-article">
          <header className="product-article__header">
            <span className="product-article__category">{categoryLabel}</span>
            <h1 className="product-article__title">{articleTitle}</h1>
          </header>

          {/* Tabel ringkasan vertikal untuk seluruh halaman single product */}
          {scopeRows.length > 0 && (
            <section
              className="product-summary product-summary--vertical"
              aria-label={
                lang === "en"
                  ? "Product Certification Summary Table"
                  : "Tabel Ringkasan Informasi Produk"
              }
            >
              {scopeRows.map((item) => {
                const vRows = buildVerticalRows(item);
                return (
                  <div
                    className="product-summary__table-wrapper product-summary__table-wrapper--vertical"
                    key={item.no}
                  >
                    <table
                      className="product-summary__table product-summary__table--vertical"
                      lang={lang}
                    >
                      <thead>
                        <tr>
                          <th scope="col" className="product-summary__col-no">{t("No.")}</th>
                          <th scope="col" className="product-summary__col-attr">{t("Atribut")}</th>
                          <th scope="col">{t("Keterangan")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vRows.map((vRow, idx) => (
                          <tr key={vRow.atribut}>
                            <td className="product-summary__no">{idx + 1}</td>
                            <td className="product-summary__attr">
                              {vRow.atribut}
                            </td>
                            <td
                              className={
                                vRow.isDownload
                                  ? "product-summary__download-cell"
                                  : vRow.isSni
                                    ? "product-summary__sni"
                                    : undefined
                              }
                            >
                              {vRow.isDownload ? (
                                vRow.link ? (
                                  <a
                                    href={vRow.link}
                                    download
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="product-summary__download"
                                    aria-label={`${t("Download dokumen")} ${cleanedDocName || t(vRow.jenis)}`}
                                    title={cleanedDocName || t("Download Dokumen")}
                                  >
                                    <FaFilePdf
                                      className="product-summary__sni-icon"
                                      aria-hidden="true"
                                    />
                                    <span>{cleanedDocName || t("Unduh PDF")}</span>
                                  </a>
                                ) : (
                                  "-"
                                )
                              ) : vRow.isSni && vRow.sniFiles?.length > 0 ? (
                                <span className="product-summary__sni-links">
                                  {vRow.sniFiles.map((file, fIdx) => (
                                    <span
                                      key={file.url}
                                      className="product-summary__sni-item"
                                    >
                                      {fIdx > 0 && (
                                        <span className="product-summary__sni-sep">
                                          {lang === "en" ? " and " : " dan "}
                                        </span>
                                      )}
                                      <a
                                        href={file.url}
                                        download
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="product-summary__sni-link"
                                        aria-label={`${t("Download dokumen")} ${file.label}`}
                                        title={`${t("Download dokumen")} ${file.label}`}
                                      >
                                        <FaFilePdf
                                          className="product-summary__sni-icon"
                                          aria-hidden="true"
                                        />
                                        <span>{file.label}</span>
                                      </a>
                                    </span>
                                  ))}
                                </span>
                              ) : (
                                vRow.keterangan
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </section>
          )}

          <div className="product-article__body">
            {Array.isArray(sections) &&
              sections.map((section) => (
                <section
                  className="product-article__section"
                  key={section.heading}
                >
                  <h2>{section.heading}</h2>
                  {section.paragraphs?.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="product-article__list">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {section.subsections?.map((sub) => (
                    <div
                      className="product-article__subsection"
                      key={sub.heading}
                    >
                      <h3>{sub.heading}</h3>
                      {sub.paragraphs?.map((para, spIdx) => (
                        <p key={spIdx}>{para}</p>
                      ))}
                      {sub.bullets && sub.bullets.length > 0 && (
                        <ul className="product-article__list">
                          {sub.bullets.map((bullet, sbIdx) => (
                            <li key={sbIdx}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </section>
              ))}
          </div>

        </article>
      </div>

      <footer className="product-article__footer">
        <div
          className="product-article__source"
          role="region"
          aria-label={t("Dokumen Referensi Resmi")}
        >
          <div className="product-article__source-header">
            <FaFilePdf
              className="product-article__source-icon"
              aria-hidden="true"
            />
            <strong className="product-article__source-title">
              {t("Dokumen Referensi Resmi")}
            </strong>
          </div>

          <div className="product-article__source-actions">
            {standardDocs.length > 0 ? (
              standardDocs.map((doc) => (
                <a
                  key={doc.url}
                  href={doc.url}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="product-article__doc-btn product-article__doc-btn--standard"
                  aria-label={`${t("Download dokumen")} ${doc.label}`}
                  title={`${t("Download dokumen")} ${doc.label}`}
                >
                  <FaFilePdf
                    className="product-article__doc-icon"
                    aria-hidden="true"
                  />
                  <span>{doc.label}</span>
                </a>
              ))
            ) : (
              <span
                className="product-article__doc-btn product-article__doc-btn--standard product-article__doc-btn--disabled"
                aria-disabled="true"
                title={t("Dokumen belum tersedia")}
              >
                <FaFilePdf
                  className="product-article__doc-icon"
                  aria-hidden="true"
                />
                <span>{fallbackStandardLabel || t("Dokumen belum tersedia")}</span>
              </span>
            )}

            {schemaUrl ? (
              <a
                href={schemaUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="product-article__doc-btn product-article__doc-btn--schema"
                aria-label={`${t("Download dokumen")} ${cleanedDocName || title}`}
                title={`${t("Download dokumen")} ${cleanedDocName || title}`}
              >
                <FaFilePdf
                  className="product-article__doc-icon"
                  aria-hidden="true"
                />
                <span>{cleanedDocName || t("Download Skema")}</span>
              </a>
            ) : (
              <span
                className="product-article__doc-btn product-article__doc-btn--schema product-article__doc-btn--disabled"
                aria-disabled="true"
                title={t("Dokumen belum tersedia")}
              >
                <FaFilePdf
                  className="product-article__doc-icon"
                  aria-hidden="true"
                />
                <span>{t("Dokumen belum tersedia")}</span>
              </span>
            )}
          </div>
        </div>

        <Link
          className="product-detail__back-btn"
          to={product.categoryPath}
          state={{ restoreScroll: true }}
        >
          <FaArrowLeft aria-hidden="true" />
          <span>
            {lang === "en"
              ? `Back to ${categoryLabel}`
              : `Kembali ke ${categoryLabel}`}
          </span>
        </Link>
      </footer>
    </section>
  );
}
