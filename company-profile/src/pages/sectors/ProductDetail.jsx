import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaDownload, FaFilePdf } from "react-icons/fa";
import PageHeader from "../../components/PageHeader";
import SeoHead from "../../components/SeoHead";
import LoadingImage from "../../components/LoadingImage";
import { useLanguage } from "../../context/useLanguage";
import { dataSertifikasi } from "../layanan/sertifikasi-produk/Ruang_lingkup_sertif";
import { getProductArticleBySlug } from "../../data/productArticles";
import "./ProductDetail.css";

function cleanDocumentFilename(filename) {
  if (!filename) return "";
  return String(filename)
    .trim()
    .replace(/^\d+\.\s*/, "")
    .replace(/\.[^/.]+$/, "");
}

export default function ProductDetail() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();

  const product = getProductArticleBySlug(slug);

  if (!product) {
    return (
      <section className="product-detail-page product-detail-page--not-found">
        <PageHeader
          title={lang === "en" ? "Product Not Found" : "Produk Tidak Ditemukan"}
          breadcrumbs={[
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
    const nomorList = (item.standar || [])
      .map((s) => s.nomor?.trim())
      .filter(Boolean);
    const judulList = (item.standar || [])
      .map((s) => (s.judul ? t(s.judul).trim() : ""))
      .filter(Boolean);

    const rows = [
      {
        atribut: t("Skema"),
        keterangan: item.skema ? t(item.skema) : "-",
      },
      {
        atribut: t("Kategori"),
        keterangan: item.kategori ? t(item.kategori) : "-",
      },
      {
        atribut: t("Sub Kategori"),
        keterangan: item.subKategori ? t(item.subKategori) : "-",
      },
      {
        atribut: t("Jenis Produk/Proses/Jasa"),
        keterangan: item.jenis ? t(item.jenis) : "-",
      },
      {
        atribut: t("Nomor Acuan Standar"),
        keterangan: nomorList.length > 0 ? nomorList.join(", ") : "-",
        isSni: true,
      },
      {
        atribut: t("Judul Acuan Standar"),
        keterangan: judulList.length > 0 ? judulList.join(", ") : "-",
      },
      {
        atribut: t("Download"),
        isDownload: true,
        link: item.link,
        jenis: item.jenis,
      },
    ];
    return rows;
  };

  const cleanedDocName = cleanDocumentFilename(product.dokumenReferensi);

  return (
    <section className="product-detail-page">
      <SeoHead
        title={`${articleTitle} — ${categoryLabel}`}
        description={metaDescription}
        canonical={`/produk/${product.slug}`}
        type="article"
        breadcrumbs={[
          { label: categoryLabel, href: product.categoryPath },
          { label: title, href: `/produk/${product.slug}` },
        ]}
        primaryImage={product.image}
        lang={lang}
      />
      <PageHeader
        title={title}
        breadcrumbs={[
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
                          <th className="product-summary__col-no">No.</th>
                          <th className="product-summary__col-attr">Atribut</th>
                          <th>Keterangan</th>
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
                                vRow.isSni ? "product-summary__sni" : undefined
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
                                    title={cleanedDocName || "Download Dokumen"}
                                  >
                                    <span
                                      className="product-summary__download-icon"
                                      aria-hidden="true"
                                    >
                                      <FaDownload />
                                    </span>
                                    {cleanedDocName && (
                                      <span className="product-summary__download-label">
                                        {cleanedDocName}
                                      </span>
                                    )}
                                  </a>
                                ) : (
                                  "-"
                                )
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
        <div className="product-article__source">
          <FaFilePdf
            className="product-article__source-icon"
            aria-hidden="true"
          />
          <div>
            <strong>
              {lang === "en" ? "Official Source Document" : "Dokumen Referensi Resmi"}
            </strong>
            <span>{cleanedDocName}</span>
          </div>
        </div>

        <a
          href={product.pdfUrl}
          download
          target="_blank"
          rel="noopener noreferrer"
          className="product-detail__download-btn"
        >
          <FaDownload aria-hidden="true" />
          <span>Download Dokumen</span>
        </a>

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
