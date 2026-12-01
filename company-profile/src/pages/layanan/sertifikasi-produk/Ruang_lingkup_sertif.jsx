import "./Ruang_lingkup_sertif.css";
import PageHeader from "../../../components/PageHeader";
import LocalizedText from "../../../components/LocalizedText";
import { useLanguage } from "../../../context/useLanguage";
import { FaDownload } from "react-icons/fa";
import useStickyTable from "../../../utils/useStickyTable";

// Tabel start
export const dataSertifikasi = [
  {
    no: 1,
    skema: "Produk",
    kategori: "Pertanian dan Perkebunan (12)",
    subKategori: "Hasil pertanian dan perkebunan (biji kopi, beras) (12.02)",
    jenis: "Beras",
    standar: [{ nomor: "SNI 6128:2020", judul: "Beras" }],
    skemaSertifikasi: "PBSN No.4 Tahun 2021 Lampiran XVII",
    link: "/pdf/skema-lspro/01-skema-beras-pbsn-4-2021.pdf",
  },
  {
    no: 2,
    skema: "Produk",
    kategori: "Produk pertanian dan perkebunan  (12)",
    subKategori: "hasil pertanian dan perkebunan (biji kopi, beras) (12.02)  ",
    jenis: "Biji Kakao",
    standar: [
      { nomor: "SNI 2323:2008", judul: "Biji kakao" },
      { nomor: "SNI2323:2008/Amd1:2010", judul: "Biji kakao / Bijikakao -AMANDEMEN 1" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/02-skema-biji-kakao.pdf",
  },
  {
    no: 3,
    skema: "Produk",
    kategori: "Pertanian dan Perkebunan (12)",
    subKategori: "Hasil pertanian dan perkebunan (biji kopi, beras) (12.02)",
    jenis: "Biji kopi",
    standar: [
      { nomor: "SNI 2907:2008", judul: "Biji kopi" },
      // {
      //   judul: "Biji Kopi",
      // },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/03-skema-biji-kopi.pdf",
  },
  {
    no: 4,
    skema: "Produk",
    kategori: "Produk Tanaman dan Turunannya (15)",
    subKategori: "Serealia,umbi-umbiandan produkturunannya(15.01)",
    jenis: "Biskuit",
    standar: [
      { nomor: "SNI 2973:2011", judul: "Biskuit" },
      // {
      //   judul: "Biskuit",
      // },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/04-skema-biskuit.pdf",
  },
  {
    no: 5,
    skema: "Produk",
    kategori: "Produk Tanaman dan Turunannya (15)",
    subKategori: "Gula, produkgula, pati(Sugar, sugarproducts,starch) (15.03)",
    jenis: "Gula kristal putih",
    standar: [
      { nomor: "SNI 3140.3:2020", judul: "Gula kristal - Bagian 3: Putih" },
      // {
      //   judul: "Gula kristal putih",
      // },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/05-skema-gula-kristal-putih.pdf",
  },
  {
    no: 6,
    skema: "Produk",
    kategori: "Produk Tanaman dan Turunanya (15)",
    subKategori: "Gula, produkgula, pati(Sugar, sugarproducts,starch) (15.03)",
    jenis: "Gula kristalrafinasi",
    standar: [
      { nomor: "SNI 3140.2-2018", judul: "Gula kristal - Bagian2: Rafinasi" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/06-skema-gula-kristal-rafinasi.pdf",
  },
  {
    no: 7,
    skema: "Produk",
    kategori: "Produk Tanaman dan Turunanya (15)",
    subKategori: "Gula, produkgula, pati(Sugar, sugarproducts,starch) (15.03)",
    jenis: "Gula kristal mentah",
    standar: [
      { nomor: "SNI 3140.1:2020", judul: "Gula kristal mentah" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/07-skema-gula-kristal-mentah.pdf",
  },
  {
    no: 8,
    skema: "Produk",
    kategori: "Produk Tanaman dan Turunanya (15)",
    subKategori: "Kopi, teh,kakao, cokelat(Coffee, tea,cocoa) (15.06)",
    jenis: "Kopi instan",
    standar: [
      { nomor: "SNI 2983.3:2024", judul: "Kopi Instan" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/08-skema-kopi-instan.pdf",
  },
  {
    no: 9,
    skema: "Produk",
    kategori: "Produk Tanaman dan Turunannya (15)",
    subKategori: "Kopi, teh,kakao, cokelat(Coffee, tea,cocoa) (15.06)",
    jenis: "Kopi Sangrai dan Kopi Bubuk",
    standar: [
      { nomor: "SNI 8964: 2021", judul: "Kopi Sangrai dan Kopi Bubuk" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/09-skema-kopi-sangrai-dan-kopi-bubuk.pdf",
  },
  {
    no: 10,
    skema: "Produk",
    kategori: "Produk Tanaman dan Turunanya (15)",
    subKategori: "Kopi, teh,kakao, cokelat(Coffee, tea,cocoa) (15.06)",
    jenis: "Kopi gula krimer dalam kemasan",
    standar: [
      { nomor: "SNI 7708:2011", judul: "Kopi gula krimer dalam kemasan" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/10-skema-kopi-gula-krimer.pdf",
  },
  {
    no: 11,
    skema: "Produk",
    kategori: "Produk Tanaman dan Turunannya (15)",
    subKategori: "Kopi, teh,kakao, cokelat(Coffee, tea,cocoa) (15.06)",
    jenis: "Kakao Bubuk",
    standar: [
      { nomor: "SNI 3747:2024", judul: "Kakao Bubuk" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/11-skema-kakao-bubuk.pdf",
  },
  {
    no: 12,
    skema: "Produk",
    kategori: "Produk Tanaman dan Turunannya (15)",
    subKategori: "Minyak nabati,lemak, minyakbiji-bijian(Edible oils,fats, oilseeds)(15.07)",
    jenis: "Minyak goreng sawit",
    standar: [
      { nomor: "SNI 7709:2019", judul: "Minyak goreng sawit" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/12-skema-minyak-goreng-sawit.pdf",
  },
  {
    no: 13,
    skema: "Produk",
    kategori: "Produk Tanaman dan Turunannya (15)",
    subKategori: "Minyak nabati,lemak, minyak biji-bijian(Edible oils,fats, oilseeds)(15.07)",
    jenis: "Minyak goreng",
    standar: [
      { nomor: "SNI 3741:2013", judul: "Minyak goreng" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/13-skema-minyak-goreng.pdf",
  },
  {
    no: 14,
    skema: "Produk",
    kategori: "Bahan danProduk Kimia(18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk super fosfat SP - 36",
    standar: [
      { nomor: "SNI 02-3769-2005", judul: "Pupuk SP-36" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/18-skema-pupuk-sp-36.pdf",
  },
  {
    no: 15,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia(18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk fosfat alam untuk pertanian",
    standar: [
      { nomor: "SNI 02-3776-2005", judul: "Pupuk fosfat alam untuk pertanian" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/19-skema-pupuk-fosfat-alam.pdf",
  },
  {
    no: 16,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia(18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk kalium klorida",
    standar: [
      { nomor: "SNI 02-2805-2005", judul: "Pupuk kalium klorida" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/20-skema-pupuk-kalium-klorida.pdf",
  },
  {
    no: 17,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia(18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk tripel super fosfat /TSP",
    standar: [
      { nomor: "SNI 02-0086-2005", judul: "Pupuk tripel super fosfat /TSP" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/21-skema-pupuk-tsp.pdf",
  },
  {
    no: 18,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia(18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk NPK padat",
    standar: [
      { nomor: "SNI 2803:2024", judul: "Pupuk NPK padat" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/22-skema-pupuk-npk-padat.pdf",
  },
  {
    no: 19,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia(18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk amonium sulfat (ZA)",
    standar: [
      { nomor: "SNI 02-1760-2005", judul: "PPupuk amonium sulfat" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/23-skema-pupuk-amonium-sulfat-za.pdf",
  },
  {
    no: 20,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk urea",
    standar: [
      { nomor: "SNI 2801:2010", judul: "Pupuk urea" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/24-skema-pupuk-urea.pdf",
  },
  {
    no: 21,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk mono amonium fosfat (MAP)",
    standar: [
      { nomor: "SNI 02-2810-2005", judul: "Pupuk monoamonium fosfat" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/25-skema-pupuk-map.pdf",
  },
  {
    no: 22,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk diamonium fosfat",
    standar: [
      { nomor: "SNI 02-2858-2005", judul: "Pupuk diamonium fosfat" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/26-skema-pupuk-diamonium-fosfat.pdf",
  },
  {
    no: 23,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk urea amonium fosfat",
    standar: [
      { nomor: "SNI 02-2811-2005", judul: "Pupuk urea amonium fosfat" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/27-skema-pupuk-urea-amonium-fosfat.pdf",
  },
  {
    no: 24,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk tripel Super fosfat plus-Zn",
    standar: [
      { nomor: "SNI 02-2800-2005", judul: "Pupuk tripel super fosfat plus-Zn (TSP-36 Plus Zn)" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/28-skema-pupuk-tripel-super-fosfat-plus-zn.pdf",
  },
  {
    no: 25,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk super fosfat plus-Zn",
    standar: [
      { nomor: "SNI 02-4873-1998", judul: "Pupuk super fosfat plus-Zn (SP-36 Plus-Zn)" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/29-skema-pupuk-super-fosfat-plus-zn.pdf",
  },
  {
    no: 26,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk super fosfat tunggal",
    standar: [
      { nomor: "SNI 6246:2010", judul: "Pupuk super fosfat tunggal (SP-18)" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/30-skema-pupuk-super-fosfat-tunggal-sp-18.pdf",
  },
  {
    no: 27,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk dolomit",
    standar: [
      { nomor: "SNI 02-2804-2005", judul: "Pupuk dolomit" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/31-skema-pupuk-dolomit.pdf",
  },
  {
    no: 28,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk borat",
    standar: [
      { nomor: "SNI 02-4959-1999", judul: "Pupuk borat" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/32-skema-pupuk-borat.pdf",
  },
  {
    no: 29,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk amonium klorida",
    standar: [
      { nomor: "SNI 02-2581-2005", judul: "Pupuk amonium klorida" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/33-skema-pupuk-amonium-klorida.pdf",
  },
  {
    no: 30,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk kiseret",
    standar: [
      { nomor: "SNI 02-2807-1992", judul: "Pupuk kiseret" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/34-skema-pupuk-kiseret.pdf",
  },
  {
    no: 31,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk kalium sulfat",
    standar: [
      { nomor: "SNI 2809:2014", judul: "Pupuk kalium sulfat" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/35-skema-pupuk-kalium-sulfat.pdf",
  },
  {
    no: 32,
    skema: "Produk",
    kategori: "Bahan dan Produk Kimia (18)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pupuk cair hasil samping proses asam amino (Haspramin)",
    standar: [
      { nomor: "SNI 4958:2015", judul: "Pupuk cair hasil samping proses asam amino (Haspramin)" },
    ],
    skemaSertifikasi: "PBSN No. 4 Tahun 2021 Lampiran XIII",
    link: "/pdf/skema-lspro/36-skema-pupuk-cair-haspramin.pdf",
  },
  {
    no: 33,
    skema: "Produk",
    kategori: "ServicesCertification (27)",
    subKategori: "Pupuk (18.07)",
    jenis: "Pasar rakyat",
    standar: [
      { nomor: "SNI 8152:2021", judul: "Pasar rakyat" },
    ],
    skemaSertifikasi: "Peraturan BSN No. 7Tahun 2024",
    link: "/pdf/skema-lspro/37-skema-pasar-rakyat.pdf",
  },
  {
    no: 34,
    skema: "Produk",
    kategori: "Logam dan Produk Logam (20)",
    subKategori: "Peralatan Rumah Tangga dari Logam",
    jenis: "Peralatan masak (Cookware) dari logam",
    standar: [
      { nomor: "SNI 8752:2020", judul: "Peralatan Masak (Cookware) dari Logam" },
    ],
    skemaSertifikasi: "Permenperin No. 53 Tahun 2024",
    link: "/pdf/skema-lspro/38-skema-cookware-permenperin-53-2024.pdf",
  },
  {
    no: 35,
    skema: "Produk",
    kategori: "Logam dan Produk Logam (20)",
    subKategori: "Peralatan Rumah Tangga dari Logam",
    jenis: "Peralatan makan dan perlengkapan masak dari baja tahan karat (Stainless Steel Flatware)",
    standar: [
      {
        nomor: "SNI 8753:2020",
        judul: "Peralatan Makan dan Perlengkapan Masak dari Baja Tahan Karat (Stainless Steel Flatware)",
      },
    ],
    skemaSertifikasi: "Permenperin No. 53 Tahun 2024",
    link: "/pdf/skema-lspro/39-skema-flatware-permenperin-53-2024.pdf",
  },
  {
    no: 36,
    skema: "Produk",
    kategori: "Logam dan Produk Logam (20)",
    subKategori: "Peralatan Rumah Tangga dari Logam",
    jenis: "Wadah bersekat dari baja tahan karat untuk makanan (Food Tray)",
    standar: [
      {
        nomor: "SNI 9369:2025",
        judul: "Wadah bersekat dari baja tahan karat untuk makanan",
      },
    ],
    skemaSertifikasi: "Permenperin No. 1 Tahun 2026",
    link: "/pdf/skema-lspro/40-skema-food-tray-permenperin-1-2026.pdf",
  },
  // Tabel end
];

export default function Ruanglingkuppenguji() {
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