import PageHeader from "../../components/PageHeader";
import SeoHead from "../../components/SeoHead";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/useLanguage";
import LoadingImage from "../../components/LoadingImage";
import "./Kimia.css";

const FERTILIZERS = [
  {
    slug: "pupuk-sp-36",
    id: "Pupuk Super Fosfat SP-36",
    en: "Super Phosphate SP-36 Fertilizer",
    image: "/images/products/pupuk-sp-36.webp",
  },
  {
    slug: "pupuk-fosfat-alam",
    id: "Pupuk Fosfat Alam untuk Pertanian",
    en: "Natural Phosphate Fertilizer for Agriculture",
    image: "/images/products/pupuk-fosfat-alam.webp",
  },
  {
    slug: "pupuk-kalium-klorida",
    id: "Pupuk Kalium Klorida",
    en: "Potassium Chloride Fertilizer",
    image: "/images/products/pupuk-kalium-klorida.webp",
  },
  {
    slug: "pupuk-tsp",
    id: "Pupuk Tripel Super Fosfat/TSP",
    en: "Triple Super Phosphate (TSP) Fertilizer",
    image: "/images/products/pupuk-tsp.webp",
  },
  { slug: "pupuk-npk-padat",
    id: "Pupuk NPK Padat", 
    en: "Solid NPK Fertilizer", 
    image: "/images/products/pupuk-npk-padat.webp" 
  },
  {
    slug: "pupuk-amonium-sulfat-za",
    id: "Pupuk Amonium Sulfat (ZA)",
    en: "Ammonium Sulfate (ZA) Fertilizer",
    image: "/images/products/pupuk-amonium-sulfat-za.webp",
  },
  { slug: "pupuk-urea",
    id: "Pupuk Urea", 
    en: "Urea Fertilizer", 
    image: "/images/products/pupuk-urea.webp" 
  },
  {
    slug: "pupuk-map",
    id: "Pupuk Mono Amonium Fosfat (MAP)",
    en: "Mono Ammonium Phosphate (MAP) Fertilizer",
    image: "/images/products/pupuk-map.webp",
  },
  {
    slug: "pupuk-diamonium-fosfat",
    id: "Pupuk Diamonium Fosfat",
    en: "Diammonium Phosphate Fertilizer",
    image: "/images/products/pupuk-diamonium-fosfat.webp",
  },
  {
    slug: "pupuk-urea-amonium-fosfat",
    id: "Pupuk Urea Amonium Fosfat",
    en: "Urea Ammonium Phosphate Fertilizer",
    image: "/images/products/pupuk-urea-amonium-fosfat.webp",
  },
  {
    slug: "pupuk-tripel-super-fosfat-plus-zn",
    id: "Pupuk Tripel Super Fosfat Plus-ZN",
    en: "Triple Super Phosphate Plus-ZN Fertilizer",
    image: "/images/products/pupuk-tripel-super-fosfat-plus-zn.webp",
  },
  {
    slug: "pupuk-super-fosfat-plus-zn",
    id: "Pupuk Super Fosfat Plus-ZN",
    en: "Super Phosphate Plus-ZN Fertilizer",
    image: "/images/products/pupuk-super-fosfat-plus-zn.webp",
  },
  {
    slug: "pupuk-super-fosfat-tunggal",
    id: "Pupuk Super Fosfat Tunggal",
    en: "Single Super Phosphate Fertilizer",
    image: "/images/products/pupuk-super-fosfat-tunggal.webp",
  },
  { slug: "pupuk-dolomit",
    id: "Pupuk Dolomit", 
    en: "Dolomite Fertilizer", 
    image: "/images/products/pupuk-dolomit.webp" 
  },
  {
    slug: "pupuk-borat",
    id: "Pupuk Borat",
    en: "Borate Fertilizer",
    image: "/images/products/pupuk-borat.webp",
  },
  {
    slug: "pupuk-amonium-klorida",
    id: "Pupuk Amonium Klorida",
    en: "Ammonium Chloride Fertilizer",
    image: "/images/products/pupuk-amonium-klorida.webp",
  },
  { slug: "pupuk-kiseret",
    id: "Pupuk Kiseret", 
    en: "Kieserite Fertilizer", 
    image: "/images/products/pupuk-kiseret.webp" 
  },
  {
    slug: "pupuk-kalium-sulfat",
    id: "Pupuk Kalium Sulfat",
    en: "Potassium Sulfate Fertilizer",
    image: "/images/products/pupuk-kalium-sulfat.webp",
  },
  {
    slug: "pupuk-cair-haspramin",
    id: "Pupuk Cair Hasil Samping Proses Asam Amino (Haspramin)",
    en: "Amino Acid Process By-product Liquid Fertilizer (Haspramin)",
    image: "/images/products/pupuk-cair-haspramin.webp",
  },
];

export default function Kimia() {
  const { lang } = useLanguage();
  const rowsRef = useRef(null);
  const [cardsPerRow, setCardsPerRow] = useState(() =>
    window.matchMedia("(max-width: 992px)").matches ? 2 : 3,
  );
  const ITEMS_PER_PAGE = 6;
  const totalPages = Math.ceil(FERTILIZERS.length / ITEMS_PER_PAGE);
  const [page, setPage] = useState(1);
  const cardsRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 992px)");
    const updateCardsPerRow = (event) => {
      setCardsPerRow(event.matches ? 2 : 3);
      setPage(1);
    };

    mediaQuery.addEventListener("change", updateCardsPerRow);
    return () => mediaQuery.removeEventListener("change", updateCardsPerRow);
  }, []);

  useEffect(() => {
    const rows = rowsRef.current?.querySelectorAll(".kimia-card-row");
    if (!rows || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 },
    );

    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [cardsPerRow, page]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    cardsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pageItems = FERTILIZERS.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  return (
    <section className="sector-detail-page">
      <SeoHead
        title={lang === "en" ? "Chemical Materials and Products" : "Bahan dan Produk Kimia"}
        description={
          lang === "en"
            ? "SNI laboratory testing and certification services for agricultural fertilizers and industrial chemicals (Urea, NPK, SP-36, TSP, ZA, MAP, DAP) by PT Penilai Standar Uji."
            : "Layanan pengujian dan sertifikasi SNI pupuk pertanian dan bahan kimia industri (Urea, NPK, SP-36, TSP, ZA, MAP, DAP) oleh PT Penilai Standar Uji."
        }
        canonical="/kimia"
        type="service"
        breadcrumbs={[{ label: "Bahan dan Produk Kimia", href: "/kimia" }]}
        primaryImage="/images/sectors/4-kimia.webp"
        lang={lang}
      />
      <PageHeader
        fullWidth
        title="Bahan dan Produk Kimia"
        breadcrumbs={[
          { label: "Bahan dan Produk Kimia", href: "/kimia" },
        ]}
      />
      <div className="kimia-cards" ref={cardsRef}>
        <div ref={rowsRef} className="kimia-cards__inner">
          {Array.from(
            { length: Math.ceil(pageItems.length / cardsPerRow) },
            (_, rowIndex) => {
              const rowItems = pageItems.slice(
                rowIndex * cardsPerRow,
                rowIndex * cardsPerRow + cardsPerRow,
              );

              return (
                <div
                  className={`kimia-card-row${cardsPerRow === 3 && rowItems.length === 2 ? " kimia-card-row--centered" : ""}`}
                  key={rowIndex}
                >
                  {rowItems.map((item) => (
                    <Link
                      className="kimia-card"
                      key={item.slug}
                      to={`/produk/${item.slug}`}
                      style={{ textDecoration: "none", display: "block" }}
                    >
                      <LoadingImage
                        src={item.image}
                        alt={lang === "en" ? item.en : item.id}
                        className="kimia-card__img"
                      />
                      <div className="kimia-card__overlay"></div>
                      <div className="kimia-card__content">
                        <h3 className="kimia-card__title">
                          {lang === "en" ? item.en : item.id}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              );
            },
          )}
        </div>
        {totalPages > 1 && (
          <nav className="kimia-pagination" aria-label="Pagination">
            <button
              type="button"
              className="kimia-pagination__btn"
              disabled={page === 1}
              onClick={() => handlePageChange(page - 1)}
              aria-label="Previous page"
            >
              &lsaquo;
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                type="button"
                key={p}
                className={`kimia-pagination__btn${p === page ? " kimia-pagination__btn--active" : ""}`}
                onClick={() => handlePageChange(p)}
                aria-current={p === page ? "page" : undefined}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              className="kimia-pagination__btn"
              disabled={page === totalPages}
              onClick={() => handlePageChange(page + 1)}
              aria-label="Next page"
            >
              &rsaquo;
            </button>
          </nav>
        )}
      </div>
      <Link className="sector-detail-page__back" to="/">
        {lang === "en" ? "Back to Home" : "Kembali ke Beranda"}
      </Link>
    </section>
  );
}
