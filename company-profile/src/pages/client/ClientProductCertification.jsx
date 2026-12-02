import PageHeader from "../../components/PageHeader";
import SeoHead from "../../components/SeoHead";
import { useState } from "react";
import LocalizedText from "../../components/LocalizedText";
import { useLanguage } from "../../context/useLanguage";
import SilappWorkflowTracker from "../../components/SilappWorkflowTracker";
import {
  SILAPP_DOMAIN,
  fetchCertificateFromApi,
  renderNamaPabrik,
  getStatusBadgeClass,
} from "../../utils/silappTracker";
import "../Client.css";
import useStickyTable from "../../utils/useStickyTable";

const SUBMENU_KEY = "sertifikasi-produk";

export default function ClientProductCertification() {
  const { t } = useLanguage();
  useStickyTable(".cert-tracker__table");
  const [noSertifikat, setNoSertifikat] = useState("");
  const [results, setResults] = useState([]);
  const [workflow, setWorkflow] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchedQuery, setSearchedQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    const trimmed = noSertifikat.trim();

    if (!trimmed) {
      setErrorMsg(t("Silakan masukkan nomor sertifikat atau kode lacak terlebih dahulu."));
      setResults([]);
      setWorkflow(null);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setSearchedQuery(trimmed);

    try {
      const { status, payload } = await fetchCertificateFromApi(SUBMENU_KEY, trimmed);
      setHasSearched(true);

      if (status === 404 || !payload.found) {
        setResults([]);
        setWorkflow(null);
      } else if (status >= 400 || !payload.success) {
        setResults([]);
        setWorkflow(null);
        setErrorMsg(payload.message || t("Terjadi kesalahan saat memeriksa sertifikat."));
      } else if (payload.mode === "workflow" || payload.workflow) {
        setWorkflow(payload.workflow || payload.data?.[0]);
        setResults(Array.isArray(payload.data) ? payload.data : []);
      } else {
        setWorkflow(null);
        setResults(Array.isArray(payload.data) ? payload.data : []);
      }
    } catch {
      setHasSearched(true);
      setResults([]);
      setWorkflow(null);
      setErrorMsg(
        t("Gagal terhubung ke server. Silakan pastikan koneksi jaringan aktif dan coba beberapa saat lagi.")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setNoSertifikat("");
    setResults([]);
    setWorkflow(null);
    setHasSearched(false);
    setSearchedQuery("");
    setErrorMsg("");
  };

  return (
    <>
      <SeoHead
        title="Tracking Sertifikat Produk (SPPT SNI)"
        description="Pelacakan status keabsahan dan masa berlaku sertifikat kesesuaian produk SPPT-SNI Lembaga Sertifikasi Produk PT Penilai Standar Uji."
        canonical="/client/sertifikasi-produk"
        type="service"
        breadcrumbs={[
          { label: "Client", href: "/client/sertifikasi-produk" },
          { label: "Lembaga Sertifikasi Produk", href: "/client/sertifikasi-produk" },
        ]}
        primaryImage="/images/services/lspro.webp"
      />
      <PageHeader
        headingAs="p"
        title="Lembaga Sertifikasi Produk"
        breadcrumbs={[
          { label: "Client" },
          { label: "Lembaga Sertifikasi Produk", href: "/client/sertifikasi-produk" },
        ]}
      />
      <section className="cert-tracker">
        <div className="cert-tracker__container">
          <header className="cert-tracker__header">
            <span className="cert-tracker__eyebrow">
              <LocalizedText>Tracking Status Sertifikat</LocalizedText>
            </span>
            <LocalizedText as="h1" className="cert-tracker__title">
              Lembaga Sertifikasi Produk
            </LocalizedText>
            <LocalizedText as="p" className="cert-tracker__subtitle">
              Masukkan nomor sertifikat untuk mengecek status dan informasi sertifikat yang terdaftar pada layanan ini. Pencarian hanya menampilkan sertifikat yang sesuai dengan nomor yang diinputkan.
            </LocalizedText>
          </header>

          <div className="cert-tracker__card">
            <div className="cert-tracker__toolbar">
              <form className="cert-tracker__form" onSubmit={handleSearch}>
                <div className="cert-tracker__input-wrap">
                  <span className="cert-tracker__search-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                      <path d="M20 20L16.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    className="cert-tracker__input"
                    placeholder={t("Masukkan Nomor Sertifikat (contoh: PSU-SPPT-2026-GAHA)")}
                    value={noSertifikat}
                    onChange={(e) => setNoSertifikat(e.target.value)}
                    aria-label={t("Nomor Sertifikat")}
                  />
                  {noSertifikat && (
                    <button
                      type="button"
                      className="cert-tracker__clear"
                      onClick={handleClear}
                      aria-label={t("Bersihkan input")}
                    >
                      ×
                    </button>
                  )}
                </div>

                <button type="submit" className="cert-tracker__btn" disabled={loading}>
                  {loading ? t("Melacak...") : t("Cek Sertifikat")}
                </button>
              </form>

              {hasSearched && !errorMsg && (
                <div className="cert-tracker__meta">
                  <span>
                    {results.length} {t("sertifikat")}
                  </span>
                </div>
              )}
            </div>

            <div className="cert-tracker__format-hint">
              <LocalizedText>Contoh Nomor Sertifikat:</LocalizedText>
              <code>PSU-SPPT-2026-GAHA</code>
            </div>

            {errorMsg && (
              <div className="cert-tracker__state cert-tracker__state--error" role="alert">
                <p className="cert-tracker__state-title">{t("Perhatian")}</p>
                <p>{errorMsg}</p>
              </div>
            )}

            {/* Workflow Timeline jika hasil berupa permohonan progres */}
            {hasSearched && !errorMsg && workflow && (
              <SilappWorkflowTracker workflow={workflow} onReset={handleClear} />
            )}

            {/* Tabel Sertifikat Terbit */}
            {hasSearched && !errorMsg && !workflow && results.length === 0 && (
              <div className="cert-tracker__state cert-tracker__state--notfound">
                <p className="cert-tracker__state-title">
                  <LocalizedText>Data Sertifikat Tidak Ditemukan</LocalizedText>
                </p>
                <p>
                  {t("Nomor sertifikat")} <strong>{searchedQuery}</strong>{" "}
                  {t("tidak ditemukan pada database")} <strong>{t("Lembaga Sertifikasi Produk")}</strong>.
                </p>
              </div>
            )}

            {hasSearched && !errorMsg && !workflow && results.length > 0 && (
              <div className="cert-tracker__table-wrap">
                <table className="cert-tracker__table">
                  <thead>
                    <tr>
                      <th><LocalizedText>Nama Pabrik</LocalizedText></th>
                      <th><LocalizedText>Produk</LocalizedText></th>
                      <th><LocalizedText>Nomor SNI</LocalizedText></th>
                      <th><LocalizedText>Nomor Sertifikat</LocalizedText></th>
                      <th><LocalizedText>Terbit</LocalizedText></th>
                      <th><LocalizedText>Berlaku s.d.</LocalizedText></th>
                      <th><LocalizedText>Status</LocalizedText></th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((item) => {
                      const badgeClass = getStatusBadgeClass(item.status);
                      return (
                        <tr key={item.id || item.no_sertifikat}>
                          <td className="cert-tracker__factory">
                            {renderNamaPabrik(item.nama_pabrik)}
                          </td>
                          <td className="cert-tracker__product">{item.produk}</td>
                          <td className="cert-tracker__mono">{item.no_sni}</td>
                          <td className="cert-tracker__mono">{item.no_sertifikat}</td>
                          <td className="cert-tracker__date">{item.terbit}</td>
                          <td className="cert-tracker__date">{item.berlaku_sd || "—"}</td>
                          <td>
                            <span className={`cert-tracker__badge ${badgeClass}`}>
                              <span className="cert-tracker__badge-dot" />
                              <LocalizedText>{item.status}</LocalizedText>
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
