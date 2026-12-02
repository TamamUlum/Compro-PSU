import PageHeader from "../../components/PageHeader";
import SeoHead from "../../components/SeoHead";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/useLanguage";
import LoadingImage from "../../components/LoadingImage";
import "./Tanaman.css";

const COMMODITIES = [
  {
    slug: "biskuit",
    id: "Biskuit",
    en: "Biscuits",
    image: "/images/products/biskuit.webp",
    descId:
      "Pengujian mikrobiologi (TPC, E. coli, Salmonella), kadar air, aktivitas air, dan kontaminan kimia sesuai SNI & BPOM.",
    descEn:
      "Microbiological testing (TPC, E. coli, Salmonella), moisture, water activity, and chemical contaminants per SNI & BPOM.",
  },
  {
    slug: "gula-kristal",
    id: "Gula Kristal",
    en: "Crystal Sugar",
    image: "/images/products/gula-kristal.webp",
    descId:
      "Analisis rendemen, warna ICUMSA, keasaman, sulfated ash, pestisida, dan logam berat untuk standar SNI gula.",
    descEn:
      "Yield, ICUMSA color, acidity, sulfated ash, pesticides, and heavy metals for crystal sugar SNI standards.",
  },
  {
    slug: "kopi-instan",
    id: "Kopi Instan",
    en: "Instant Coffee",
    image: "/images/products/kopi-instan.webp",
    descId:
      "Uji kafein, kadar air, kelarutan, aktivitas air, sensoris, mikrobiologi, oksida etilen, dan akrilamida.",
    descEn:
      "Caffeine, moisture, solubility, water activity, sensory, microbiology, ethylene oxide, and acrylamide testing.",
  },
  {
    slug: "kopi-sangrai-dan-kopi-bubuk",
    id: "Kopi Sangrai dan Kopi Bubuk",
    en: "Roasted and Ground Coffee",
    image: "/images/products/kopi-sangrai-dan-kopi-bubuk.webp",
    descId:
      "Kafein, kadar air, abu, keasaman, cupping, mikrobiologi, okratoksin A, dan logam berat per SNI kopi.",
    descEn:
      "Caffeine, moisture, ash, acidity, cupping, microbiology, ochratoxin A, and heavy metals per coffee SNI.",
  },
  {
    slug: "kopi-gula-krimer",
    id: "Kopi Gula Krimer",
    en: "Coffee, Sugar, and Creamer",
    image: "/images/products/kopi-gula-krimer.webp",
    descId:
      "Komposisi nutrisi (gula, lemak, protein), mikrobiologi, kafein, aktivitas air, pewarna & pengawet sintetis.",
    descEn:
      "Nutritional composition (sugar, fat, protein), microbiology, caffeine, water activity, synthetic colorants & preservatives.",
  },
  {
    slug: "kakao-bubuk",
    id: "Kakao Bubuk",
    en: "Cocoa Powder",
    image: "/images/products/kakao-bubuk.webp",
    descId:
      "Lemak kakao, kadar air, keasaman, kelarutan, teobromin, mikrobiologi (Salmonella, kapang), pestisida, logam berat.",
    descEn:
      "Cocoa fat, moisture, acidity, solubility, theobromine, microbiology (Salmonella, yeast/mold), pesticides, heavy metals.",
  },
  {
    slug: "minyak-goreng-sawit",
    id: "Minyak Goreng Sawit",
    en: "Palm Cooking Oil",
    image: "/images/products/minyak-goreng-sawit.webp",
    descId:
      "Bilangan asam (FFA), peroksida, anisidin, kadar air, warna Lovibond, profil asam lemak, 3-MCPD, GE, logam berat.",
    descEn:
      "FFA, peroxide, anisidine, moisture, Lovibond color, fatty acid profile, 3-MCPD, GE, and heavy metals.",
  },
  {
    slug: "minyak-goreng",
    id: "Minyak Goreng",
    en: "Cooking Oil",
    image: "/images/products/minyak-goreng.webp",
    descId:
      "Parameter kimia (bilangan asam, peroksida, anisidin, yodium), sensoris, mikrobiologi, pestisida, logam berat.",
    descEn:
      "Chemical parameters (acid value, peroxide, anisidine, iodine), sensory, microbiology, pesticides, heavy metals.",
  },
];

export default function Tanaman() {
  const { lang } = useLanguage();
  const rowsRef = useRef(null);
  const [cardsPerRow, setCardsPerRow] = useState(() =>
    window.matchMedia("(max-width: 992px)").matches ? 2 : 3
  );
  const title =
    lang === "en" ? "Plant Products and Derivatives" : "Produk Tanaman";

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 992px)");
    const updateCardsPerRow = (event) => {
      setCardsPerRow(event.matches ? 2 : 3);
    };

    mediaQuery.addEventListener("change", updateCardsPerRow);
    return () => mediaQuery.removeEventListener("change", updateCardsPerRow);
  }, []);

  useEffect(() => {
    const rows = rowsRef.current?.querySelectorAll(".tanaman-card-row");
    if (!rows) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );

    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [cardsPerRow]);

  return (
    <section className="sector-detail-page">
      <SeoHead
        title={title}
        description={
          lang === "en"
            ? "Testing and SNI certification services for plant-based and derivative commodities (coffee, cocoa, sugar, palm oil, biscuits) by PT Penilai Standar Uji."
            : "Layanan pengujian dan sertifikasi mutu produk olahan tanaman dan turunan nabati (kopi, kakao, gula, minyak sawit, biskuit) oleh PT Penilai Standar Uji."
        }
        canonical="/tanaman"
        type="service"
        breadcrumbs={[{ label: title, href: "/tanaman" }]}
        primaryImage="/images/sectors/2-tanaman.webp"
        lang={lang}
      />
      <PageHeader
        fullWidth
        title={title}
        breadcrumbs={[
          { label: title, href: "/tanaman" },
        ]}
      />
      <div className="tanaman-cards" ref={rowsRef}>
        {Array.from(
          { length: Math.ceil(COMMODITIES.length / cardsPerRow) },
          (_, rowIndex) => {
            const rowItems = COMMODITIES.slice(
              rowIndex * cardsPerRow,
              rowIndex * cardsPerRow + cardsPerRow
            );

            return (
              <div
                className={`tanaman-card-row${cardsPerRow === 3 && rowItems.length === 2 ? " tanaman-card-row--centered" : ""}`}
                key={rowIndex}
              >
                {rowItems.map((item) => (
                  <Link
                    className="tanaman-card"
                    key={item.slug}
                    to={`/produk/${item.slug}`}
                    style={{ textDecoration: "none", display: "block" }}
                  >
                    <LoadingImage
                      src={item.image}
                      alt={lang === "en" ? item.en : item.id}
                      className="tanaman-card__img"
                    />
                    <div className="tanaman-card__overlay"></div>
                    <div className="tanaman-card__content">
                      <h3 className="tanaman-card__title">
                        {lang === "en" ? item.en : item.id}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            );
          }
        )}
      </div>
      <Link className="sector-detail-page__back" to="/">
        {lang === "en" ? "Back to Home" : "Kembali ke Beranda"}
      </Link>
    </section>
  );
}
