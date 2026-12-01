import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaSearch } from "react-icons/fa";
import PageHeader from "../../components/PageHeader";
import SeoHead from "../../components/SeoHead";
import LoadingImage from "../../components/LoadingImage";
import { useLanguage } from "../../context/useLanguage";
import { PRODUCT_ARTICLES } from "../../data/productArticles";
import { dataSertifikasi } from "../layanan/sertifikasi-produk/Ruang_lingkup_sertif";
import "./ProductList.css";

function getProductStandards(product) {
  const scopeIds = Array.isArray(product.scopeNos)
    ? product.scopeNos
    : [product.scopeNo];
  const rows = dataSertifikasi.filter((row) => scopeIds.includes(row.no));
  const standards = [];
  rows.forEach((row) => {
    (row.standar || []).forEach((s) => {
      const nomor = s.nomor?.trim();
      if (nomor && !standards.includes(nomor)) {
        standards.push(nomor);
      }
    });
  });
  return standards;
}

export default function ProductList() {
  const { lang } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const productsWithMeta = useMemo(
    () =>
      PRODUCT_ARTICLES.map((product) => ({
        ...product,
        standards: getProductStandards(product),
      })),
    [],
  );

  const categories = useMemo(() => {
    const map = new Map();
    productsWithMeta.forEach((p) => {
      if (!map.has(p.categoryPath)) {
        map.set(p.categoryPath, {
          path: p.categoryPath,
          labelId: p.categoryLabelId,
          labelEn: p.categoryLabelEn,
        });
      }
    });
    return Array.from(map.values());
  }, [productsWithMeta]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return productsWithMeta.filter((p) => {
      if (selectedCategory !== "all" && p.categoryPath !== selectedCategory) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        p.titleId,
        p.titleEn,
        p.categoryLabelId,
        p.categoryLabelEn,
        ...p.standards,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [productsWithMeta, searchQuery, selectedCategory]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  const totalCount = productsWithMeta.length;
  const shownCount = filteredProducts.length;

  return (
    <section className="product-list-page">
      <SeoHead
        title={lang === "en" ? "Product List" : "Daftar Produk"}
        description={
          lang === "en"
            ? "Explore all 34 certified product scopes at PT Penilai Standar Uji (PSU) across agriculture, plant products, chemicals, metals, and services."
            : "Daftar lengkap 34 ruang lingkup sertifikasi produk PT Penilai Standar Uji (PSU) meliputi sektor pertanian, tanaman, kimia, logam, dan jasa lainnya."
        }
        canonical="/produk"
        breadcrumbs={[
          { label: lang === "en" ? "Products" : "Produk", href: "/produk" },
        ]}
        lang={lang}
      />

      <PageHeader
        title={lang === "en" ? "Product List" : "Daftar Produk"}
        breadcrumbs={[
          { label: lang === "en" ? "Products" : "Produk", href: "/produk" },
        ]}
      />

      <div className="product-list-container">
        <div className="product-list-toolbar">
          <div className="product-list-search">
            <FaSearch className="product-list-search__icon" aria-hidden="true" />
            <input
              type="search"
              className="product-list-search__input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === "en"
                  ? "Search product name, SNI number, or category..."
                  : "Cari nama produk, nomor SNI, atau kategori..."
              }
              aria-label={
                lang === "en"
                  ? "Search certified products"
                  : "Cari produk sertifikasi"
              }
            />
          </div>

          <div className="product-list-filter">
            <select
              className="product-list-filter__select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label={
                lang === "en" ? "Filter by category" : "Filter kategori produk"
              }
            >
              <option value="all">
                {lang === "en" ? "All Categories" : "Semua Kategori"}
              </option>
              {categories.map((cat) => (
                <option key={cat.path} value={cat.path}>
                  {lang === "en" ? cat.labelEn : cat.labelId}
                </option>
              ))}
            </select>
          </div>

          <div className="product-list-count" aria-live="polite">
            {lang === "en"
              ? `Showing ${shownCount} of ${totalCount} products`
              : `Menampilkan ${shownCount} dari ${totalCount} produk`}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-list-grid">
            {filteredProducts.map((product) => {
              const title = lang === "en" ? product.titleEn : product.titleId;
              const category =
                lang === "en"
                  ? product.categoryLabelEn
                  : product.categoryLabelId;

              return (
                <Link
                  key={product.slug}
                  to={`/produk/${product.slug}`}
                  className="product-list-card"
                >
                  <div className="product-list-card__img-wrap">
                    <LoadingImage
                      src={product.image}
                      alt={title}
                      className="product-list-card__img"
                      loading="lazy"
                    />
                  </div>

                  <div className="product-list-card__body">
                    <span className="product-list-card__badge">{category}</span>
                    <h2 className="product-list-card__title">{title}</h2>

                    {product.standards.length > 0 && (
                      <div className="product-list-card__standards">
                        {product.standards.map((std) => (
                          <span key={std} className="product-list-card__sni">
                            {std}
                          </span>
                        ))}
                      </div>
                    )}

                    <span className="product-list-card__cta">
                      <span>
                        {lang === "en" ? "See Details" : "Lihat Detail"}
                      </span>
                      <FaArrowRight aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="product-list-empty">
            <h2>
              {lang === "en"
                ? "No matching products found"
                : "Produk tidak ditemukan"}
            </h2>
            <p>
              {lang === "en"
                ? "Try adjusting your search keywords or selecting another category."
                : "Coba ubah kata kunci pencarian atau pilih kategori produk lainnya."}
            </p>
            <button
              type="button"
              className="product-list-empty__btn"
              onClick={handleReset}
            >
              {lang === "en" ? "Reset Filter" : "Reset Filter"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
