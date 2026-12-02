// Seluruh data artikel produk bersumber langsung dari dokumen PDF resmi
// pada direktori /public/pdf/skema-lspro/ tanpa penambahan klaim di luar dokumen.

export const PRODUCT_ARTICLES = [
  {
    "slug": "beras",
    "scopeNo": 1,
    "categoryPath": "/pertanian",
    "categoryLabelId": "Pertanian dan Perkebunan",
    "categoryLabelEn": "Agriculture and Plantation",
    "titleId": "Beras",
    "titleEn": "Rice",
    "articleTitleId": "Sertifikasi Produk Beras (SNI 6128:2020): Ruang Lingkup, Persyaratan, dan Alur Penilaian Kesesuaian",
    "articleTitleEn": "Rice Product Certification (SNI 6128:2020): Scope, Requirements, and Conformity Assessment",
    "metaDescriptionId": "Panduan resmi sertifikasi produk Beras (SNI 6128:2020) berdasarkan Skema LSPro dan Lampiran XVII PBSN No. 4 Tahun 2021 meliputi persyaratan dokumen, audit, dan uji mutu.",
    "metaDescriptionEn": "Official guide to Rice product certification (SNI 6128:2020) under LSPro Scheme and Appendix XVII of BSN Regulation No. 4 of 2021.",
    "image": "/images/products/beras.webp",
    "informasiProdukId": "Beras adalah hasil utama penggilingan padi (Oryza sativa L.) dengan seluruh lapisan sekam terkelupas serta lembaga, dedak, dan bekatul dipisahkan sesuai SNI 6128:2020.",
    "informasiProdukEn": "Rice is the main product of milling paddy (Oryza sativa L.) with husk removed and germ, bran, and polishings separated per SNI 6128:2020.",
    "dokumenReferensi": "1. Skema Beras - PBSN 4 Nomor 2021.pdf",
    "pdfUrl": "/pdf/skema-lspro/01-skema-beras-pbsn-4-2021.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Karakteristik Beras",
        "paragraphs": [
          "Berdasarkan dokumen skema sertifikasi resmi LSPro/PSN-SKEMA-22 (Sub Kelompok Produk Pertanian dan Perkebunan), beras adalah hasil utama yang diperoleh dari proses penggilingan padi (Oryza sativa L.) dengan seluruh lapisan sekamnya terkelupas serta seluruh atau sebagian lembaga, lapisan dedak, dan bekatulnya telah dipisahkan, baik berupa butir beras utuh, beras kepala, beras patah, maupun menir, yang mencakup kategori beras premium (mutu terbaik) dan beras medium (mutu baik).",
          "Dalam pelaksanaan sertifikasi produk, Beras dinilai kesesuaiannya terhadap SNI 6128:2020 Beras melalui skema sertifikasi Tipe 5 yang menggabungkan asesmen proses produksi, penilaian sistem manajemen mutu, serta pengujian contoh produk di laboratorium."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Regulasi Teknis Acuan",
        "paragraphs": [
          "Skema sertifikasi ini berlaku untuk produk Beras dengan acuan standar SNI 6128:2020 Beras. Selain standar produk utama, dokumen skema mencantumkan regulasi teknis dan standar pendukung berikut:"
        ],
        "bullets": [
          "Lampiran XVII Peraturan BSN RI Nomor 4 Tahun 2021 / Nomor 4 Tahun 2023 tentang Skema Penilaian Kesesuaian Sektor Pertanian, Perkebunan, Peternakan dan Perikanan.",
          "SNI 6128:2020 Beras beserta SNI dan standar lain yang diacu di dalamnya.",
          "SNI 0428 Petunjuk Pengambilan Contoh Padatan.",
          "Peraturan Menteri Pertanian mengenai kelas mutu beras dan beras khusus."
        ]
      },
      {
        "heading": "Persyaratan Dokumen Pemohon Sertifikasi",
        "paragraphs": [
          "Pelaku usaha (produsen dalam negeri maupun importir melalui produsen luar negeri) wajib menyiapkan kelengkapan dokumen administrasi, legalitas perusahaan, serta dokumentasi teknis sebagai dasar tinjauan permohonan oleh Divisi Teknis Sertifikasi:"
        ],
        "bullets": [
          "Dokumen administrasi: surat permohonan sertifikasi, daftar isian permohonan, pedoman mutu, diagram alir proses produksi, daftar induk dokumen dalam bahasa Indonesia atau Inggris, serta surat perjanjian kerja sama sertifikasi.",
          "Dokumen legalitas perusahaan: akta pendirian perusahaan, izin usaha industri (IUI) atau NIB, NPWP, serta sertifikat merek atau tanda daftar merek dari Ditjen HKI (termasuk perjanjian maklun atau penunjukan importir bila relevan).",
          "Dokumen teknis produksi: nama dan alamat pabrik, salinan sertifikat sistem manajemen mutu (seperti SNI ISO 9001:2015 atau standar manajemen terkait dari LSSM terakreditasi), daftar material kritis/bahan baku, desain label/kemasan produk, struktur organisasi penanggung jawab produksi, serta rekaman pengendalian mutu dan kalibrasi peralatan."
        ]
      },
      {
        "heading": "Alur Tahapan Sertifikasi, Surveilen, dan Penandaan",
        "paragraphs": [
          "Proses sertifikasi produk dilaksanakan secara berurutan dengan waktu proses maksimal 30 hari kerja di luar waktu pengujian produk dan penyelesaian tindakan perbaikan oleh pemohon. Tahapan sertifikasi mencakup seleksi (pengajuan dan tinjauan permohonan oleh Divisi Teknis Sertifikasi), determinasi (asesmen proses produksi dan sistem manajemen mutu di lokasi pabrik serta pengambilan contoh produk untuk pengujian laboratorium), tinjauan, keputusan, dan penetapan.",
          "Bagi pemohon yang memproduksi barang dengan merek milik pihak lain (maklun) atau bertindak sebagai importir bagi produsen luar negeri, dokumen skema mensyaratkan bukti perjanjian yang mengikat secara hukum, surat penunjukan importir dari produsen luar negeri, serta kelengkapan NIB dan API Importir. Di fasilitas produksi, pelaku usaha juga harus mendokumentasikan evaluasi pemasok, inspeksi bahan baku, rekaman pengujian rutin, daftar peralatan produksi, serta sertifikat kalibrasi peralatan yang masih berlaku.",
          "Pengambilan contoh produk di fasilitas produksi atau gudang dilakukan oleh petugas pengambil contoh (PPC) sesuai rencana sampling dan standar SNI 0428 atau metode pengambilan contoh yang diacu. Contoh uji kemudian dikirim ke laboratorium penguji yang telah terakreditasi SNI ISO/IEC 17025 untuk memastikan kesesuaian seluruh parameter mutu dan keamanan produk.",
          "Apabila ditemukan ketidaksesuaian selama asesmen pabrik atau hasil uji laboratorium, pemohon wajib melaksanakan koreksi dan tindakan perbaikan sebelum keputusan sertifikasi ditetapkan oleh personel yang independen. Setelah Sertifikat Kesesuaian SNI diterbitkan, pemeliharaan sertifikat dilakukan melalui surveilen berkala serta sertifikasi ulang sebelum masa berlaku berakhir agar konsistensi mutu produk terhadap SNI 6128:2020 Beras tetap terjaga.",
          "Pemegang sertifikat bertanggung jawab menjaga kesesuaian produk yang diproduksi atau diedarkan, melaporkan perubahan signifikan pada proses produksi maupun manajemen mutu kepada LSPro, serta menggunakan tanda SNI sesuai SPPT SNI yang diterbitkan oleh instansi berwenang. Apabila terjadi pelanggaran ketentuan atau kegagalan pemeliharaan mutu, LSPro dapat melakukan pembekuan hingga pencabutan sertifikat sesuai prosedur yang berlaku."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Characteristics of Rice",
        "paragraphs": [
          "Based on the official certification scheme document LSPro/PSN-SKEMA-22 (Agriculture and Plantation Product Subgroup), rice is the main product obtained from milling paddy (Oryza sativa L.) with all husk layers removed and all or part of the germ, bran, and polishings separated, in the form of whole grains, head rice, broken rice, or brewers' rice, covering premium rice (highest quality) and medium rice (good quality).",
          "During product certification, Rice is evaluated against SNI 6128:2020 Rice under a Type 5 certification scheme combining production process assessment, quality management system auditing, and laboratory sample testing."
        ]
      },
      {
        "heading": "Scope and Technical Reference Regulations",
        "paragraphs": [
          "This certification scheme applies to Rice referencing SNI 6128:2020 Rice. In addition to the main product standard, the scheme specifies the following technical regulations and supporting standards:"
        ],
        "bullets": [
          "Appendix XVII of BSN Regulation No. 4 of 2021 / No. 4 of 2023 on Conformity Assessment Schemes for Agriculture, Plantation, Livestock, and Fisheries.",
          "SNI 6128:2020 Rice and standards referenced therein.",
          "SNI 0428 Solid Sampling Guidelines.",
          "Ministry of Agriculture regulations on rice quality classes and specialty rice."
        ]
      },
      {
        "heading": "Applicant Documentation Requirements",
        "paragraphs": [
          "Applicants (domestic manufacturers or importers representing overseas manufacturers) must prepare complete administrative, legal, and technical documentation for review by the Certification Technical Division:"
        ],
        "bullets": [
          "Administrative documents: certification application letter, application form, quality manual, production process flowchart, master document list in Indonesian or English, and certification cooperation agreement.",
          "Corporate legal documents: deed of establishment, industrial business license (IUI) or NIB, tax ID (NPWP), and trademark certificate or registration from DJKI (including OEM/toll-manufacturing or importer appointment agreements where applicable).",
          "Technical production documents: factory name and address, copy of accredited quality management system certificate (such as SNI ISO 9001:2015), list of critical raw materials, product label/packaging design, production organizational chart, and routine quality control and equipment calibration records."
        ]
      },
      {
        "heading": "Certification Stages, Surveillance, and Marking",
        "paragraphs": [
          "The product certification workflow proceeds sequentially with a maximum processing time of 30 working days excluding product testing and applicant corrective actions. Stages encompass selection (application submission and review by the Certification Technical Division), determination (on-site production process and quality management system assessment plus sample testing), review, decision, and issuance.",
          "For applicants manufacturing products under third-party brands (toll manufacturing/OEM) or acting as importers for overseas manufacturers, the scheme requires legally binding agreements, an importer appointment letter from the overseas manufacturer, and NIB/API importer credentials. Production facilities must also maintain supplier evaluation records, raw material inspections, routine test records, equipment lists, and valid calibration certificates.",
          "Any nonconformity identified during assessment or laboratory testing must be resolved through verified corrective actions before an independent certification decision is made. Ongoing compliance with SNI 6128:2020 Rice is maintained through periodic surveillance audits and timely recertification."
        ]
      }
    ]
  },
  {
    "slug": "biji-kakao",
    "scopeNo": 2,
    "categoryPath": "/pertanian",
    "categoryLabelId": "Pertanian dan Perkebunan",
    "categoryLabelEn": "Agriculture and Plantation",
    "titleId": "Biji Kakao",
    "titleEn": "Cocoa Beans",
    "articleTitleId": "Sertifikasi Produk Biji Kakao (SNI 2323:2008 & Amd 1:2010): Acuan Skema dan Tahapan Evaluasi",
    "articleTitleEn": "Cocoa Beans Product Certification (SNI 2323:2008 & Amd 1:2010): Scheme Reference and Evaluation",
    "metaDescriptionId": "Informasi resmi sertifikasi produk Biji Kakao mengacu pada SNI 2323:2008 dan Amandemen 1 sesuai Lampiran XIII Peraturan BSN No. 4 Tahun 2023.",
    "metaDescriptionEn": "Official information on Cocoa Beans certification referencing SNI 2323:2008 and Amendment 1 under Appendix XIII of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/biji-kakao.webp",
    "informasiProdukId": "Sertifikasi produk Biji Kakao mengacu pada SNI 2323:2008 dan SNI 2323/Amd1:2010 berdasarkan Lampiran XIII Peraturan BSN Nomor 4 Tahun 2023.",
    "informasiProdukEn": "Cocoa Beans product certification references SNI 2323:2008 and SNI 2323/Amd1:2010 under Appendix XIII of BSN Regulation No. 4 of 2023.",
    "dokumenReferensi": "2. Skema Biji Kakao - SNI 2323-2008-Amd1-2010 - PBSN No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/02-skema-biji-kakao.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Biji Kakao",
        "paragraphs": [
          "Sertifikasi produk Biji Kakao dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran XIII Skema Sertifikasi Produk Biji Kakao). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 2323:2008 (Biji kakao) beserta SNI 2323/Amd1:2010 (Amandemen 1).",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Biji Kakao yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Biji Kakao dengan mengacu pada SNI 2323:2008 (Biji kakao) beserta SNI 2323/Amd1:2010 (Amandemen 1) serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 2323:2008 (Biji kakao) beserta SNI 2323/Amd1:2010 (Amandemen 1) beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001, HACCP, SMKP, atau sistem manajemen produksi yang relevan).",
          "Pemenuhan standar mutu fisik, kebersihan, dan ketentuan penanganan pascapanen biji kakao sebagaimana diacu dalam SNI 2323:2008.",
          "Ketentuan teknis mengenai informasi produk, identitas pelaku usaha, serta bukti pengendalian mutu pada setiap tahapan penanganan.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Biji Kakao dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Cocoa Beans",
        "paragraphs": [
          "Product certification for Cocoa Beans is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix XIII Cocoa Beans Product Certification Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 2323:2008 (Cocoa beans) and SNI 2323/Amd1:2010 (Amendment 1).",
          "Applying this conformity assessment scheme ensures that Cocoa Beans products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Cocoa Beans products in accordance with SNI 2323:2008 (Cocoa beans) and SNI 2323/Amd1:2010 (Amendment 1) and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 2323:2008 (Cocoa beans) and SNI 2323/Amd1:2010 (Amendment 1) and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001, HACCP, SMKP, or relevant production management systems).",
          "Fulfillment of physical quality, cleanliness, and post-harvest handling provisions referenced in SNI 2323:2008.",
          "Technical documentation covering product identity, business legality, and quality control records across handling stages.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Cocoa Beans follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "biji-kopi",
    "scopeNo": 3,
    "categoryPath": "/pertanian",
    "categoryLabelId": "Pertanian dan Perkebunan",
    "categoryLabelEn": "Agriculture and Plantation",
    "titleId": "Biji Kopi",
    "titleEn": "Coffee Beans",
    "articleTitleId": "Sertifikasi Produk Biji Kopi (SNI 01-2907:2008): Persyaratan Acuan dan Prosedur Penilaian Kesesuaian",
    "articleTitleEn": "Coffee Beans Product Certification (SNI 01-2907:2008): Reference Requirements and Assessment Procedure",
    "metaDescriptionId": "Panduan resmi sertifikasi produk Biji Kopi (SNI 01-2907:2008) berdasarkan Lampiran XIV Peraturan BSN Nomor 4 Tahun 2023 meliputi persyaratan acuan, audit, dan pengujian.",
    "metaDescriptionEn": "Official guide to Coffee Beans certification (SNI 01-2907:2008) under Appendix XIV of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/biji-kopi.webp",
    "informasiProdukId": "Sertifikasi produk Biji Kopi mengacu pada SNI 01-2907:2008, peraturan label dan iklan pangan, serta pedoman penanganan pascapanen kopi sesuai Lampiran XIV PBSN No. 4 Tahun 2023.",
    "informasiProdukEn": "Coffee Beans certification references SNI 01-2907:2008, food labeling regulations, and post-harvest coffee handling guidelines under Appendix XIV of BSN Regulation No. 4 of 2023.",
    "dokumenReferensi": "3. Skema Biji Kopi - SNI 01-2907-2008 - PBSN No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/03-skema-biji-kopi.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Biji Kopi",
        "paragraphs": [
          "Sertifikasi produk Biji Kopi dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran XIV Skema Sertifikasi Produk Biji Kopi). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 01-2907:2008 tentang Biji kopi.",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Biji Kopi yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Biji Kopi dengan mengacu pada SNI 01-2907:2008 tentang Biji kopi serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 01-2907:2008 tentang Biji kopi beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001, HACCP, SMKP, atau sistem manajemen produksi terkait).",
          "Pemenuhan peraturan yang mengatur tentang label dan iklan pangan.",
          "Penerapan peraturan mengenai Pedoman Penanganan Pascapanen Kopi untuk menjaga mutu biji kopi sejak tahap pengolahan hingga pengemasan.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Biji Kopi dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Coffee Beans",
        "paragraphs": [
          "Product certification for Coffee Beans is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix XIV Coffee Beans Product Certification Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 01-2907:2008 on Coffee beans.",
          "Applying this conformity assessment scheme ensures that Coffee Beans products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Coffee Beans products in accordance with SNI 01-2907:2008 on Coffee beans and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 01-2907:2008 on Coffee beans and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001, HACCP, SMKP, or related production management systems).",
          "Compliance with regulations governing food labeling and advertising.",
          "Application of regulations on Post-Harvest Coffee Handling Guidelines to preserve coffee bean quality from processing to packaging.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Coffee Beans follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "biskuit",
    "scopeNo": 4,
    "categoryPath": "/tanaman",
    "categoryLabelId": "Produk Tanaman",
    "categoryLabelEn": "Plant Products and Derivatives",
    "titleId": "Biskuit",
    "titleEn": "Biscuits",
    "articleTitleId": "Standar dan Ketentuan Industri Biskuit (Permenperin No. 11 Tahun 2020 & SNI 2973:2022)",
    "articleTitleEn": "Biscuit Industry Standards and Provisions (MOI Reg. No. 11 of 2020 & SNI 2973:2022)",
    "metaDescriptionId": "Penjelasan resmi mengenai produk Biskuit, KBLI 10710, persyaratan teknis dan manajemen berdasarkan Permenperin No. 11 Tahun 2020 serta acuan sertifikasi SNI Biskuit.",
    "metaDescriptionEn": "Official overview of Biscuit products, KBLI 10710, technical and management requirements under MOI Regulation No. 11 of 2020 and Biscuit SNI certification.",
    "image": "/images/products/biskuit.webp",
    "informasiProdukId": "Biskuit adalah produk bakeri kering yang dibuat dengan memanggang adonan dari tepung terigu (dengan atau tanpa substitusi), minyak/lemak, bahan pangan lain, dan bahan tambahan pangan yang diizinkan.",
    "informasiProdukEn": "Biscuits are dry bakery products made by baking dough composed of wheat flour (with or without substitutes), oil/fat, other food ingredients, and permitted food additives.",
    "dokumenReferensi": "4. Skema Biskuit - SNI 2973-2022 (Revisi SNI 2973-2018) - Permenperin No. 11 Tahun 2020.pdf",
    "pdfUrl": "/pdf/skema-lspro/04-skema-biskuit.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian Produk dan Industri Biskuit",
        "paragraphs": [
          "Berdasarkan Peraturan Menteri Perindustrian RI Nomor 11 Tahun 2020 tentang Standar Industri Hijau untuk Industri Biskuit dan Produk Roti Kering Lainnya (Pasal 1), Biskuit didefinisikan sebagai produk bakeri kering yang dibuat dengan cara memanggang adonan yang terbuat dari tepung terigu dengan atau tanpa substitusinya, minyak/lemak dengan atau tanpa penambahan bahan pangan lain, serta bahan tambahan pangan yang diizinkan.",
          "Sementara itu, Industri Biskuit mencakup usaha pembuatan berbagai macam roti dan kue sesuai dengan Klasifikasi Baku Lapangan Usaha Indonesia (KBLI) nomor 10710. Selain mengacu pada standar mutu produk dalam SNI 2973:2022 (Biskuit, revisi dari SNI 2973:2018) sesuai Ruang Lingkup Sertifikasi Produk LSPro, dokumen peraturan ini menetapkan pedoman efisiensi sumber daya dan kelestarian lingkungan dalam proses produksi."
        ]
      },
      {
        "heading": "Ruang Lingkup Persyaratan Teknis dalam Dokumen",
        "paragraphs": [
          "Pasal 2 Peraturan Menteri Perindustrian Nomor 11 Tahun 2020 membagi Standar Industri Hijau untuk Industri Biskuit dan Produk Roti Kering Lainnya ke dalam dua komponen utama, yakni persyaratan teknis dan persyaratan manajemen.",
          "Persyaratan teknis sebagaimana dimaksud pada Pasal 2 ayat (2) meliputi pengendalian terhadap aspek-aspek berikut:"
        ],
        "bullets": [
          "Penggunaan bahan baku dan bahan penolong yang terukur serta memenuhi persyaratan mutu.",
          "Efisiensi pemanfaatan energi dalam proses pemanggangan dan pengolahan adonan.",
          "Pengelolaan penggunaan air serta pengendalian mutu produk akhir.",
          "Pengelolaan limbah padat maupun cair serta pengendalian emisi gas rumah kaca."
        ]
      },
      {
        "heading": "Pelaksanaan Penilaian dan Kepatuhan Industri",
        "paragraphs": [
          "Pemenuhan persyaratan teknis dan manajemen dalam industri biskuit menuntut perusahaan memiliki sistem pencatatan penggunaan bahan baku, pemantauan konsumsi energi, pengelolaan air bersih dan air limbah, serta pengendalian mutu produk akhir yang terdokumentasi secara berkala. Dokumentasi ini memudahkan proses verifikasi apabila perusahaan mengikuti penilaian kesesuaian maupun audit kepatuhan.",
          "Selain menjaga kelestarian lingkungan hidup melalui efisiensi sumber daya, penerapan standar teknis yang konsisten turut memastikan produk bakeri kering yang dihasilkan memiliki mutu seragam dan aman dikonsumsi.",
          "Sesuai ketentuan peraturan, perusahaan industri yang memproduksi biskuit dan produk roti kering lainnya dapat menggunakan pedoman tersebut dalam perencanaan strategis, pelatihan personel produksi, serta evaluasi kinerja lingkungan dan mutu secara berkesinambungan. Peraturan Menteri ini mulai berlaku sejak tanggal diundangkan sebagai acuan resmi pembinaan dan penerapan standar di lingkungan industri biskuit nasional dalam mendukung efisiensi sumber daya berkelanjutan."
        ]
      },
      {
        "heading": "Persyaratan Manajemen Perusahaan Industri",
        "paragraphs": [
          "Di samping aspek teknis produksi, Pasal 2 ayat (3) mengatur bahwa perusahaan industri biskuit harus memenuhi persyaratan manajemen yang terstruktur meliputi:"
        ],
        "bullets": [
          "Kebijakan dan organisasi yang mendukung penerapan standar secara konsisten.",
          "Perencanaan strategis, pelaksanaan program, serta pemantauan berkala.",
          "Tinjauan manajemen untuk evaluasi efektivitas sistem.",
          "Tanggung jawab sosial perusahaan dan aspek ketenagakerjaan."
        ]
      },
      {
        "heading": "Keterkaitan dengan Sertifikasi Produk Biskuit (SNI 2973:2022)",
        "paragraphs": [
          "Dalam Pasal 3 sampai Pasal 5 Peraturan Menteri Perindustrian Nomor 11 Tahun 2020 dijelaskan bahwa perusahaan industri yang telah memenuhi standar teknis dan manajemen dapat mengajukan sertifikasi Industri Hijau sesuai ketentuan peraturan perundang-undangan. Seluruh rincian teknis dan tolok ukur tercantum dalam lampiran peraturan, dan Menteri dapat melakukan kaji ulang terhadap standar tersebut apabila diperlukan.",
          "Sementara itu, dalam ruang lingkup sertifikasi produk di LSPro PT Penilai Standar Uji (PSU), produk biskuit mengacu pada SNI 2973:2022 (revisi dari SNI 2973:2018 sebagaimana acuan Permenperin Nomor 11 Tahun 2020 tentang SNI 2973:2018 atau revisinya) dengan skema sertifikasi PBSN Nomor 4 Tahun 2021 Lampiran XIII. Proses sertifikasi produk menilai kesesuaian mutu produk akhir melalui audit proses produksi, verifikasi sistem manajemen mutu atau keamanan pangan, serta pengujian laboratorium atas contoh produk yang diambil secara representatif.",
          "Dalam tahapan evaluasi, pelaku usaha wajib menyiapkan dokumen legalitas perusahaan, sertifikat merek, diagram alir proses pembuatan biskuit, daftar bahan baku dan bahan tambahan pangan yang digunakan, serta rekaman pengendalian mutu rutin dan kalibrasi peralatan ukur.",
          "Pelaku usaha yang telah memenuhi seluruh persyaratan berhak memperoleh Sertifikat Kesesuaian SNI dari LSPro serta mengajukan SPPT SNI sebelum membubuhkan tanda SNI pada kemasan produk biskuit yang dipasarkan. Pemeliharaan sertifikat dilakukan melalui kegiatan surveilen berkala dan sertifikasi ulang sebelum masa berlaku berakhir agar konsistensi mutu produk tetap terjaga."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition of Biscuit Products and Industry",
        "paragraphs": [
          "Under Ministry of Industry Regulation No. 11 of 2020 on Green Industry Standards for the Biscuit and Other Dry Bakery Products Industry (Article 1), Biscuits are defined as dry bakery products made by baking dough composed of wheat flour with or without substitutes, oil/fat with or without other food ingredients, and permitted food additives.",
          "The Biscuit Industry covers manufacturing various breads and cakes under Indonesian Standard Industrial Classification (KBLI) code 10710. Alongside product quality requirements under SNI 2973:2022 (Biscuits, revising SNI 2973:2018) in LSPro's certification scope, this regulation establishes resource efficiency and environmental sustainability guidelines for production."
        ]
      },
      {
        "heading": "Scope of Technical Requirements in the Document",
        "paragraphs": [
          "Article 2 of Ministry of Industry Regulation No. 11 of 2020 divides the standards for the Biscuit and Other Dry Bakery Products Industry into technical requirements and management requirements.",
          "Technical requirements under Article 2 paragraph (2) encompass control over:"
        ],
        "bullets": [
          "Measured use of raw materials and auxiliary materials meeting quality specifications.",
          "Energy efficiency in dough processing and baking operations.",
          "Water utilization management and final product quality control.",
          "Solid and liquid waste management as well as greenhouse gas emission control."
        ]
      },
      {
        "heading": "Industrial Company Management Requirements",
        "paragraphs": [
          "Alongside production technicalities, Article 2 paragraph (3) stipulates that biscuit manufacturing companies must fulfill structured management requirements covering:"
        ],
        "bullets": [
          "Policies and organizational structure supporting consistent standard implementation.",
          "Strategic planning, operational execution, and periodic monitoring.",
          "Management review to evaluate system effectiveness.",
          "Corporate social responsibility and labor compliance."
        ]
      },
      {
        "heading": "Relevance to Biscuit Product Certification (SNI 2973:2022)",
        "paragraphs": [
          "Within the product certification scope of LSPro PT Penilai Standar Uji (PSU), biscuit products reference SNI 2973:2022 (revision of SNI 2973:2018, aligning with MOI Reg. No. 11 of 2020 referencing SNI 2973:2018 or its revision) under BSN Regulation No. 4 of 2021 Appendix XIII. Manufacturers fulfilling technical, product quality control, and management requirements may apply for conformity assessment under established procedures."
        ]
      }
    ]
  },
  {
    "slug": "gula-kristal",
    "scopeNos": [
      5,
      6,
      7
    ],
    "categoryPath": "/tanaman",
    "categoryLabelId": "Produk Tanaman",
    "categoryLabelEn": "Plant Products and Derivatives",
    "titleId": "Gula Kristal",
    "titleEn": "Crystal Sugar",
    "articleTitleId": "Sertifikasi Produk Gula Kristal (Putih, Rafinasi, dan Mentah): Klasifikasi SNI 3140 dan Skema Evaluasi",
    "articleTitleEn": "Crystal Sugar Certification (White, Refined, and Raw): SNI 3140 Classification and Scheme",
    "metaDescriptionId": "Penjelasan lengkap sertifikasi produk Gula Kristal Putih (SNI 3140.3:2020), Gula Kristal Rafinasi (SNI 3140.2-2018), dan Gula Kristal Mentah (SNI 3140.1:2020).",
    "metaDescriptionEn": "Official guide to White Crystal Sugar (SNI 3140.3:2020), Refined Crystal Sugar (SNI 3140.2-2018), and Raw Crystal Sugar (SNI 3140.1:2020) certification.",
    "image": "/images/products/gula-kristal.webp",
    "informasiProdukId": "Produk Gula Kristal terbagi atas Gula Kristal Putih (SNI 3140.3:2020), Gula Kristal Rafinasi (SNI 3140.2-2018), dan Gula Kristal Mentah / Raw Sugar (SNI 3140.1:2020).",
    "informasiProdukEn": "Crystal Sugar products comprise White Crystal Sugar (SNI 3140.3:2020), Refined Crystal Sugar (SNI 3140.2-2018), and Raw Crystal Sugar (SNI 3140.1:2020).",
    "dokumenReferensi": "5. PSN - Skema Gula Kristal Putih.pdf (serta Skema Gula Kristal Rafinasi & Mentah)",
    "pdfUrl": "/pdf/skema-lspro/05-skema-gula-kristal-putih.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Karakteristik Gula Kristal",
        "paragraphs": [
          "Berdasarkan dokumen skema sertifikasi resmi LSPro/PSN-SKEMA-32 (Sub Kelompok Produk Gula, Produk Gula, Pati (12.07)), produk gula mencakup tiga bagian utama dalam seri SNI 3140, yaitu: (1) Gula Kristal Putih berupa gula kristal sukrosa yang dibuat dari tebu dan/atau gula kristal mentah melalui proses defikasi/sulfitasi/karbonatasi/fosfatasi atau kombinasinya sehingga langsung dapat dikonsumsi dengan atau tanpa penambahan bahan tambahan pangan; (2) Gula Kristal Rafinasi berupa gula kristal sukrosa yang diproduksi dari gula kristal mentah atau umbi bit melalui proses klarifikasi karbonatasi, fosfatasi, dan/atau penukar ion; serta (3) Gula Kristal Mentah (Raw Sugar) sebagai bahan baku industri gula.",
          "Dalam pelaksanaan sertifikasi produk, Gula Kristal dinilai kesesuaiannya terhadap SNI 3140.3:2020 (Putih), SNI 3140.2-2018 (Rafinasi), dan SNI 3140.1:2020 (Mentah) melalui skema sertifikasi Tipe 5 yang menggabungkan asesmen proses produksi, penilaian sistem manajemen mutu, serta pengujian contoh produk di laboratorium."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Regulasi Teknis Acuan",
        "paragraphs": [
          "Skema sertifikasi ini berlaku untuk produk Gula Kristal dengan acuan standar SNI 3140.3:2020 (Putih), SNI 3140.2-2018 (Rafinasi), dan SNI 3140.1:2020 (Mentah). Selain standar produk utama, dokumen skema mencantumkan regulasi teknis dan standar pendukung berikut:"
        ],
        "bullets": [
          "SNI 3140.3:2020 Gula kristal - Bagian 3: Putih.",
          "SNI 3140.2-2018 Gula kristal - Bagian 2: Rafinasi serta Permenperin Nomor 4 Tahun 2026 tentang Perubahan atas Permenperin Nomor 2 Tahun 2025.",
          "SNI 3140.1:2020 Gula kristal - Bagian 1: Mentah (Raw Sugar).",
          "SNI 0428 Petunjuk Pengambilan Contoh Padatan dan peraturan terkait pangan olahan."
        ]
      },
      {
        "heading": "Persyaratan Dokumen Pemohon Sertifikasi",
        "paragraphs": [
          "Pelaku usaha (produsen dalam negeri maupun importir melalui produsen luar negeri) wajib menyiapkan kelengkapan dokumen administrasi, legalitas perusahaan, serta dokumentasi teknis sebagai dasar tinjauan permohonan oleh Divisi Teknis Sertifikasi:"
        ],
        "bullets": [
          "Dokumen administrasi: surat permohonan sertifikasi, daftar isian permohonan, pedoman mutu, diagram alir proses produksi, daftar induk dokumen dalam bahasa Indonesia atau Inggris, serta surat perjanjian kerja sama sertifikasi.",
          "Dokumen legalitas perusahaan: akta pendirian perusahaan, izin usaha industri (IUI) atau NIB, NPWP, serta sertifikat merek atau tanda daftar merek dari Ditjen HKI (termasuk perjanjian maklun atau penunjukan importir bila relevan).",
          "Dokumen teknis produksi: nama dan alamat pabrik, salinan sertifikat sistem manajemen mutu (seperti SNI ISO 9001:2015 atau standar manajemen terkait dari LSSM terakreditasi), daftar material kritis/bahan baku, desain label/kemasan produk, struktur organisasi penanggung jawab produksi, serta rekaman pengendalian mutu dan kalibrasi peralatan."
        ]
      },
      {
        "heading": "Alur Tahapan Sertifikasi, Surveilen, dan Penandaan",
        "paragraphs": [
          "Proses sertifikasi produk dilaksanakan secara berurutan dengan waktu proses maksimal 30 hari kerja di luar waktu pengujian produk dan penyelesaian tindakan perbaikan oleh pemohon. Tahapan sertifikasi mencakup seleksi (pengajuan dan tinjauan permohonan oleh Divisi Teknis Sertifikasi), determinasi (asesmen proses produksi dan sistem manajemen mutu di lokasi pabrik serta pengambilan contoh produk untuk pengujian laboratorium), tinjauan, keputusan, dan penetapan.",
          "Bagi pemohon yang memproduksi barang dengan merek milik pihak lain (maklun) atau bertindak sebagai importir bagi produsen luar negeri, dokumen skema mensyaratkan bukti perjanjian yang mengikat secara hukum, surat penunjukan importir dari produsen luar negeri, serta kelengkapan NIB dan API Importir. Di fasilitas produksi, pelaku usaha juga harus mendokumentasikan evaluasi pemasok, inspeksi bahan baku, rekaman pengujian rutin, daftar peralatan produksi, serta sertifikat kalibrasi peralatan yang masih berlaku.",
          "Pengambilan contoh produk di fasilitas produksi atau gudang dilakukan oleh petugas pengambil contoh (PPC) sesuai rencana sampling dan standar SNI 0428 atau metode pengambilan contoh yang diacu. Contoh uji kemudian dikirim ke laboratorium penguji yang telah terakreditasi SNI ISO/IEC 17025 untuk memastikan kesesuaian seluruh parameter mutu dan keamanan produk.",
          "Apabila ditemukan ketidaksesuaian selama asesmen pabrik atau hasil uji laboratorium, pemohon wajib melaksanakan koreksi dan tindakan perbaikan sebelum keputusan sertifikasi ditetapkan oleh personel yang independen. Setelah Sertifikat Kesesuaian SNI diterbitkan, pemeliharaan sertifikat dilakukan melalui surveilen berkala serta sertifikasi ulang sebelum masa berlaku berakhir agar konsistensi mutu produk terhadap SNI 3140.3:2020 (Putih), SNI 3140.2-2018 (Rafinasi), dan SNI 3140.1:2020 (Mentah) tetap terjaga.",
          "Pemegang sertifikat bertanggung jawab menjaga kesesuaian produk yang diproduksi atau diedarkan, melaporkan perubahan signifikan pada proses produksi maupun manajemen mutu kepada LSPro, serta menggunakan tanda SNI sesuai SPPT SNI yang diterbitkan oleh instansi berwenang. Apabila terjadi pelanggaran ketentuan atau kegagalan pemeliharaan mutu, LSPro dapat melakukan pembekuan hingga pencabutan sertifikat sesuai prosedur yang berlaku."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Characteristics of Crystal Sugar",
        "paragraphs": [
          "Based on the official certification scheme document LSPro/PSN-SKEMA-32 (Sugar, Sugar Products, Starch Subgroup (12.07)), crystal sugar covers three main parts under the SNI 3140 series: (1) White Crystal Sugar, sucrose crystal sugar made from sugarcane and/or raw crystal sugar through defecation/sulfitation/carbonation/phosphatation or combinations thereof for direct consumption; (2) Refined Crystal Sugar, sucrose crystal sugar produced from raw sugar or sugar beet via carbonation, phosphatation, and/or ion exchange clarification; and (3) Raw Crystal Sugar used as industrial raw material.",
          "During product certification, Crystal Sugar is evaluated against SNI 3140.3:2020 (White), SNI 3140.2-2018 (Refined), and SNI 3140.1:2020 (Raw) under a Type 5 certification scheme combining production process assessment, quality management system auditing, and laboratory sample testing."
        ]
      },
      {
        "heading": "Scope and Technical Reference Regulations",
        "paragraphs": [
          "This certification scheme applies to Crystal Sugar referencing SNI 3140.3:2020 (White), SNI 3140.2-2018 (Refined), and SNI 3140.1:2020 (Raw). In addition to the main product standard, the scheme specifies the following technical regulations and supporting standards:"
        ],
        "bullets": [
          "SNI 3140.3:2020 Crystal sugar - Part 3: White.",
          "SNI 3140.2-2018 Crystal sugar - Part 2: Refined and Ministry of Industry Regulation No. 4 of 2026 amending Regulation No. 2 of 2025.",
          "SNI 3140.1:2020 Crystal sugar - Part 1: Raw Sugar.",
          "SNI 0428 Solid Sampling Guidelines and related processed food regulations."
        ]
      },
      {
        "heading": "Applicant Documentation Requirements",
        "paragraphs": [
          "Applicants (domestic manufacturers or importers representing overseas manufacturers) must prepare complete administrative, legal, and technical documentation for review by the Certification Technical Division:"
        ],
        "bullets": [
          "Administrative documents: certification application letter, application form, quality manual, production process flowchart, master document list in Indonesian or English, and certification cooperation agreement.",
          "Corporate legal documents: deed of establishment, industrial business license (IUI) or NIB, tax ID (NPWP), and trademark certificate or registration from DJKI (including OEM/toll-manufacturing or importer appointment agreements where applicable).",
          "Technical production documents: factory name and address, copy of accredited quality management system certificate (such as SNI ISO 9001:2015), list of critical raw materials, product label/packaging design, production organizational chart, and routine quality control and equipment calibration records."
        ]
      },
      {
        "heading": "Certification Stages, Surveillance, and Marking",
        "paragraphs": [
          "The product certification workflow proceeds sequentially with a maximum processing time of 30 working days excluding product testing and applicant corrective actions. Stages encompass selection (application submission and review by the Certification Technical Division), determination (on-site production process and quality management system assessment plus sample testing), review, decision, and issuance.",
          "For applicants manufacturing products under third-party brands (toll manufacturing/OEM) or acting as importers for overseas manufacturers, the scheme requires legally binding agreements, an importer appointment letter from the overseas manufacturer, and NIB/API importer credentials. Production facilities must also maintain supplier evaluation records, raw material inspections, routine test records, equipment lists, and valid calibration certificates.",
          "Any nonconformity identified during assessment or laboratory testing must be resolved through verified corrective actions before an independent certification decision is made. Ongoing compliance with SNI 3140.3:2020 (White), SNI 3140.2-2018 (Refined), and SNI 3140.1:2020 (Raw) is maintained through periodic surveillance audits and timely recertification."
        ]
      }
    ]
  },
  {
    "slug": "kopi-instan",
    "scopeNo": 8,
    "categoryPath": "/tanaman",
    "categoryLabelId": "Produk Tanaman",
    "categoryLabelEn": "Plant Products and Derivatives",
    "titleId": "Kopi Instan",
    "titleEn": "Instant Coffee",
    "articleTitleId": "Sertifikasi Wajib Kopi Instan (SNI 2983:2024): Ruang Lingkup, Persyaratan SIINas, dan SPPT SNI",
    "articleTitleEn": "Mandatory Instant Coffee Certification (SNI 2983:2024): Scope, SIINas, and SPPT SNI",
    "metaDescriptionId": "Panduan resmi pemberlakuan SNI 2983:2024 Kopi Instan secara wajib berdasarkan Permenperin No. 4 Tahun 2025 mencakup definisi, sistem sertifikasi, dan SPPT SNI.",
    "metaDescriptionEn": "Official guide to mandatory SNI 2983:2024 Instant Coffee enforcement under Ministry of Industry Regulation No. 4 of 2025.",
    "image": "/images/products/kopi-instan.webp",
    "informasiProdukId": "Kopi instan adalah produk kopi berbentuk serbuk, granula, atau flake dari biji kopi murni tanpa campuran bahan lain yang diekstrak air dan dikeringkan menjadi produk mudah larut.",
    "informasiProdukEn": "Instant coffee is a powder, granule, or flake coffee product made from pure coffee beans extracted with water and dried into a water-soluble form.",
    "dokumenReferensi": "8. Skema Kopi Instan - SNI 2983-2024 - Permenperin No. 4 Tahun 2025.pdf",
    "pdfUrl": "/pdf/skema-lspro/08-skema-kopi-instan.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Pemberlakuan SNI Wajib Kopi Instan",
        "paragraphs": [
          "Berdasarkan Peraturan Menteri Perindustrian RI Nomor 4 Tahun 2025 tentang Pemberlakuan Standar Nasional Indonesia untuk Kopi Instan Secara Wajib, Kopi instan adalah produk kopi berbentuk serbuk, granula, atau flake yang diperoleh dari proses pemisahan biji kopi murni tanpa dicampur dengan bahan lain, disangrai, digiling, diekstrak dengan air pada kondisi tertentu dengan atau tanpa bahan tambahan pangan, kemudian dikeringkan melalui proses spray drying (dengan atau tanpa aglomerasi), freeze drying, atau fluidized bed drying menjadi produk yang mudah larut dalam air.",
          "Regulasi ini memberlakukan SNI 2983:2024 Kopi Instan secara wajib untuk menjamin keamanan, kesehatan, dan keselamatan konsumen, memelihara kelestarian fungsi lingkungan hidup, meningkatkan daya saing industri nasional, serta menciptakan persaingan usaha yang sehat."
        ]
      },
      {
        "heading": "Ruang Lingkup Produk, Pos Tarif (HS), dan Pengecualian",
        "paragraphs": [
          "Pemberlakuan wajib SNI 2983:2024 Kopi Instan mencakup Kopi Instan hasil produksi dalam negeri maupun asal impor yang dipasarkan di dalam wilayah Negara Kesatuan Republik Indonesia. Setiap pelaku usaha yang memproduksi atau mengimpor Kopi Instan untuk dipasarkan di dalam negeri wajib memenuhi persyaratan SNI 2983:2024 dan memiliki Sertifikat SNI serta SPPT SNI.",
          "Pemberlakuan wajib mencakup kewajiban bagi setiap perusahaan industri, importir, maupun perwakilan resmi untuk memastikan bahwa produk yang beredar di wilayah Indonesia telah memenuhi persyaratan SNI yang ditetapkan. Produk yang tidak memenuhi ketentuan SNI wajib dilarang diedarkan atau diperdagangkan di pasar dalam negeri.",
          "Ketentuan pemberlakuan SNI wajib juga mengatur pengecualian terbatas, antara lain untuk barang contoh keperluan riset dan pengembangan dengan jumlah tertentu, barang contoh uji dalam rangka penerbitan Sertifikat SNI, produk sejenis yang memiliki standar tersendiri, atau barang pribadi penumpang sesuai peraturan perundang-undangan."
        ]
      },
      {
        "heading": "Sistem Sertifikasi dan Persyaratan Pemohon",
        "paragraphs": [
          "Pemenuhan terhadap pemberlakuan SNI wajib dilakukan melalui kegiatan penilaian kesesuaian oleh Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh KAN sesuai lingkup SNI 2983:2024 Kopi Instan dan ditunjuk oleh Menteri Perindustrian. Sertifikasi dilakukan melalui evaluasi kesesuaian proses produksi, sistem manajemen mutu, serta pengujian contoh produk di laboratorium uji terakreditasi.",
          "Dalam pengajuan sertifikasi melalui sistem informasi industri nasional (SIINas), perusahaan industri dalam negeri maupun produsen di luar negeri (melalui Perwakilan Resmi di Indonesia) wajib melengkapi persyaratan pokok berikut:"
        ],
        "bullets": [
          "Mengisi formulir permohonan secara elektronik melalui SIINas serta memilih SNI dan LSPro yang ditunjuk.",
          "Melampirkan akta pendirian perusahaan, perizinan berusaha bidang industri sesuai KBLI yang dipersyaratkan, serta bukti kepemilikan merek dari Direktorat Jenderal Kekayaan Intelektual (atau perjanjian kerja sama merek/maklun apabila berlaku).",
          "Menerapkan sistem manajemen mutu SNI ISO 9001:2015 (atau standar sistem manajemen lain yang diakui dalam peraturan terkait).",
          "Menyertakan dokumen teknis proses pengeringan/ekstraksi, alur produksi, daftar bahan baku, serta desain kemasan dan label produk."
        ]
      },
      {
        "heading": "Sertifikat SNI, SPPT SNI, Penandaan, dan Pengawasan",
        "paragraphs": [
          "Setelah LSPro melakukan seleksi, determinasi (audit proses produksi, penilaian sistem manajemen mutu, serta pengambilan dan pengujian contoh produk), review, dan keputusan sertifikasi, LSPro menerbitkan Sertifikat SNI. Setiap Sertifikat SNI hanya berlaku untuk satu lokasi produksi dan mencantumkan identitas perusahaan, alamat pabrik, standar acuan, serta tipe atau varian produk yang disertifikasi.",
          "Peraturan juga mengatur ketentuan kerja sama merek dan maklun, di mana pihak penerima kerja sama atau penerima maklun wajib telah memiliki Sertifikat SNI yang masih berlaku untuk lingkup yang sesuai. Bagi produsen di luar negeri, pengajuan permohonan wajib melalui Perwakilan Resmi atau Perwakilan Perusahaan yang berkedudukan secara sah di wilayah hukum Indonesia.",
          "Berdasarkan Sertifikat SNI yang diterbitkan LSPro, pelaku usaha wajib memperoleh Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) dari pejabat berwenang di Kementerian Perindustrian melalui SIINas sebelum membubuhkan Tanda SNI pada produk atau kemasan. Pembubuhan Tanda SNI harus disertai kode atau informasi penandaan yang mudah dibaca dan tidak mudah hilang sesuai tata cara penggunaan tanda SNI yang ditetapkan dalam peraturan.",
          "Pengawasan pelaksanaan pemberlakuan SNI wajib dilakukan oleh Petugas Pengawas Standar Industri (PPSI) baik di fasilitas produksi maupun di peredaran pasar. Pelanggaran terhadap ketentuan pemberlakuan wajib atau ketidaksesuaian hasil pengawasan dapat dikenai sanksi administratif termasuk pembekuan atau pencabutan Sertifikat SNI dan pencabutan SPPT SNI berdasarkan rekomendasi Kepala Badan."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Mandatory SNI Enforcement for Instant Coffee",
        "paragraphs": [
          "Under Ministry of Industry Regulation No. 4 of 2025 on Mandatory Enforcement of Indonesian National Standard for Instant Coffee, Instant coffee is a coffee product in powder, granule, or flake form obtained from pure coffee beans without mixing with other ingredients, roasted, ground, extracted with water under specific conditions with or without food additives, and dried via spray drying (with or without agglomeration), freeze drying, or fluidized bed drying into a water-soluble product.",
          "This regulation enforces SNI 2983:2024 Instant Coffee mandatorily to safeguard human health and safety, preserve environmental functions, strengthen national industrial competitiveness, and foster fair business competition."
        ]
      },
      {
        "heading": "Product Scope, HS Codes, and Exemptions",
        "paragraphs": [
          "Mandatory enforcement of SNI 2983:2024 Instant Coffee covers Instant Coffee from both domestic production and imports marketed in Indonesia. Every business entity producing or importing Instant Coffee for domestic distribution must comply with SNI 2983:2024 and hold an SNI Certificate and SPPT SNI.",
          "The regulation also specifies limited exemptions, including samples for research and development within stipulated quantity limits, test samples for obtaining an SNI Certificate, distinct products governed by separate standards, and personal passenger goods pursuant to statutory regulations."
        ]
      },
      {
        "heading": "Certification System and Applicant Requirements",
        "paragraphs": [
          "Compliance with mandatory SNI is demonstrated through conformity assessment by a Product Certification Body (LSPro) accredited by KAN for SNI 2983:2024 Instant Coffee and appointed by the Minister of Industry. Certification is carried out through conformity evaluation of production processes, quality management systems, and laboratory sample testing.",
          "When submitting an application via the National Industrial Information System (SIINas), domestic industrial companies and overseas manufacturers (through an Official Representative in Indonesia) must fulfill the following core requirements:"
        ],
        "bullets": [
          "Complete the electronic application via SIINas and select the applicable SNI and appointed LSPro.",
          "Submit corporate deed of establishment, industrial business license matching the required KBLI code, and trademark ownership evidence from DJKI (or brand cooperation/OEM agreements where applicable).",
          "Implement SNI ISO 9001:2015 quality management system (or other recognized management standards specified in the regulation).",
          "Submit technical documentation covering extraction/drying processes, production flow, raw material lists, and packaging/label designs."
        ]
      },
      {
        "heading": "SNI Certificate, SPPT SNI, Marking, and Supervision",
        "paragraphs": [
          "Following selection, determination (production process/management system audit and sample testing), independent review, and certification decision, LSPro issues an SNI Certificate covering one production site and specifying company identity, factory address, reference standard, and certified product types or variants.",
          "The regulation also governs brand cooperation and toll manufacturing (maklun), requiring the contracted manufacturer to hold a valid SNI Certificate for the relevant scope. Overseas manufacturers must apply through a legally established Official Representative or Company Representative in Indonesia.",
          "Based on the SNI Certificate, the business entity must obtain an SNI Mark Usage Approval Letter (SPPT SNI) from the authorized Ministry of Industry official via SIINas before affixing the SNI mark onto products or packaging. Post-market supervision is carried out by Industrial Standards Supervisory Officers (PPSI), and violations may result in revocation of the SNI Certificate and SPPT SNI upon recommendation of the Head of Agency."
        ]
      }
    ]
  },
  {
    "slug": "kopi-sangrai-dan-kopi-bubuk",
    "scopeNo": 9,
    "categoryPath": "/tanaman",
    "categoryLabelId": "Produk Tanaman",
    "categoryLabelEn": "Plant Products and Derivatives",
    "titleId": "Kopi Sangrai dan Kopi Bubuk",
    "titleEn": "Roasted and Ground Coffee",
    "articleTitleId": "Persyaratan Acuan dan Tahapan Kritis Produksi Kopi Sangrai dan Kopi Bubuk (SNI 8964:2021)",
    "articleTitleEn": "Reference Requirements and Critical Production Stages for Roasted and Ground Coffee (SNI 8964:2021)",
    "metaDescriptionId": "Informasi resmi persyaratan acuan dan tahapan kritis proses produksi Kopi Sangrai dan Kopi Bubuk (SNI 8964:2021) sesuai Keputusan Kepala BSN Nomor 350/KEP/BSN/8/2024.",
    "metaDescriptionEn": "Official reference requirements and critical production stages for Roasted and Ground Coffee (SNI 8964:2021) under Head of BSN Decree No. 350/KEP/BSN/8/2024.",
    "image": "/images/products/kopi-sangrai-dan-kopi-bubuk.webp",
    "informasiProdukId": "Kopi sangrai dan kopi bubuk mengacu pada SNI 8964:2021 serta 4 tahapan kritis proses produksi dalam Lampiran Keputusan Kepala BSN Nomor 350/KEP/BSN/8/2024.",
    "informasiProdukEn": "Roasted and ground coffee references SNI 8964:2021 and 4 critical production stages in Head of BSN Decree No. 350/KEP/BSN/8/2024.",
    "dokumenReferensi": "9. Skema Kopi Sangrai dan Kopi Bubuk - SNI 8964-2021 - Kepka BSN No. 350-KEP-BSN-8-2024 (Halaman 29).pdf",
    "pdfUrl": "/pdf/skema-lspro/09-skema-kopi-sangrai-dan-kopi-bubuk.pdf",
    "sectionsId": [
      {
        "heading": "Dasar Penetapan Persyaratan Acuan",
        "paragraphs": [
          "Sertifikasi produk Kopi sangrai dan kopi bubuk mengacu pada Keputusan Kepala Badan Standardisasi Nasional (BSN) Nomor 350/KEP/BSN/8/2024 tentang Daftar Persyaratan Acuan Skema Penilaian Kesesuaian untuk Sektor Produk Tanaman dan Turunannya, yang ditetapkan pada tanggal 19 Agustus 2024.",
          "Keputusan tersebut disusun untuk melaksanakan ketentuan Pasal 8 ayat (2) Peraturan BSN Nomor 9 Tahun 2023 tentang Tata Cara Penyusunan Skema Penilaian Kesesuaian terhadap SNI serta Pasal 4 Peraturan BSN Nomor 4 Tahun 2024 tentang Skema Penilaian Kesesuaian terhadap SNI Sektor Produk Tanaman dan Turunannya."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Ketentuan Umum Keputusan",
        "paragraphs": [
          "Dalam Diktum KESATU hingga KEEMPAT Keputusan Kepala BSN Nomor 350/KEP/BSN/8/2024, ditetapkan daftar persyaratan acuan untuk sektor produk tanaman dan turunannya yang mencakup:"
        ],
        "bullets": [
          "Daftar jenis barang beserta nomor dan judul Standar Nasional Indonesia (SNI) yang diacu, yaitu Kopi sangrai dan kopi bubuk berdasarkan SNI 8964:2021.",
          "Tahapan kritis proses produksi yang wajib dikendalikan oleh pelaku usaha untuk memastikan kesesuaian produk terhadap persyaratan SNI.",
          "Ketentuan masa transisi penerapan SNI apabila SNI yang menjadi persyaratan acuan mengalami revisi.",
          "Ketentuan bahwa apabila persyaratan acuan diberlakukan secara wajib, skema penilaian kesesuaiannya mengacu pada peraturan perundang-undangan pemberlakuan wajib tersebut, sedangkan bentuk dan ukuran tanda SNI mengacu pada Peraturan BSN tentang tata cara pemberian persetujuan penggunaan tanda SNI."
        ]
      },
      {
        "heading": "Tahapan Kritis Proses Produksi Kopi Sangrai dan Kopi Bubuk",
        "paragraphs": [
          "Pada Lampiran Keputusan Kepala BSN Nomor 350/KEP/BSN/8/2024 (Halaman 28, Nomor 56), ditetapkan empat tahapan kritis proses produksi untuk jenis barang Kopi sangrai dan kopi bubuk (SNI 8964:2021 Kopi sangrai dan kopi bubuk):"
        ],
        "bullets": [
          "Penerimaan dan pemeriksaan bahan baku serta bahan kemasan harus memenuhi persyaratan yang ditetapkan.",
          "Penyangraian dilakukan dengan metode tertentu yang dikendalikan untuk mendapatkan produk yang sesuai persyaratan.",
          "Penggilingan dan pengayakan dilakukan dengan metode tertentu yang dikendalikan untuk mendapatkan produk yang sesuai persyaratan.",
          "Pengemasan produk dilakukan dengan metode tertentu yang dikendalikan sesuai dengan persyaratan SNI dan peraturan terkait."
        ]
      },
      {
        "heading": "Keterbatasan Informasi Tambahan dalam Dokumen Sumber",
        "paragraphs": [
          "Dokumen PDF resmi ini memuat diktum keputusan serta daftar tabel persyaratan acuan dan tahapan kritis proses produksi. Detail parameter uji laboratorium atau tata cara permohonan spesifik tidak dijabarkan secara terpisah di dalam dokumen ini, melainkan mengacu pada Peraturan BSN Nomor 4 Tahun 2024 serta SNI 8964:2021."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Regulatory Basis of Reference Requirements",
        "paragraphs": [
          "Certification for Roasted and Ground Coffee references Head of National Standardization Agency (BSN) Decree No. 350/KEP/BSN/8/2024 on the List of Reference Requirements for Conformity Assessment Schemes in the Plant Products and Derivatives Sector, enacted on August 19, 2024.",
          "The decree implements Article 8 paragraph (2) of BSN Regulation No. 9 of 2023 and Article 4 of BSN Regulation No. 4 of 2024 on Conformity Assessment Schemes for Plant Products and Derivatives."
        ]
      },
      {
        "heading": "Scope and General Provisions of the Decree",
        "paragraphs": [
          "Decree Clauses ONE through FOUR establish the reference requirements list covering:"
        ],
        "bullets": [
          "Product types and corresponding SNI numbers and titles, specifically Roasted and ground coffee under SNI 8964:2021.",
          "Critical production process stages that must be controlled to ensure conformity with SNI requirements.",
          "Transition periods whenever a referenced SNI undergoes revision.",
          "Provisions that mandatory SNI schemes follow their respective mandatory enforcement regulations, while SNI mark dimensions and usage follow BSN regulations on SNI mark approval."
        ]
      },
      {
        "heading": "Critical Production Stages for Roasted and Ground Coffee",
        "paragraphs": [
          "In the Appendix to Head of BSN Decree No. 350/KEP/BSN/8/2024 (Page 28, Item 56), four critical production stages are established for Roasted and ground coffee (SNI 8964:2021):"
        ],
        "bullets": [
          "Receipt and inspection of raw materials and packaging materials must meet established requirements.",
          "Roasting must be performed using controlled methods to obtain products conforming to requirements.",
          "Grinding and sieving must be performed using controlled methods to obtain products conforming to requirements.",
          "Product packaging must be performed using controlled methods in compliance with SNI requirements and related regulations."
        ]
      },
      {
        "heading": "Source Document Scope Note",
        "paragraphs": [
          "This official PDF contains the decree clauses and the tabular list of critical production stages. Detailed laboratory test parameters and application procedures are governed separately by BSN Regulation No. 4 of 2024 and SNI 8964:2021."
        ]
      }
    ]
  },
  {
    "slug": "kopi-gula-krimer",
    "scopeNo": 10,
    "categoryPath": "/tanaman",
    "categoryLabelId": "Produk Tanaman",
    "categoryLabelEn": "Plant Products and Derivatives",
    "titleId": "Kopi Gula Krimer Dalam Kemasan",
    "titleEn": "Packaged Coffee, Sugar, and Creamer",
    "articleTitleId": "Sertifikasi Produk Kopi Gula Krimer Dalam Kemasan (SNI 7708:2011): Skema dan Persyaratan Pangan",
    "articleTitleEn": "Packaged Coffee, Sugar, and Creamer Certification (SNI 7708:2011): Scheme and Food Requirements",
    "metaDescriptionId": "Panduan resmi sertifikasi produk Kopi Gula Krimer Dalam Kemasan (SNI 7708:2011) sesuai Lampiran XXXV Peraturan BSN No. 6 Tahun 2019 tentang Skema Penilaian Kesesuaian Sektor Pangan.",
    "metaDescriptionEn": "Official guide to Packaged Coffee, Sugar, and Creamer certification (SNI 7708:2011) under Appendix XXXV of BSN Regulation No. 6 of 2019.",
    "image": "/images/products/kopi-gula-krimer.webp",
    "informasiProdukId": "Sertifikasi Kopi gula krimer dalam kemasan mengacu pada SNI 7708:2011 dalam Lampiran XXXV Peraturan BSN Nomor 6 Tahun 2019 tentang Skema Penilaian Kesesuaian Sektor Pangan.",
    "informasiProdukEn": "Packaged coffee, sugar, and creamer certification references SNI 7708:2011 under Appendix XXXV of BSN Regulation No. 6 of 2019 for the Food Sector.",
    "dokumenReferensi": "10. Skema Kopi Gula Krimer Dalam Kemasan - SNI 7708-2011 - PBSN No. 6 Tahun 2019.pdf",
    "pdfUrl": "/pdf/skema-lspro/10-skema-kopi-gula-krimer.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Kopi Gula Krimer Dalam Kemasan",
        "paragraphs": [
          "Sertifikasi produk Kopi Gula Krimer Dalam Kemasan dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 6 Tahun 2019 tentang Skema Penilaian Kesesuaian Terhadap SNI Sektor Pangan (Lampiran XXXV Petunjuk Teknis Skema Sertifikasi Produk Kopi). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 7708:2011 Kopi gula krimer dalam kemasan.",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Kopi Gula Krimer Dalam Kemasan yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Kopi Gula Krimer Dalam Kemasan dengan mengacu pada SNI 7708:2011 Kopi gula krimer dalam kemasan serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 7708:2011 Kopi gula krimer dalam kemasan beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001, HACCP, atau sistem manajemen keamanan pangan yang diakui).",
          "Pemenuhan kriteria mikrobiologi dalam pangan olahan, batas maksimum cemaran logam berat, dan batas maksimum cemaran kimia sesuai peraturan Badan Pengawas Obat dan Makanan (BPOM) yang berlaku.",
          "Ketentuan bahwa petunjuk teknis ini tidak berlaku untuk produk kopi instan yang telah diberlakukan secara wajib melalui peraturan Menteri Perindustrian tersendiri.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Kopi Gula Krimer Dalam Kemasan dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Packaged Coffee, Sugar, and Creamer",
        "paragraphs": [
          "Product certification for Packaged Coffee, Sugar, and Creamer is conducted under National Standardization Agency (BSN) Regulation No. 6 of 2019 on Conformity Assessment Schemes for SNI in the Food Sector (Appendix XXXV Technical Guidelines for Coffee Product Certification Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 7708:2011 Packaged coffee, sugar, and creamer.",
          "Applying this conformity assessment scheme ensures that Packaged Coffee, Sugar, and Creamer products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Packaged Coffee, Sugar, and Creamer products in accordance with SNI 7708:2011 Packaged coffee, sugar, and creamer and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 7708:2011 Packaged coffee, sugar, and creamer and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001, HACCP, or recognized food safety management systems).",
          "Compliance with processed food microbiological criteria, maximum heavy metal contamination limits, and maximum chemical contamination limits under BPOM regulations.",
          "Exclusion clause noting that this guideline does not apply to instant coffee products governed by separate mandatory Ministry of Industry regulations.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Packaged Coffee, Sugar, and Creamer follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "kakao-bubuk",
    "scopeNo": 11,
    "categoryPath": "/tanaman",
    "categoryLabelId": "Produk Tanaman",
    "categoryLabelEn": "Plant Products and Derivatives",
    "titleId": "Kakao Bubuk",
    "titleEn": "Cocoa Powder",
    "articleTitleId": "Sertifikasi Wajib Kakao Bubuk (SNI 3747:2024): Ruang Lingkup HS 1805.00.00 dan Skema Permenperin",
    "articleTitleEn": "Mandatory Cocoa Powder Certification (SNI 3747:2024): HS 1805.00.00 Scope and MOI Scheme",
    "metaDescriptionId": "Penjelasan resmi pemberlakuan wajib SNI 3747:2024 Kakao Bubuk (HS 1805.00.00) sesuai Peraturan Menteri Perindustrian RI Nomor 10 Tahun 2025.",
    "metaDescriptionEn": "Official explanation of mandatory SNI 3747:2024 Cocoa Powder enforcement (HS 1805.00.00) under Ministry of Industry Regulation No. 10 of 2025.",
    "image": "/images/products/kakao-bubuk.webp",
    "informasiProdukId": "Kakao Bubuk adalah produk yang diperoleh dari bungkil kakao yang diubah bentuknya menjadi bubuk, dengan pos tarif/HS 1805.00.00 sesuai Permenperin No. 10 Tahun 2025.",
    "informasiProdukEn": "Cocoa Powder is a product obtained from cocoa cake converted into powder form, classified under HS Code 1805.00.00 under Ministry of Industry Regulation No. 10 of 2025.",
    "dokumenReferensi": "11. Skema Kakao Bubuk - SNI 3747-2024 - Permenperin No. 10 Tahun 2025 (Halaman 42).pdf",
    "pdfUrl": "/pdf/skema-lspro/11-skema-kakao-bubuk.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Pemberlakuan SNI Wajib Kakao Bubuk",
        "paragraphs": [
          "Berdasarkan Peraturan Menteri Perindustrian RI Nomor 10 Tahun 2025 tentang Pemberlakuan Standar Nasional Indonesia untuk Kakao Bubuk Secara Wajib, Kakao Bubuk adalah produk yang diperoleh dari bungkil kakao yang diubah bentuknya menjadi bubuk.",
          "Regulasi ini memberlakukan SNI 3747:2024 Kakao Bubuk secara wajib untuk menjamin keamanan, kesehatan, dan keselamatan konsumen, memelihara kelestarian fungsi lingkungan hidup, meningkatkan daya saing industri nasional, serta menciptakan persaingan usaha yang sehat."
        ]
      },
      {
        "heading": "Ruang Lingkup Produk, Pos Tarif (HS), dan Pengecualian",
        "paragraphs": [
          "Pemberlakuan wajib SNI 3747:2024 Kakao Bubuk mencakup Kakao Bubuk hasil produksi dalam negeri maupun asal impor yang dipasarkan di dalam wilayah Negara Kesatuan Republik Indonesia dengan nomor Pos Tarif/Harmonized System (HS) 1805.00.00. Kewajiban pemenuhan SNI 3747:2024 berlaku bagi Perusahaan Industri di dalam negeri maupun Produsen di Luar Negeri yang produknya dipasarkan di Indonesia, termasuk ketentuan kepemilikan merek dan penunjukan perwakilan resmi.",
          "Pemberlakuan wajib mencakup kewajiban bagi setiap perusahaan industri, importir, maupun perwakilan resmi untuk memastikan bahwa produk yang beredar di wilayah Indonesia telah memenuhi persyaratan SNI yang ditetapkan. Produk yang tidak memenuhi ketentuan SNI wajib dilarang diedarkan atau diperdagangkan di pasar dalam negeri.",
          "Ketentuan pemberlakuan SNI wajib juga mengatur pengecualian terbatas, antara lain untuk barang contoh keperluan riset dan pengembangan dengan jumlah tertentu, barang contoh uji dalam rangka penerbitan Sertifikat SNI, produk sejenis yang memiliki standar tersendiri, atau barang pribadi penumpang sesuai peraturan perundang-undangan."
        ]
      },
      {
        "heading": "Sistem Sertifikasi dan Persyaratan Pemohon",
        "paragraphs": [
          "Pemenuhan terhadap pemberlakuan SNI wajib dilakukan melalui kegiatan penilaian kesesuaian oleh Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh KAN sesuai lingkup SNI 3747:2024 Kakao Bubuk dan ditunjuk oleh Menteri Perindustrian. Sertifikasi menggunakan skema tipe 5 yang mencakup asesmen kesesuaian proses produksi, sistem manajemen mutu, dan pengujian contoh kakao bubuk.",
          "Dalam pengajuan sertifikasi melalui sistem informasi industri nasional (SIINas), perusahaan industri dalam negeri maupun produsen di luar negeri (melalui Perwakilan Resmi di Indonesia) wajib melengkapi persyaratan pokok berikut:"
        ],
        "bullets": [
          "Mengisi formulir permohonan secara elektronik melalui SIINas serta memilih SNI dan LSPro yang ditunjuk.",
          "Melampirkan akta pendirian perusahaan, perizinan berusaha bidang industri sesuai KBLI yang dipersyaratkan, serta bukti kepemilikan merek dari Direktorat Jenderal Kekayaan Intelektual (atau perjanjian kerja sama merek/maklun apabila berlaku).",
          "Menerapkan sistem manajemen mutu SNI ISO 9001:2015 (atau standar sistem manajemen lain yang diakui dalam peraturan terkait).",
          "Melampirkan dokumentasi alur pengolahan bungkil kakao menjadi bubuk, daftar bahan penolong, pengendalian mutu, serta rancangan kemasan dan penandaan SNI."
        ]
      },
      {
        "heading": "Sertifikat SNI, SPPT SNI, Penandaan, dan Pengawasan",
        "paragraphs": [
          "Setelah LSPro melakukan seleksi, determinasi (audit proses produksi, penilaian sistem manajemen mutu, serta pengambilan dan pengujian contoh produk), review, dan keputusan sertifikasi, LSPro menerbitkan Sertifikat SNI. Setiap Sertifikat SNI hanya berlaku untuk satu lokasi produksi dan mencantumkan identitas perusahaan, alamat pabrik, standar acuan, serta tipe atau varian produk yang disertifikasi.",
          "Peraturan juga mengatur ketentuan kerja sama merek dan maklun, di mana pihak penerima kerja sama atau penerima maklun wajib telah memiliki Sertifikat SNI yang masih berlaku untuk lingkup yang sesuai. Bagi produsen di luar negeri, pengajuan permohonan wajib melalui Perwakilan Resmi atau Perwakilan Perusahaan yang berkedudukan secara sah di wilayah hukum Indonesia.",
          "Berdasarkan Sertifikat SNI yang diterbitkan LSPro, pelaku usaha wajib memperoleh Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) dari pejabat berwenang di Kementerian Perindustrian melalui SIINas sebelum membubuhkan Tanda SNI pada produk atau kemasan. Pembubuhan Tanda SNI harus disertai kode atau informasi penandaan yang mudah dibaca dan tidak mudah hilang sesuai tata cara penggunaan tanda SNI yang ditetapkan dalam peraturan.",
          "Pengawasan pelaksanaan pemberlakuan SNI wajib dilakukan oleh Petugas Pengawas Standar Industri (PPSI) baik di fasilitas produksi maupun di peredaran pasar. Pelanggaran terhadap ketentuan pemberlakuan wajib atau ketidaksesuaian hasil pengawasan dapat dikenai sanksi administratif termasuk pembekuan atau pencabutan Sertifikat SNI dan pencabutan SPPT SNI berdasarkan rekomendasi Kepala Badan."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Mandatory SNI Enforcement for Cocoa Powder",
        "paragraphs": [
          "Under Ministry of Industry Regulation No. 10 of 2025 on Mandatory Enforcement of SNI for Cocoa Powder, Cocoa Powder is a product obtained from cocoa cake converted into powder form.",
          "This regulation enforces SNI 3747:2024 Cocoa Powder mandatorily to safeguard human health and safety, preserve environmental functions, strengthen national industrial competitiveness, and foster fair business competition."
        ]
      },
      {
        "heading": "Product Scope, HS Codes, and Exemptions",
        "paragraphs": [
          "Mandatory enforcement of SNI 3747:2024 Cocoa Powder covers Cocoa Powder from both domestic production and imports marketed in Indonesia under Tariff Post/Harmonized System (HS) Code 1805.00.00. Mandatory compliance with SNI 3747:2024 applies to domestic Industrial Companies and Overseas Manufacturers marketing Cocoa Powder in Indonesia.",
          "The regulation also specifies limited exemptions, including samples for research and development within stipulated quantity limits, test samples for obtaining an SNI Certificate, distinct products governed by separate standards, and personal passenger goods pursuant to statutory regulations."
        ]
      },
      {
        "heading": "Certification System and Applicant Requirements",
        "paragraphs": [
          "Compliance with mandatory SNI is demonstrated through conformity assessment by a Product Certification Body (LSPro) accredited by KAN for SNI 3747:2024 Cocoa Powder and appointed by the Minister of Industry. Certification follows a Type 5 scheme covering production process conformity assessment, quality management systems, and cocoa powder laboratory testing.",
          "When submitting an application via the National Industrial Information System (SIINas), domestic industrial companies and overseas manufacturers (through an Official Representative in Indonesia) must fulfill the following core requirements:"
        ],
        "bullets": [
          "Complete the electronic application via SIINas and select the applicable SNI and appointed LSPro.",
          "Submit corporate deed of establishment, industrial business license matching the required KBLI code, and trademark ownership evidence from DJKI (or brand cooperation/OEM agreements where applicable).",
          "Implement SNI ISO 9001:2015 quality management system (or other recognized management standards specified in the regulation).",
          "Provide processing flowcharts from cocoa cake to powder, auxiliary material lists, quality control records, and packaging/SNI marking designs."
        ]
      },
      {
        "heading": "SNI Certificate, SPPT SNI, Marking, and Supervision",
        "paragraphs": [
          "Following selection, determination (production process/management system audit and sample testing), independent review, and certification decision, LSPro issues an SNI Certificate covering one production site and specifying company identity, factory address, reference standard, and certified product types or variants.",
          "The regulation also governs brand cooperation and toll manufacturing (maklun), requiring the contracted manufacturer to hold a valid SNI Certificate for the relevant scope. Overseas manufacturers must apply through a legally established Official Representative or Company Representative in Indonesia.",
          "Based on the SNI Certificate, the business entity must obtain an SNI Mark Usage Approval Letter (SPPT SNI) from the authorized Ministry of Industry official via SIINas before affixing the SNI mark onto products or packaging. Post-market supervision is carried out by Industrial Standards Supervisory Officers (PPSI), and violations may result in revocation of the SNI Certificate and SPPT SNI upon recommendation of the Head of Agency."
        ]
      }
    ]
  },
  {
    "slug": "minyak-goreng-sawit",
    "scopeNo": 12,
    "categoryPath": "/tanaman",
    "categoryLabelId": "Produk Tanaman",
    "categoryLabelEn": "Plant Products and Derivatives",
    "titleId": "Minyak Goreng Sawit",
    "titleEn": "Palm Cooking Oil",
    "articleTitleId": "Sertifikasi Wajib Minyak Goreng Sawit (SNI 7709:2019): Skema Tipe 5 Sesuai Permenperin No. 14 Tahun 2026",
    "articleTitleEn": "Mandatory Palm Cooking Oil Certification (SNI 7709:2019): Type 5 Scheme under MOI Reg. No. 14 of 2026",
    "metaDescriptionId": "Panduan resmi skema sertifikasi SNI 7709:2019 Minyak Goreng Sawit secara wajib (Tipe 5) berdasarkan Lampiran Permenperin Nomor 14 Tahun 2026.",
    "metaDescriptionEn": "Official guide to mandatory SNI 7709:2019 Palm Cooking Oil certification (Type 5) under Ministry of Industry Regulation No. 14 of 2026.",
    "image": "/images/products/minyak-goreng-sawit.webp",
    "informasiProdukId": "Skema sertifikasi wajib untuk Minyak Goreng Sawit mengacu pada SNI 7709:2019 dan Permenperin Nomor 14 Tahun 2026 menggunakan sistem sertifikasi tipe 5.",
    "informasiProdukEn": "Mandatory certification scheme for Palm Cooking Oil references SNI 7709:2019 and Ministry of Industry Regulation No. 14 of 2026 using Type 5 certification.",
    "dokumenReferensi": "12. Skema Minyak Goreng Sawit - SNI 7709-2019 - Permenperin No. 14 Tahun 2026 (Hal. 7).pdf",
    "pdfUrl": "/pdf/skema-lspro/12-skema-minyak-goreng-sawit.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Pemberlakuan SNI Wajib Minyak Goreng Sawit",
        "paragraphs": [
          "Berdasarkan Peraturan Menteri Perindustrian RI Nomor 14 Tahun 2026 tentang Perubahan atas Permenperin Nomor 3 Tahun 2025 tentang Pemberlakuan SNI untuk Minyak Goreng Sawit Secara Wajib, Minyak Goreng Sawit dalam lingkup peraturan ini merupakan komoditas minyak goreng berbahan dasar kelapa sawit yang diberlakukan Standar Nasional Indonesia secara wajib melalui sistem sertifikasi tipe 5 (lima).",
          "Regulasi ini memberlakukan SNI 7709:2019 Minyak Goreng Sawit secara wajib untuk menjamin keamanan, kesehatan, dan keselamatan konsumen, memelihara kelestarian fungsi lingkungan hidup, meningkatkan daya saing industri nasional, serta menciptakan persaingan usaha yang sehat."
        ]
      },
      {
        "heading": "Ruang Lingkup Produk, Pos Tarif (HS), dan Pengecualian",
        "paragraphs": [
          "Pemberlakuan wajib SNI 7709:2019 Minyak Goreng Sawit mencakup Minyak Goreng Sawit hasil produksi dalam negeri maupun asal impor yang dipasarkan di dalam wilayah Negara Kesatuan Republik Indonesia. Skema sertifikasi berlaku untuk pelaksanaan sertifikasi awal, surveilen, serta sertifikasi ulang/resertifikasi dengan acuan normatif Permenperin Nomor 45 Tahun 2022 tentang Standardisasi Industri dan SNI 7709:2019.",
          "Pemberlakuan wajib mencakup kewajiban bagi setiap perusahaan industri, importir, maupun perwakilan resmi untuk memastikan bahwa produk yang beredar di wilayah Indonesia telah memenuhi persyaratan SNI yang ditetapkan. Produk yang tidak memenuhi ketentuan SNI wajib dilarang diedarkan atau diperdagangkan di pasar dalam negeri.",
          "Ketentuan pemberlakuan SNI wajib juga mengatur pengecualian terbatas, antara lain untuk barang contoh keperluan riset dan pengembangan dengan jumlah tertentu, barang contoh uji dalam rangka penerbitan Sertifikat SNI, produk sejenis yang memiliki standar tersendiri, atau barang pribadi penumpang sesuai peraturan perundang-undangan."
        ]
      },
      {
        "heading": "Sistem Sertifikasi dan Persyaratan Pemohon",
        "paragraphs": [
          "Pemenuhan terhadap pemberlakuan SNI wajib dilakukan melalui kegiatan penilaian kesesuaian oleh Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh KAN sesuai lingkup SNI 7709:2019 Minyak Goreng Sawit dan ditunjuk oleh Menteri Perindustrian. Prosedur sertifikasi menggunakan sistem sertifikasi tipe 5 yang meliputi seleksi permohonan, determinasi (audit pabrik/sistem mutu dan uji contoh), tinjauan, keputusan, penerbitan sertifikat, dan surveilen.",
          "Dalam pengajuan sertifikasi melalui sistem informasi industri nasional (SIINas), perusahaan industri dalam negeri maupun produsen di luar negeri (melalui Perwakilan Resmi di Indonesia) wajib melengkapi persyaratan pokok berikut:"
        ],
        "bullets": [
          "Mengisi formulir permohonan secara elektronik melalui SIINas serta memilih SNI dan LSPro yang ditunjuk.",
          "Melampirkan akta pendirian perusahaan, perizinan berusaha bidang industri sesuai KBLI yang dipersyaratkan, serta bukti kepemilikan merek dari Direktorat Jenderal Kekayaan Intelektual (atau perjanjian kerja sama merek/maklun apabila berlaku).",
          "Menerapkan sistem manajemen mutu SNI ISO 9001:2015 (atau standar sistem manajemen lain yang diakui dalam peraturan terkait).",
          "Memastikan dokumen perizinan industri minyak goreng sawit, sertifikat merek, diagram proses rafinasi dan fraksinasi, serta bukti pengendalian mutu siap diverifikasi melalui SIINas."
        ]
      },
      {
        "heading": "Sertifikat SNI, SPPT SNI, Penandaan, dan Pengawasan",
        "paragraphs": [
          "Setelah LSPro melakukan seleksi, determinasi (audit proses produksi, penilaian sistem manajemen mutu, serta pengambilan dan pengujian contoh produk), review, dan keputusan sertifikasi, LSPro menerbitkan Sertifikat SNI. Setiap Sertifikat SNI hanya berlaku untuk satu lokasi produksi dan mencantumkan identitas perusahaan, alamat pabrik, standar acuan, serta tipe atau varian produk yang disertifikasi.",
          "Peraturan juga mengatur ketentuan kerja sama merek dan maklun, di mana pihak penerima kerja sama atau penerima maklun wajib telah memiliki Sertifikat SNI yang masih berlaku untuk lingkup yang sesuai. Bagi produsen di luar negeri, pengajuan permohonan wajib melalui Perwakilan Resmi atau Perwakilan Perusahaan yang berkedudukan secara sah di wilayah hukum Indonesia.",
          "Berdasarkan Sertifikat SNI yang diterbitkan LSPro, pelaku usaha wajib memperoleh Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) dari pejabat berwenang di Kementerian Perindustrian melalui SIINas sebelum membubuhkan Tanda SNI pada produk atau kemasan. Pembubuhan Tanda SNI harus disertai kode atau informasi penandaan yang mudah dibaca dan tidak mudah hilang sesuai tata cara penggunaan tanda SNI yang ditetapkan dalam peraturan.",
          "Pengawasan pelaksanaan pemberlakuan SNI wajib dilakukan oleh Petugas Pengawas Standar Industri (PPSI) baik di fasilitas produksi maupun di peredaran pasar. Pelanggaran terhadap ketentuan pemberlakuan wajib atau ketidaksesuaian hasil pengawasan dapat dikenai sanksi administratif termasuk pembekuan atau pencabutan Sertifikat SNI dan pencabutan SPPT SNI berdasarkan rekomendasi Kepala Badan."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Mandatory SNI Enforcement for Palm Cooking Oil",
        "paragraphs": [
          "Under Ministry of Industry Regulation No. 14 of 2026 amending Regulation No. 3 of 2025 on Mandatory Enforcement of SNI for Palm Cooking Oil, Palm Cooking Oil under this regulation is palm-based cooking oil subject to mandatory Indonesian National Standard compliance via a Type 5 certification system.",
          "This regulation enforces SNI 7709:2019 Palm Cooking Oil mandatorily to safeguard human health and safety, preserve environmental functions, strengthen national industrial competitiveness, and foster fair business competition."
        ]
      },
      {
        "heading": "Product Scope, HS Codes, and Exemptions",
        "paragraphs": [
          "Mandatory enforcement of SNI 7709:2019 Palm Cooking Oil covers Palm Cooking Oil from both domestic production and imports marketed in Indonesia. The certification scheme applies to initial certification, surveillance, and recertification referencing Ministry of Industry Regulation No. 45 of 2022 and SNI 7709:2019.",
          "The regulation also specifies limited exemptions, including samples for research and development within stipulated quantity limits, test samples for obtaining an SNI Certificate, distinct products governed by separate standards, and personal passenger goods pursuant to statutory regulations."
        ]
      },
      {
        "heading": "Certification System and Applicant Requirements",
        "paragraphs": [
          "Compliance with mandatory SNI is demonstrated through conformity assessment by a Product Certification Body (LSPro) accredited by KAN for SNI 7709:2019 Palm Cooking Oil and appointed by the Minister of Industry. Certification follows a Type 5 procedure comprising application selection, determination (factory/QMS audit and sample testing), review, decision, certificate issuance, and surveillance.",
          "When submitting an application via the National Industrial Information System (SIINas), domestic industrial companies and overseas manufacturers (through an Official Representative in Indonesia) must fulfill the following core requirements:"
        ],
        "bullets": [
          "Complete the electronic application via SIINas and select the applicable SNI and appointed LSPro.",
          "Submit corporate deed of establishment, industrial business license matching the required KBLI code, and trademark ownership evidence from DJKI (or brand cooperation/OEM agreements where applicable).",
          "Implement SNI ISO 9001:2015 quality management system (or other recognized management standards specified in the regulation).",
          "Ensure palm cooking oil industrial licenses, trademark certificates, refining/fractionation flowcharts, and quality control records are ready for verification via SIINas."
        ]
      },
      {
        "heading": "SNI Certificate, SPPT SNI, Marking, and Supervision",
        "paragraphs": [
          "Following selection, determination (production process/management system audit and sample testing), independent review, and certification decision, LSPro issues an SNI Certificate covering one production site and specifying company identity, factory address, reference standard, and certified product types or variants.",
          "The regulation also governs brand cooperation and toll manufacturing (maklun), requiring the contracted manufacturer to hold a valid SNI Certificate for the relevant scope. Overseas manufacturers must apply through a legally established Official Representative or Company Representative in Indonesia.",
          "Based on the SNI Certificate, the business entity must obtain an SNI Mark Usage Approval Letter (SPPT SNI) from the authorized Ministry of Industry official via SIINas before affixing the SNI mark onto products or packaging. Post-market supervision is carried out by Industrial Standards Supervisory Officers (PPSI), and violations may result in revocation of the SNI Certificate and SPPT SNI upon recommendation of the Head of Agency."
        ]
      }
    ]
  },
  {
    "slug": "minyak-goreng",
    "scopeNo": 13,
    "categoryPath": "/tanaman",
    "categoryLabelId": "Produk Tanaman",
    "categoryLabelEn": "Plant Products and Derivatives",
    "titleId": "Minyak Goreng",
    "titleEn": "Cooking Oil",
    "articleTitleId": "Sertifikasi Produk Minyak Goreng (SNI 3741:2013): Definisi, Regulasi Teknis, dan Skema Evaluasi",
    "articleTitleEn": "Cooking Oil Product Certification (SNI 3741:2013): Definition, Technical Regulations, and Evaluation",
    "metaDescriptionId": "Penjelasan resmi skema sertifikasi produk Minyak Goreng (SNI 3741:2013) meliputi definisi produk nabati non-sawit, regulasi teknis kemasan, dan tahapan sertifikasi.",
    "metaDescriptionEn": "Official guide to Cooking Oil product certification (SNI 3741:2013) covering vegetable cooking oil definition, packaging regulations, and certification stages.",
    "image": "/images/products/minyak-goreng.webp",
    "informasiProdukId": "Minyak Goreng adalah bahan pangan dengan komposisi utama trigliserida dari bahan nabati selain kelapa sawit yang telah melalui proses rafinasi/pemurnian untuk menggoreng.",
    "informasiProdukEn": "Cooking Oil is a food material composed mainly of triglycerides from vegetable sources other than palm oil that has undergone refining/purification for frying.",
    "dokumenReferensi": "13. PSN - Skema Minyak Goreng.pdf",
    "pdfUrl": "/pdf/skema-lspro/13-skema-minyak-goreng.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Karakteristik Minyak Goreng",
        "paragraphs": [
          "Berdasarkan dokumen skema sertifikasi resmi LSPro/PSN-SKEMA-36 (Sub Kelompok Produk Minyak Nabati, Lemak, Minyak Biji-Bijian), Minyak Goreng adalah bahan pangan dengan komposisi utama trigliserida yang berasal dari bahan nabati kecuali kelapa sawit, dengan atau tanpa perubahan kimiawi termasuk hidrogenasi, pendinginan, dan telah melalui proses rafinasi atau pemurnian yang digunakan untuk menggoreng.",
          "Dalam pelaksanaan sertifikasi produk, Minyak Goreng dinilai kesesuaiannya terhadap SNI 3741:2013 Minyak goreng melalui skema sertifikasi Tipe 5 yang menggabungkan asesmen proses produksi, penilaian sistem manajemen mutu, serta pengujian contoh produk di laboratorium."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Regulasi Teknis Acuan",
        "paragraphs": [
          "Skema sertifikasi ini berlaku untuk produk Minyak Goreng dengan acuan standar SNI 3741:2013 Minyak goreng. Selain standar produk utama, dokumen skema mencantumkan regulasi teknis dan standar pendukung berikut:"
        ],
        "bullets": [
          "SNI 3741:2013 Minyak goreng beserta standar lain yang diacu di dalamnya.",
          "SNI 0428 Petunjuk Pengambilan Contoh Padatan.",
          "Peraturan Menteri Perdagangan RI Nomor 80/M-DAG/PER/3/2015 tentang Perubahan atas Permendag Nomor 80/M-DAG/PER/10/2014 tentang Minyak Goreng Wajib Kemasan beserta peraturan terkait.",
          "Ketentuan teknis mengenai pelabelan kemasan, kebersihan fasilitas rafinasi, serta kesesuaian spesifikasi mutu minyak goreng nabati non-sawit.",
          "Peraturan Menteri Perdagangan Nomor 09/M-DAG/PER/2/2016 serta SNI dan standar lain yang diacu dalam lingkup produk minyak goreng."
        ]
      },
      {
        "heading": "Persyaratan Dokumen Pemohon Sertifikasi",
        "paragraphs": [
          "Pelaku usaha (produsen dalam negeri maupun importir melalui produsen luar negeri) wajib menyiapkan kelengkapan dokumen administrasi, legalitas perusahaan, serta dokumentasi teknis sebagai dasar tinjauan permohonan oleh Divisi Teknis Sertifikasi:"
        ],
        "bullets": [
          "Dokumen administrasi: surat permohonan sertifikasi, daftar isian permohonan, pedoman mutu, diagram alir proses produksi, daftar induk dokumen dalam bahasa Indonesia atau Inggris, serta surat perjanjian kerja sama sertifikasi.",
          "Dokumen legalitas perusahaan: akta pendirian perusahaan, izin usaha industri (IUI) atau NIB, NPWP, serta sertifikat merek atau tanda daftar merek dari Ditjen HKI (termasuk perjanjian maklun atau penunjukan importir bila relevan).",
          "Dokumen teknis produksi: nama dan alamat pabrik, salinan sertifikat sistem manajemen mutu (seperti SNI ISO 9001:2015 atau standar manajemen terkait dari LSSM terakreditasi), daftar material kritis/bahan baku, desain label/kemasan produk, struktur organisasi penanggung jawab produksi, serta rekaman pengendalian mutu dan kalibrasi peralatan."
        ]
      },
      {
        "heading": "Alur Tahapan Sertifikasi, Surveilen, dan Penandaan",
        "paragraphs": [
          "Proses sertifikasi produk dilaksanakan secara berurutan dengan waktu proses maksimal 30 hari kerja di luar waktu pengujian produk dan penyelesaian tindakan perbaikan oleh pemohon. Tahapan sertifikasi mencakup seleksi (pengajuan dan tinjauan permohonan oleh Divisi Teknis Sertifikasi), determinasi (asesmen proses produksi dan sistem manajemen mutu di lokasi pabrik serta pengambilan contoh produk untuk pengujian laboratorium), tinjauan, keputusan, dan penetapan.",
          "Bagi pemohon yang memproduksi barang dengan merek milik pihak lain (maklun) atau bertindak sebagai importir bagi produsen luar negeri, dokumen skema mensyaratkan bukti perjanjian yang mengikat secara hukum, surat penunjukan importir dari produsen luar negeri, serta kelengkapan NIB dan API Importir. Di fasilitas produksi, pelaku usaha juga harus mendokumentasikan evaluasi pemasok, inspeksi bahan baku, rekaman pengujian rutin, daftar peralatan produksi, serta sertifikat kalibrasi peralatan yang masih berlaku.",
          "Pengambilan contoh produk di fasilitas produksi atau gudang dilakukan oleh petugas pengambil contoh (PPC) sesuai rencana sampling dan standar SNI 0428 atau metode pengambilan contoh yang diacu. Contoh uji kemudian dikirim ke laboratorium penguji yang telah terakreditasi SNI ISO/IEC 17025 untuk memastikan kesesuaian seluruh parameter mutu dan keamanan produk.",
          "Apabila ditemukan ketidaksesuaian selama asesmen pabrik atau hasil uji laboratorium, pemohon wajib melaksanakan koreksi dan tindakan perbaikan sebelum keputusan sertifikasi ditetapkan oleh personel yang independen. Setelah Sertifikat Kesesuaian SNI diterbitkan, pemeliharaan sertifikat dilakukan melalui surveilen berkala serta sertifikasi ulang sebelum masa berlaku berakhir agar konsistensi mutu produk terhadap SNI 3741:2013 Minyak goreng tetap terjaga.",
          "Pemegang sertifikat bertanggung jawab menjaga kesesuaian produk yang diproduksi atau diedarkan, melaporkan perubahan signifikan pada proses produksi maupun manajemen mutu kepada LSPro, serta menggunakan tanda SNI sesuai SPPT SNI yang diterbitkan oleh instansi berwenang. Apabila terjadi pelanggaran ketentuan atau kegagalan pemeliharaan mutu, LSPro dapat melakukan pembekuan hingga pencabutan sertifikat sesuai prosedur yang berlaku."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Characteristics of Cooking Oil",
        "paragraphs": [
          "Based on the official certification scheme document LSPro/PSN-SKEMA-36 (Edible Oils, Fats, Oilseeds Product Subgroup), Cooking Oil is a food material composed mainly of triglycerides derived from vegetable sources other than palm oil, with or without chemical modification including hydrogenation and cooling, that has undergone refining or purification for frying.",
          "During product certification, Cooking Oil is evaluated against SNI 3741:2013 Cooking oil under a Type 5 certification scheme combining production process assessment, quality management system auditing, and laboratory sample testing."
        ]
      },
      {
        "heading": "Scope and Technical Reference Regulations",
        "paragraphs": [
          "This certification scheme applies to Cooking Oil referencing SNI 3741:2013 Cooking oil. In addition to the main product standard, the scheme specifies the following technical regulations and supporting standards:"
        ],
        "bullets": [
          "SNI 3741:2013 Cooking oil and standards referenced therein.",
          "SNI 0428 Solid Sampling Guidelines.",
          "Ministry of Trade Regulation No. 80/M-DAG/PER/3/2015 amending Regulation No. 80/M-DAG/PER/10/2014 on Mandatory Packaged Cooking Oil and related regulations."
        ]
      },
      {
        "heading": "Applicant Documentation Requirements",
        "paragraphs": [
          "Applicants (domestic manufacturers or importers representing overseas manufacturers) must prepare complete administrative, legal, and technical documentation for review by the Certification Technical Division:"
        ],
        "bullets": [
          "Administrative documents: certification application letter, application form, quality manual, production process flowchart, master document list in Indonesian or English, and certification cooperation agreement.",
          "Corporate legal documents: deed of establishment, industrial business license (IUI) or NIB, tax ID (NPWP), and trademark certificate or registration from DJKI (including OEM/toll-manufacturing or importer appointment agreements where applicable).",
          "Technical production documents: factory name and address, copy of accredited quality management system certificate (such as SNI ISO 9001:2015), list of critical raw materials, product label/packaging design, production organizational chart, and routine quality control and equipment calibration records."
        ]
      },
      {
        "heading": "Certification Stages, Surveillance, and Marking",
        "paragraphs": [
          "The product certification workflow proceeds sequentially with a maximum processing time of 30 working days excluding product testing and applicant corrective actions. Stages encompass selection (application submission and review by the Certification Technical Division), determination (on-site production process and quality management system assessment plus sample testing), review, decision, and issuance.",
          "For applicants manufacturing products under third-party brands (toll manufacturing/OEM) or acting as importers for overseas manufacturers, the scheme requires legally binding agreements, an importer appointment letter from the overseas manufacturer, and NIB/API importer credentials. Production facilities must also maintain supplier evaluation records, raw material inspections, routine test records, equipment lists, and valid calibration certificates.",
          "Any nonconformity identified during assessment or laboratory testing must be resolved through verified corrective actions before an independent certification decision is made. Ongoing compliance with SNI 3741:2013 Cooking oil is maintained through periodic surveillance audits and timely recertification."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-sp-36",
    "scopeNo": 14,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Super Fosfat SP-36",
    "titleEn": "Super Phosphate SP-36 Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Super Fosfat SP-36 (SNI 02-3769-2005): Persyaratan, Skema Tipe 5, dan Alur Evaluasi",
    "articleTitleEn": "Super Phosphate SP-36 Fertilizer Certification (SNI 02-3769-2005): Requirements and Type 5 Scheme",
    "metaDescriptionId": "Panduan resmi sertifikasi produk Pupuk Super Fosfat SP-36 (SNI 02-3769-2005) berdasarkan Skema LSPro/PSN-SKEMA-01 dan regulasi pupuk anorganik tunggal wajib.",
    "metaDescriptionEn": "Official guide to Super Phosphate SP-36 Fertilizer certification (SNI 02-3769-2005) under LSPro/PSN-SKEMA-01.",
    "image": "/images/products/pupuk-sp-36.webp",
    "informasiProdukId": "Pupuk SP-36 adalah pupuk fosfat buatan berbentuk butiran (granular) dari batuan fosfat dengan campuran asam fosfat dan asam sulfat, mengandung unsur hara fosfor Ca(H2PO4).",
    "informasiProdukEn": "SP-36 Fertilizer is a granular artificial phosphate fertilizer made from phosphate rock with phosphoric and sulfuric acids, containing phosphorus as monocalcium phosphate Ca(H2PO4).",
    "dokumenReferensi": "18. PSN - Skema Pupuk SP-36.pdf",
    "pdfUrl": "/pdf/skema-lspro/18-skema-pupuk-sp-36.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Karakteristik Pupuk Super Fosfat SP-36",
        "paragraphs": [
          "Berdasarkan dokumen skema sertifikasi resmi LSPro/PSN-SKEMA-01 (Sub Kelompok Produk Pupuk (11.01)), Pupuk SP-36 adalah pupuk fosfat buatan berbentuk butiran (granular) yang dibuat dari batuan fosfat dengan campuran asam fosfat dengan asam sulfat yang komponen utamanya mengandung unsur hara fosfor berupa mono kalsium fosfat, Ca(H2PO4).",
          "Dalam pelaksanaan sertifikasi produk, Pupuk Super Fosfat SP-36 dinilai kesesuaiannya terhadap SNI 02-3769-2005 Pupuk SP-36 melalui skema sertifikasi Tipe 5 yang menggabungkan asesmen proses produksi, penilaian sistem manajemen mutu, serta pengujian contoh produk di laboratorium."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Regulasi Teknis Acuan",
        "paragraphs": [
          "Skema sertifikasi ini berlaku untuk produk Pupuk Super Fosfat SP-36 dengan acuan standar SNI 02-3769-2005 Pupuk SP-36. Selain standar produk utama, dokumen skema mencantumkan regulasi teknis dan standar pendukung berikut:"
        ],
        "bullets": [
          "SNI produk pupuk terkait serta standar lain yang diacu dalam SNI tersebut.",
          "Peraturan Menteri Perindustrian Nomor 25/M-IND/PER/6/2017 tentang Lembaga Penilaian Kesesuaian dalam rangka pemberlakuan dan pengawasan SNI pupuk anorganik tunggal secara wajib.",
          "Peraturan Menteri Perindustrian Nomor 26/M-IND/PER/4/2013 dan perubahannya (Permenperin No. 106/M-IND/PER/11/2015) tentang Pemberlakuan SNI Pupuk Anorganik Tunggal Secara Wajib.",
          "Peraturan Menteri Pertanian Nomor 36/Permentan/SR/10/2017 tentang Pendaftaran Pupuk An-Organik serta peraturan terkait pupuk."
        ]
      },
      {
        "heading": "Persyaratan Dokumen Pemohon Sertifikasi",
        "paragraphs": [
          "Pelaku usaha (produsen dalam negeri maupun importir melalui produsen luar negeri) wajib menyiapkan kelengkapan dokumen administrasi, legalitas perusahaan, serta dokumentasi teknis sebagai dasar tinjauan permohonan oleh Divisi Teknis Sertifikasi:"
        ],
        "bullets": [
          "Dokumen administrasi: surat permohonan sertifikasi, daftar isian permohonan, pedoman mutu, diagram alir proses produksi, daftar induk dokumen dalam bahasa Indonesia atau Inggris, serta surat perjanjian kerja sama sertifikasi.",
          "Dokumen legalitas perusahaan: akta pendirian perusahaan, izin usaha industri (IUI) atau NIB, NPWP, serta sertifikat merek atau tanda daftar merek dari Ditjen HKI (termasuk perjanjian maklun atau penunjukan importir bila relevan).",
          "Dokumen teknis produksi: nama dan alamat pabrik, salinan sertifikat sistem manajemen mutu (seperti SNI ISO 9001:2015 atau standar manajemen terkait dari LSSM terakreditasi), daftar material kritis/bahan baku, desain label/kemasan produk, struktur organisasi penanggung jawab produksi, serta rekaman pengendalian mutu dan kalibrasi peralatan."
        ]
      },
      {
        "heading": "Alur Tahapan Sertifikasi, Surveilen, dan Penandaan",
        "paragraphs": [
          "Proses sertifikasi produk dilaksanakan secara berurutan dengan waktu proses maksimal 30 hari kerja di luar waktu pengujian produk dan penyelesaian tindakan perbaikan oleh pemohon. Tahapan sertifikasi mencakup seleksi (pengajuan dan tinjauan permohonan oleh Divisi Teknis Sertifikasi), determinasi (asesmen proses produksi dan sistem manajemen mutu di lokasi pabrik serta pengambilan contoh produk untuk pengujian laboratorium), tinjauan, keputusan, dan penetapan.",
          "Bagi pemohon yang memproduksi barang dengan merek milik pihak lain (maklun) atau bertindak sebagai importir bagi produsen luar negeri, dokumen skema mensyaratkan bukti perjanjian yang mengikat secara hukum, surat penunjukan importir dari produsen luar negeri, serta kelengkapan NIB dan API Importir. Di fasilitas produksi, pelaku usaha juga harus mendokumentasikan evaluasi pemasok, inspeksi bahan baku, rekaman pengujian rutin, daftar peralatan produksi, serta sertifikat kalibrasi peralatan yang masih berlaku.",
          "Pengambilan contoh produk di fasilitas produksi atau gudang dilakukan oleh petugas pengambil contoh (PPC) sesuai rencana sampling dan standar SNI 0428 atau metode pengambilan contoh yang diacu. Contoh uji kemudian dikirim ke laboratorium penguji yang telah terakreditasi SNI ISO/IEC 17025 untuk memastikan kesesuaian seluruh parameter mutu dan keamanan produk.",
          "Apabila ditemukan ketidaksesuaian selama asesmen pabrik atau hasil uji laboratorium, pemohon wajib melaksanakan koreksi dan tindakan perbaikan sebelum keputusan sertifikasi ditetapkan oleh personel yang independen. Setelah Sertifikat Kesesuaian SNI diterbitkan, pemeliharaan sertifikat dilakukan melalui surveilen berkala serta sertifikasi ulang sebelum masa berlaku berakhir agar konsistensi mutu produk terhadap SNI 02-3769-2005 Pupuk SP-36 tetap terjaga.",
          "Pemegang sertifikat bertanggung jawab menjaga kesesuaian produk yang diproduksi atau diedarkan, melaporkan perubahan signifikan pada proses produksi maupun manajemen mutu kepada LSPro, serta menggunakan tanda SNI sesuai SPPT SNI yang diterbitkan oleh instansi berwenang. Apabila terjadi pelanggaran ketentuan atau kegagalan pemeliharaan mutu, LSPro dapat melakukan pembekuan hingga pencabutan sertifikat sesuai prosedur yang berlaku."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Characteristics of Super Phosphate SP-36 Fertilizer",
        "paragraphs": [
          "Based on the official certification scheme document LSPro/PSN-SKEMA-01 (Fertilizer Product Subgroup (11.01)), SP-36 Fertilizer is an artificial granular phosphate fertilizer made from phosphate rock with a mixture of phosphoric acid and sulfuric acid, whose primary component contains phosphorus in the form of monocalcium phosphate, Ca(H2PO4).",
          "During product certification, Super Phosphate SP-36 Fertilizer is evaluated against SNI 02-3769-2005 SP-36 Fertilizer under a Type 5 certification scheme combining production process assessment, quality management system auditing, and laboratory sample testing."
        ]
      },
      {
        "heading": "Scope and Technical Reference Regulations",
        "paragraphs": [
          "This certification scheme applies to Super Phosphate SP-36 Fertilizer referencing SNI 02-3769-2005 SP-36 Fertilizer. In addition to the main product standard, the scheme specifies the following technical regulations and supporting standards:"
        ],
        "bullets": [
          "Applicable fertilizer SNI and standards referenced therein.",
          "Ministry of Industry Regulation No. 25/M-IND/PER/6/2017 on Conformity Assessment Bodies for mandatory single inorganic fertilizer SNI enforcement.",
          "Ministry of Industry Regulation No. 26/M-IND/PER/4/2013 and its amendment (Regulation No. 106/M-IND/PER/11/2015) on Mandatory SNI for Single Inorganic Fertilizers.",
          "Ministry of Agriculture Regulation No. 36/Permentan/SR/10/2017 on Inorganic Fertilizer Registration and related fertilizer regulations."
        ]
      },
      {
        "heading": "Applicant Documentation Requirements",
        "paragraphs": [
          "Applicants (domestic manufacturers or importers representing overseas manufacturers) must prepare complete administrative, legal, and technical documentation for review by the Certification Technical Division:"
        ],
        "bullets": [
          "Administrative documents: certification application letter, application form, quality manual, production process flowchart, master document list in Indonesian or English, and certification cooperation agreement.",
          "Corporate legal documents: deed of establishment, industrial business license (IUI) or NIB, tax ID (NPWP), and trademark certificate or registration from DJKI (including OEM/toll-manufacturing or importer appointment agreements where applicable).",
          "Technical production documents: factory name and address, copy of accredited quality management system certificate (such as SNI ISO 9001:2015), list of critical raw materials, product label/packaging design, production organizational chart, and routine quality control and equipment calibration records."
        ]
      },
      {
        "heading": "Certification Stages, Surveillance, and Marking",
        "paragraphs": [
          "The product certification workflow proceeds sequentially with a maximum processing time of 30 working days excluding product testing and applicant corrective actions. Stages encompass selection (application submission and review by the Certification Technical Division), determination (on-site production process and quality management system assessment plus sample testing), review, decision, and issuance.",
          "For applicants manufacturing products under third-party brands (toll manufacturing/OEM) or acting as importers for overseas manufacturers, the scheme requires legally binding agreements, an importer appointment letter from the overseas manufacturer, and NIB/API importer credentials. Production facilities must also maintain supplier evaluation records, raw material inspections, routine test records, equipment lists, and valid calibration certificates.",
          "Any nonconformity identified during assessment or laboratory testing must be resolved through verified corrective actions before an independent certification decision is made. Ongoing compliance with SNI 02-3769-2005 SP-36 Fertilizer is maintained through periodic surveillance audits and timely recertification."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-fosfat-alam",
    "scopeNo": 15,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Fosfat Alam untuk Pertanian",
    "titleEn": "Natural Phosphate Fertilizer for Agriculture",
    "articleTitleId": "Sertifikasi Pupuk Fosfat Alam untuk Pertanian (SNI 02-3776-2005): Ketentuan Skema dan Evaluasi",
    "articleTitleEn": "Natural Phosphate Fertilizer Certification (SNI 02-3776-2005): Scheme Provisions and Evaluation",
    "metaDescriptionId": "Informasi resmi sertifikasi Pupuk Fosfat Alam untuk Pertanian (SNI 02-3776-2005) berdasarkan Skema LSPro/PSN-SKEMA-01 dan peraturan pupuk anorganik wajib.",
    "metaDescriptionEn": "Official information on Natural Phosphate Fertilizer certification (SNI 02-3776-2005) under LSPro/PSN-SKEMA-01.",
    "image": "/images/products/pupuk-fosfat-alam.webp",
    "informasiProdukId": "Pupuk Fosfat Alam untuk Pertanian adalah bahan galian yang sebagian besar mengandung mineral kalsium fosfat dari batuan yang diproses menjadi bubuk, butiran, atau granular.",
    "informasiProdukEn": "Natural Phosphate Fertilizer for Agriculture is an excavated mineral material rich in calcium phosphate processed into powder, grain, or granular forms for agricultural use.",
    "dokumenReferensi": "19. PSN - Skema Pupuk Fosfat Alam Untuk Pertanian.pdf",
    "pdfUrl": "/pdf/skema-lspro/19-skema-pupuk-fosfat-alam.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Karakteristik Pupuk Fosfat Alam untuk Pertanian",
        "paragraphs": [
          "Berdasarkan dokumen skema sertifikasi resmi LSPro/PSN-SKEMA-01 (Sub Kelompok Produk Pupuk (11.01)), Pupuk Fosfat Alam untuk Pertanian adalah bahan baku galian yang sebagian besar mengandung mineral kalsium fosfat berasal dari batuan yang diproses menjadi bubuk (powder) untuk dipergunakan secara langsung dalam pertanian, dan dalam aplikasinya dapat dimodifikasi dalam bentuk bubuk, butiran, dan granular.",
          "Dalam pelaksanaan sertifikasi produk, Pupuk Fosfat Alam untuk Pertanian dinilai kesesuaiannya terhadap SNI 02-3776-2005 Pupuk fosfat alam untuk pertanian melalui skema sertifikasi Tipe 5 yang menggabungkan asesmen proses produksi, penilaian sistem manajemen mutu, serta pengujian contoh produk di laboratorium."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Regulasi Teknis Acuan",
        "paragraphs": [
          "Skema sertifikasi ini berlaku untuk produk Pupuk Fosfat Alam untuk Pertanian dengan acuan standar SNI 02-3776-2005 Pupuk fosfat alam untuk pertanian. Selain standar produk utama, dokumen skema mencantumkan regulasi teknis dan standar pendukung berikut:"
        ],
        "bullets": [
          "SNI produk pupuk terkait serta standar lain yang diacu dalam SNI tersebut.",
          "Peraturan Menteri Perindustrian Nomor 25/M-IND/PER/6/2017 tentang Lembaga Penilaian Kesesuaian dalam rangka pemberlakuan dan pengawasan SNI pupuk anorganik tunggal secara wajib.",
          "Peraturan Menteri Perindustrian Nomor 26/M-IND/PER/4/2013 dan perubahannya (Permenperin No. 106/M-IND/PER/11/2015) tentang Pemberlakuan SNI Pupuk Anorganik Tunggal Secara Wajib.",
          "Peraturan Menteri Pertanian Nomor 36/Permentan/SR/10/2017 tentang Pendaftaran Pupuk An-Organik serta peraturan terkait pupuk."
        ]
      },
      {
        "heading": "Persyaratan Dokumen Pemohon Sertifikasi",
        "paragraphs": [
          "Pelaku usaha (produsen dalam negeri maupun importir melalui produsen luar negeri) wajib menyiapkan kelengkapan dokumen administrasi, legalitas perusahaan, serta dokumentasi teknis sebagai dasar tinjauan permohonan oleh Divisi Teknis Sertifikasi:"
        ],
        "bullets": [
          "Dokumen administrasi: surat permohonan sertifikasi, daftar isian permohonan, pedoman mutu, diagram alir proses produksi, daftar induk dokumen dalam bahasa Indonesia atau Inggris, serta surat perjanjian kerja sama sertifikasi.",
          "Dokumen legalitas perusahaan: akta pendirian perusahaan, izin usaha industri (IUI) atau NIB, NPWP, serta sertifikat merek atau tanda daftar merek dari Ditjen HKI (termasuk perjanjian maklun atau penunjukan importir bila relevan).",
          "Dokumen teknis produksi: nama dan alamat pabrik, salinan sertifikat sistem manajemen mutu (seperti SNI ISO 9001:2015 atau standar manajemen terkait dari LSSM terakreditasi), daftar material kritis/bahan baku, desain label/kemasan produk, struktur organisasi penanggung jawab produksi, serta rekaman pengendalian mutu dan kalibrasi peralatan."
        ]
      },
      {
        "heading": "Alur Tahapan Sertifikasi, Surveilen, dan Penandaan",
        "paragraphs": [
          "Proses sertifikasi produk dilaksanakan secara berurutan dengan waktu proses maksimal 30 hari kerja di luar waktu pengujian produk dan penyelesaian tindakan perbaikan oleh pemohon. Tahapan sertifikasi mencakup seleksi (pengajuan dan tinjauan permohonan oleh Divisi Teknis Sertifikasi), determinasi (asesmen proses produksi dan sistem manajemen mutu di lokasi pabrik serta pengambilan contoh produk untuk pengujian laboratorium), tinjauan, keputusan, dan penetapan.",
          "Bagi pemohon yang memproduksi barang dengan merek milik pihak lain (maklun) atau bertindak sebagai importir bagi produsen luar negeri, dokumen skema mensyaratkan bukti perjanjian yang mengikat secara hukum, surat penunjukan importir dari produsen luar negeri, serta kelengkapan NIB dan API Importir. Di fasilitas produksi, pelaku usaha juga harus mendokumentasikan evaluasi pemasok, inspeksi bahan baku, rekaman pengujian rutin, daftar peralatan produksi, serta sertifikat kalibrasi peralatan yang masih berlaku.",
          "Pengambilan contoh produk di fasilitas produksi atau gudang dilakukan oleh petugas pengambil contoh (PPC) sesuai rencana sampling dan standar SNI 0428 atau metode pengambilan contoh yang diacu. Contoh uji kemudian dikirim ke laboratorium penguji yang telah terakreditasi SNI ISO/IEC 17025 untuk memastikan kesesuaian seluruh parameter mutu dan keamanan produk.",
          "Apabila ditemukan ketidaksesuaian selama asesmen pabrik atau hasil uji laboratorium, pemohon wajib melaksanakan koreksi dan tindakan perbaikan sebelum keputusan sertifikasi ditetapkan oleh personel yang independen. Setelah Sertifikat Kesesuaian SNI diterbitkan, pemeliharaan sertifikat dilakukan melalui surveilen berkala serta sertifikasi ulang sebelum masa berlaku berakhir agar konsistensi mutu produk terhadap SNI 02-3776-2005 Pupuk fosfat alam untuk pertanian tetap terjaga.",
          "Pemegang sertifikat bertanggung jawab menjaga kesesuaian produk yang diproduksi atau diedarkan, melaporkan perubahan signifikan pada proses produksi maupun manajemen mutu kepada LSPro, serta menggunakan tanda SNI sesuai SPPT SNI yang diterbitkan oleh instansi berwenang. Apabila terjadi pelanggaran ketentuan atau kegagalan pemeliharaan mutu, LSPro dapat melakukan pembekuan hingga pencabutan sertifikat sesuai prosedur yang berlaku."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Characteristics of Natural Phosphate Fertilizer for Agriculture",
        "paragraphs": [
          "Based on the official certification scheme document LSPro/PSN-SKEMA-01 (Fertilizer Product Subgroup (11.01)), Natural Phosphate Fertilizer for Agriculture is an excavated raw material largely containing calcium phosphate minerals from rock processed into powder for direct agricultural use, which may also be modified into powder, grain, and granular forms.",
          "During product certification, Natural Phosphate Fertilizer for Agriculture is evaluated against SNI 02-3776-2005 Natural phosphate fertilizer for agriculture under a Type 5 certification scheme combining production process assessment, quality management system auditing, and laboratory sample testing."
        ]
      },
      {
        "heading": "Scope and Technical Reference Regulations",
        "paragraphs": [
          "This certification scheme applies to Natural Phosphate Fertilizer for Agriculture referencing SNI 02-3776-2005 Natural phosphate fertilizer for agriculture. In addition to the main product standard, the scheme specifies the following technical regulations and supporting standards:"
        ],
        "bullets": [
          "Applicable fertilizer SNI and standards referenced therein.",
          "Ministry of Industry Regulation No. 25/M-IND/PER/6/2017 on Conformity Assessment Bodies for mandatory single inorganic fertilizer SNI enforcement.",
          "Ministry of Industry Regulation No. 26/M-IND/PER/4/2013 and its amendment (Regulation No. 106/M-IND/PER/11/2015) on Mandatory SNI for Single Inorganic Fertilizers.",
          "Ministry of Agriculture Regulation No. 36/Permentan/SR/10/2017 on Inorganic Fertilizer Registration and related fertilizer regulations."
        ]
      },
      {
        "heading": "Applicant Documentation Requirements",
        "paragraphs": [
          "Applicants (domestic manufacturers or importers representing overseas manufacturers) must prepare complete administrative, legal, and technical documentation for review by the Certification Technical Division:"
        ],
        "bullets": [
          "Administrative documents: certification application letter, application form, quality manual, production process flowchart, master document list in Indonesian or English, and certification cooperation agreement.",
          "Corporate legal documents: deed of establishment, industrial business license (IUI) or NIB, tax ID (NPWP), and trademark certificate or registration from DJKI (including OEM/toll-manufacturing or importer appointment agreements where applicable).",
          "Technical production documents: factory name and address, copy of accredited quality management system certificate (such as SNI ISO 9001:2015), list of critical raw materials, product label/packaging design, production organizational chart, and routine quality control and equipment calibration records."
        ]
      },
      {
        "heading": "Certification Stages, Surveillance, and Marking",
        "paragraphs": [
          "The product certification workflow proceeds sequentially with a maximum processing time of 30 working days excluding product testing and applicant corrective actions. Stages encompass selection (application submission and review by the Certification Technical Division), determination (on-site production process and quality management system assessment plus sample testing), review, decision, and issuance.",
          "For applicants manufacturing products under third-party brands (toll manufacturing/OEM) or acting as importers for overseas manufacturers, the scheme requires legally binding agreements, an importer appointment letter from the overseas manufacturer, and NIB/API importer credentials. Production facilities must also maintain supplier evaluation records, raw material inspections, routine test records, equipment lists, and valid calibration certificates.",
          "Any nonconformity identified during assessment or laboratory testing must be resolved through verified corrective actions before an independent certification decision is made. Ongoing compliance with SNI 02-3776-2005 Natural phosphate fertilizer for agriculture is maintained through periodic surveillance audits and timely recertification."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-kalium-klorida",
    "scopeNo": 16,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Kalium Klorida",
    "titleEn": "Potassium Chloride Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Kalium Klorida / MOP (SNI 02-2805-2005): Ruang Lingkup dan Tahapan Penilaian",
    "articleTitleEn": "Potassium Chloride / MOP Fertilizer Certification (SNI 02-2805-2005): Scope and Assessment",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Kalium Klorida (KCl / MOP) berdasarkan SNI 02-2805-2005 dan Skema LSPro/PSN-SKEMA-01 meliputi persyaratan dokumen, audit, dan uji mutu.",
    "metaDescriptionEn": "Official guide to Potassium Chloride (KCl / MOP) Fertilizer certification under SNI 02-2805-2005 and LSPro/PSN-SKEMA-01.",
    "image": "/images/products/pupuk-kalium-klorida.webp",
    "informasiProdukId": "Pupuk Kalium Klorida adalah pupuk tunggal mengandung unsur hara kalium berbentuk serbuk, butiran, atau gelintiran dengan rumus kimia KCl (disebut juga pupuk MOP).",
    "informasiProdukEn": "Potassium Chloride Fertilizer is a single-nutrient potassium fertilizer in powder, grain, or granular form with the chemical formula KCl (also known as MOP).",
    "dokumenReferensi": "20. PSN - Skema Pupuk Kalium Klorida.pdf",
    "pdfUrl": "/pdf/skema-lspro/20-skema-pupuk-kalium-klorida.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Karakteristik Pupuk Kalium Klorida",
        "paragraphs": [
          "Berdasarkan dokumen skema sertifikasi resmi LSPro/PSN-SKEMA-01 (Sub Kelompok Produk Pupuk (11.01)), Pupuk Kalium Klorida adalah pupuk tunggal yang mengandung unsur hara kalium, berbentuk serbuk, butiran, atau gelintiran dengan rumus kimia KCl, yang juga disebut sebagai pupuk MOP (Muriate of Potash).",
          "Dalam pelaksanaan sertifikasi produk, Pupuk Kalium Klorida dinilai kesesuaiannya terhadap SNI 02-2805-2005 Pupuk kalium klorida melalui skema sertifikasi Tipe 5 yang menggabungkan asesmen proses produksi, penilaian sistem manajemen mutu, serta pengujian contoh produk di laboratorium."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Regulasi Teknis Acuan",
        "paragraphs": [
          "Skema sertifikasi ini berlaku untuk produk Pupuk Kalium Klorida dengan acuan standar SNI 02-2805-2005 Pupuk kalium klorida. Selain standar produk utama, dokumen skema mencantumkan regulasi teknis dan standar pendukung berikut:"
        ],
        "bullets": [
          "SNI produk pupuk terkait serta standar lain yang diacu dalam SNI tersebut.",
          "Peraturan Menteri Perindustrian Nomor 25/M-IND/PER/6/2017 tentang Lembaga Penilaian Kesesuaian dalam rangka pemberlakuan dan pengawasan SNI pupuk anorganik tunggal secara wajib.",
          "Peraturan Menteri Perindustrian Nomor 26/M-IND/PER/4/2013 dan perubahannya (Permenperin No. 106/M-IND/PER/11/2015) tentang Pemberlakuan SNI Pupuk Anorganik Tunggal Secara Wajib.",
          "Peraturan Menteri Pertanian Nomor 36/Permentan/SR/10/2017 tentang Pendaftaran Pupuk An-Organik serta peraturan terkait pupuk."
        ]
      },
      {
        "heading": "Persyaratan Dokumen Pemohon Sertifikasi",
        "paragraphs": [
          "Pelaku usaha (produsen dalam negeri maupun importir melalui produsen luar negeri) wajib menyiapkan kelengkapan dokumen administrasi, legalitas perusahaan, serta dokumentasi teknis sebagai dasar tinjauan permohonan oleh Divisi Teknis Sertifikasi:"
        ],
        "bullets": [
          "Dokumen administrasi: surat permohonan sertifikasi, daftar isian permohonan, pedoman mutu, diagram alir proses produksi, daftar induk dokumen dalam bahasa Indonesia atau Inggris, serta surat perjanjian kerja sama sertifikasi.",
          "Dokumen legalitas perusahaan: akta pendirian perusahaan, izin usaha industri (IUI) atau NIB, NPWP, serta sertifikat merek atau tanda daftar merek dari Ditjen HKI (termasuk perjanjian maklun atau penunjukan importir bila relevan).",
          "Dokumen teknis produksi: nama dan alamat pabrik, salinan sertifikat sistem manajemen mutu (seperti SNI ISO 9001:2015 atau standar manajemen terkait dari LSSM terakreditasi), daftar material kritis/bahan baku, desain label/kemasan produk, struktur organisasi penanggung jawab produksi, serta rekaman pengendalian mutu dan kalibrasi peralatan."
        ]
      },
      {
        "heading": "Alur Tahapan Sertifikasi, Surveilen, dan Penandaan",
        "paragraphs": [
          "Proses sertifikasi produk dilaksanakan secara berurutan dengan waktu proses maksimal 30 hari kerja di luar waktu pengujian produk dan penyelesaian tindakan perbaikan oleh pemohon. Tahapan sertifikasi mencakup seleksi (pengajuan dan tinjauan permohonan oleh Divisi Teknis Sertifikasi), determinasi (asesmen proses produksi dan sistem manajemen mutu di lokasi pabrik serta pengambilan contoh produk untuk pengujian laboratorium), tinjauan, keputusan, dan penetapan.",
          "Bagi pemohon yang memproduksi barang dengan merek milik pihak lain (maklun) atau bertindak sebagai importir bagi produsen luar negeri, dokumen skema mensyaratkan bukti perjanjian yang mengikat secara hukum, surat penunjukan importir dari produsen luar negeri, serta kelengkapan NIB dan API Importir. Di fasilitas produksi, pelaku usaha juga harus mendokumentasikan evaluasi pemasok, inspeksi bahan baku, rekaman pengujian rutin, daftar peralatan produksi, serta sertifikat kalibrasi peralatan yang masih berlaku.",
          "Pengambilan contoh produk di fasilitas produksi atau gudang dilakukan oleh petugas pengambil contoh (PPC) sesuai rencana sampling dan standar SNI 0428 atau metode pengambilan contoh yang diacu. Contoh uji kemudian dikirim ke laboratorium penguji yang telah terakreditasi SNI ISO/IEC 17025 untuk memastikan kesesuaian seluruh parameter mutu dan keamanan produk.",
          "Apabila ditemukan ketidaksesuaian selama asesmen pabrik atau hasil uji laboratorium, pemohon wajib melaksanakan koreksi dan tindakan perbaikan sebelum keputusan sertifikasi ditetapkan oleh personel yang independen. Setelah Sertifikat Kesesuaian SNI diterbitkan, pemeliharaan sertifikat dilakukan melalui surveilen berkala serta sertifikasi ulang sebelum masa berlaku berakhir agar konsistensi mutu produk terhadap SNI 02-2805-2005 Pupuk kalium klorida tetap terjaga.",
          "Pemegang sertifikat bertanggung jawab menjaga kesesuaian produk yang diproduksi atau diedarkan, melaporkan perubahan signifikan pada proses produksi maupun manajemen mutu kepada LSPro, serta menggunakan tanda SNI sesuai SPPT SNI yang diterbitkan oleh instansi berwenang. Apabila terjadi pelanggaran ketentuan atau kegagalan pemeliharaan mutu, LSPro dapat melakukan pembekuan hingga pencabutan sertifikat sesuai prosedur yang berlaku."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Characteristics of Potassium Chloride Fertilizer",
        "paragraphs": [
          "Based on the official certification scheme document LSPro/PSN-SKEMA-01 (Fertilizer Product Subgroup (11.01)), Potassium Chloride Fertilizer is a single-nutrient fertilizer containing potassium in powder, grain, or granular form with the chemical formula KCl, also known as MOP (Muriate of Potash) fertilizer.",
          "During product certification, Potassium Chloride Fertilizer is evaluated against SNI 02-2805-2005 Potassium chloride fertilizer under a Type 5 certification scheme combining production process assessment, quality management system auditing, and laboratory sample testing."
        ]
      },
      {
        "heading": "Scope and Technical Reference Regulations",
        "paragraphs": [
          "This certification scheme applies to Potassium Chloride Fertilizer referencing SNI 02-2805-2005 Potassium chloride fertilizer. In addition to the main product standard, the scheme specifies the following technical regulations and supporting standards:"
        ],
        "bullets": [
          "Applicable fertilizer SNI and standards referenced therein.",
          "Ministry of Industry Regulation No. 25/M-IND/PER/6/2017 on Conformity Assessment Bodies for mandatory single inorganic fertilizer SNI enforcement.",
          "Ministry of Industry Regulation No. 26/M-IND/PER/4/2013 and its amendment (Regulation No. 106/M-IND/PER/11/2015) on Mandatory SNI for Single Inorganic Fertilizers.",
          "Ministry of Agriculture Regulation No. 36/Permentan/SR/10/2017 on Inorganic Fertilizer Registration and related fertilizer regulations."
        ]
      },
      {
        "heading": "Applicant Documentation Requirements",
        "paragraphs": [
          "Applicants (domestic manufacturers or importers representing overseas manufacturers) must prepare complete administrative, legal, and technical documentation for review by the Certification Technical Division:"
        ],
        "bullets": [
          "Administrative documents: certification application letter, application form, quality manual, production process flowchart, master document list in Indonesian or English, and certification cooperation agreement.",
          "Corporate legal documents: deed of establishment, industrial business license (IUI) or NIB, tax ID (NPWP), and trademark certificate or registration from DJKI (including OEM/toll-manufacturing or importer appointment agreements where applicable).",
          "Technical production documents: factory name and address, copy of accredited quality management system certificate (such as SNI ISO 9001:2015), list of critical raw materials, product label/packaging design, production organizational chart, and routine quality control and equipment calibration records."
        ]
      },
      {
        "heading": "Certification Stages, Surveillance, and Marking",
        "paragraphs": [
          "The product certification workflow proceeds sequentially with a maximum processing time of 30 working days excluding product testing and applicant corrective actions. Stages encompass selection (application submission and review by the Certification Technical Division), determination (on-site production process and quality management system assessment plus sample testing), review, decision, and issuance.",
          "For applicants manufacturing products under third-party brands (toll manufacturing/OEM) or acting as importers for overseas manufacturers, the scheme requires legally binding agreements, an importer appointment letter from the overseas manufacturer, and NIB/API importer credentials. Production facilities must also maintain supplier evaluation records, raw material inspections, routine test records, equipment lists, and valid calibration certificates.",
          "Any nonconformity identified during assessment or laboratory testing must be resolved through verified corrective actions before an independent certification decision is made. Ongoing compliance with SNI 02-2805-2005 Potassium chloride fertilizer is maintained through periodic surveillance audits and timely recertification."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-tsp",
    "scopeNo": 17,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Tripel Super Fosfat / TSP",
    "titleEn": "Triple Super Phosphate (TSP) Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Tripel Super Fosfat / TSP (SNI 02-0086-2005): Persyaratan dan Alur Skema Tipe 5",
    "articleTitleEn": "Triple Super Phosphate / TSP Fertilizer Certification (SNI 02-0086-2005): Requirements and Type 5 Flow",
    "metaDescriptionId": "Panduan resmi sertifikasi produk Pupuk Tripel Super Fosfat / TSP (SNI 02-0086-2005) sesuai Skema LSPro/PSN-SKEMA-01 dan regulasi pupuk anorganik tunggal wajib.",
    "metaDescriptionEn": "Official guide to Triple Super Phosphate (TSP) Fertilizer certification under SNI 02-0086-2005 and LSPro/PSN-SKEMA-01.",
    "image": "/images/products/pupuk-tsp.webp",
    "informasiProdukId": "Pupuk Tripel Super Fosfat (TSP) adalah pupuk buatan berbentuk butiran (granular) hasil reaksi batuan fosfat dengan asam fosfat dengan komponen utama Ca(H2PO4)2.",
    "informasiProdukEn": "Triple Super Phosphate (TSP) is an artificial granular fertilizer produced by reacting phosphate rock with phosphoric acid, primarily composed of Ca(H2PO4)2.",
    "dokumenReferensi": "21. PSN - Skema Pupuk TSP.pdf",
    "pdfUrl": "/pdf/skema-lspro/21-skema-pupuk-tsp.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Karakteristik Pupuk Tripel Super Fosfat / TSP",
        "paragraphs": [
          "Berdasarkan dokumen skema sertifikasi resmi LSPro/PSN-SKEMA-01 (Sub Kelompok Produk Pupuk (11.01)), Pupuk Tripel Super Fosfat / TSP adalah pupuk buatan berbentuk butiran (granular) yang dibuat dari reaksi batuan fosfat dengan asam fosfat sehingga dihasilkan senyawa dengan komponen utama mono kalsium fosfat, Ca(H2PO4)2.",
          "Dalam pelaksanaan sertifikasi produk, Pupuk Tripel Super Fosfat / TSP dinilai kesesuaiannya terhadap SNI 02-0086-2005 Pupuk tripel super fosfat / TSP melalui skema sertifikasi Tipe 5 yang menggabungkan asesmen proses produksi, penilaian sistem manajemen mutu, serta pengujian contoh produk di laboratorium."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Regulasi Teknis Acuan",
        "paragraphs": [
          "Skema sertifikasi ini berlaku untuk produk Pupuk Tripel Super Fosfat / TSP dengan acuan standar SNI 02-0086-2005 Pupuk tripel super fosfat / TSP. Selain standar produk utama, dokumen skema mencantumkan regulasi teknis dan standar pendukung berikut:"
        ],
        "bullets": [
          "SNI produk pupuk terkait serta standar lain yang diacu dalam SNI tersebut.",
          "Peraturan Menteri Perindustrian Nomor 25/M-IND/PER/6/2017 tentang Lembaga Penilaian Kesesuaian dalam rangka pemberlakuan dan pengawasan SNI pupuk anorganik tunggal secara wajib.",
          "Peraturan Menteri Perindustrian Nomor 26/M-IND/PER/4/2013 dan perubahannya (Permenperin No. 106/M-IND/PER/11/2015) tentang Pemberlakuan SNI Pupuk Anorganik Tunggal Secara Wajib.",
          "Peraturan Menteri Pertanian Nomor 36/Permentan/SR/10/2017 tentang Pendaftaran Pupuk An-Organik serta peraturan terkait pupuk."
        ]
      },
      {
        "heading": "Persyaratan Dokumen Pemohon Sertifikasi",
        "paragraphs": [
          "Pelaku usaha (produsen dalam negeri maupun importir melalui produsen luar negeri) wajib menyiapkan kelengkapan dokumen administrasi, legalitas perusahaan, serta dokumentasi teknis sebagai dasar tinjauan permohonan oleh Divisi Teknis Sertifikasi:"
        ],
        "bullets": [
          "Dokumen administrasi: surat permohonan sertifikasi, daftar isian permohonan, pedoman mutu, diagram alir proses produksi, daftar induk dokumen dalam bahasa Indonesia atau Inggris, serta surat perjanjian kerja sama sertifikasi.",
          "Dokumen legalitas perusahaan: akta pendirian perusahaan, izin usaha industri (IUI) atau NIB, NPWP, serta sertifikat merek atau tanda daftar merek dari Ditjen HKI (termasuk perjanjian maklun atau penunjukan importir bila relevan).",
          "Dokumen teknis produksi: nama dan alamat pabrik, salinan sertifikat sistem manajemen mutu (seperti SNI ISO 9001:2015 atau standar manajemen terkait dari LSSM terakreditasi), daftar material kritis/bahan baku, desain label/kemasan produk, struktur organisasi penanggung jawab produksi, serta rekaman pengendalian mutu dan kalibrasi peralatan."
        ]
      },
      {
        "heading": "Alur Tahapan Sertifikasi, Surveilen, dan Penandaan",
        "paragraphs": [
          "Proses sertifikasi produk dilaksanakan secara berurutan dengan waktu proses maksimal 30 hari kerja di luar waktu pengujian produk dan penyelesaian tindakan perbaikan oleh pemohon. Tahapan sertifikasi mencakup seleksi (pengajuan dan tinjauan permohonan oleh Divisi Teknis Sertifikasi), determinasi (asesmen proses produksi dan sistem manajemen mutu di lokasi pabrik serta pengambilan contoh produk untuk pengujian laboratorium), tinjauan, keputusan, dan penetapan.",
          "Bagi pemohon yang memproduksi barang dengan merek milik pihak lain (maklun) atau bertindak sebagai importir bagi produsen luar negeri, dokumen skema mensyaratkan bukti perjanjian yang mengikat secara hukum, surat penunjukan importir dari produsen luar negeri, serta kelengkapan NIB dan API Importir. Di fasilitas produksi, pelaku usaha juga harus mendokumentasikan evaluasi pemasok, inspeksi bahan baku, rekaman pengujian rutin, daftar peralatan produksi, serta sertifikat kalibrasi peralatan yang masih berlaku.",
          "Pengambilan contoh produk di fasilitas produksi atau gudang dilakukan oleh petugas pengambil contoh (PPC) sesuai rencana sampling dan standar SNI 0428 atau metode pengambilan contoh yang diacu. Contoh uji kemudian dikirim ke laboratorium penguji yang telah terakreditasi SNI ISO/IEC 17025 untuk memastikan kesesuaian seluruh parameter mutu dan keamanan produk.",
          "Apabila ditemukan ketidaksesuaian selama asesmen pabrik atau hasil uji laboratorium, pemohon wajib melaksanakan koreksi dan tindakan perbaikan sebelum keputusan sertifikasi ditetapkan oleh personel yang independen. Setelah Sertifikat Kesesuaian SNI diterbitkan, pemeliharaan sertifikat dilakukan melalui surveilen berkala serta sertifikasi ulang sebelum masa berlaku berakhir agar konsistensi mutu produk terhadap SNI 02-0086-2005 Pupuk tripel super fosfat / TSP tetap terjaga.",
          "Pemegang sertifikat bertanggung jawab menjaga kesesuaian produk yang diproduksi atau diedarkan, melaporkan perubahan signifikan pada proses produksi maupun manajemen mutu kepada LSPro, serta menggunakan tanda SNI sesuai SPPT SNI yang diterbitkan oleh instansi berwenang. Apabila terjadi pelanggaran ketentuan atau kegagalan pemeliharaan mutu, LSPro dapat melakukan pembekuan hingga pencabutan sertifikat sesuai prosedur yang berlaku."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Characteristics of Triple Super Phosphate (TSP) Fertilizer",
        "paragraphs": [
          "Based on the official certification scheme document LSPro/PSN-SKEMA-01 (Fertilizer Product Subgroup (11.01)), Triple Super Phosphate (TSP) Fertilizer is an artificial granular fertilizer made by reacting phosphate rock with phosphoric acid, producing a compound whose main component is monocalcium phosphate, Ca(H2PO4)2.",
          "During product certification, Triple Super Phosphate (TSP) Fertilizer is evaluated against SNI 02-0086-2005 Triple super phosphate / TSP fertilizer under a Type 5 certification scheme combining production process assessment, quality management system auditing, and laboratory sample testing."
        ]
      },
      {
        "heading": "Scope and Technical Reference Regulations",
        "paragraphs": [
          "This certification scheme applies to Triple Super Phosphate (TSP) Fertilizer referencing SNI 02-0086-2005 Triple super phosphate / TSP fertilizer. In addition to the main product standard, the scheme specifies the following technical regulations and supporting standards:"
        ],
        "bullets": [
          "Applicable fertilizer SNI and standards referenced therein.",
          "Ministry of Industry Regulation No. 25/M-IND/PER/6/2017 on Conformity Assessment Bodies for mandatory single inorganic fertilizer SNI enforcement.",
          "Ministry of Industry Regulation No. 26/M-IND/PER/4/2013 and its amendment (Regulation No. 106/M-IND/PER/11/2015) on Mandatory SNI for Single Inorganic Fertilizers.",
          "Ministry of Agriculture Regulation No. 36/Permentan/SR/10/2017 on Inorganic Fertilizer Registration and related fertilizer regulations."
        ]
      },
      {
        "heading": "Applicant Documentation Requirements",
        "paragraphs": [
          "Applicants (domestic manufacturers or importers representing overseas manufacturers) must prepare complete administrative, legal, and technical documentation for review by the Certification Technical Division:"
        ],
        "bullets": [
          "Administrative documents: certification application letter, application form, quality manual, production process flowchart, master document list in Indonesian or English, and certification cooperation agreement.",
          "Corporate legal documents: deed of establishment, industrial business license (IUI) or NIB, tax ID (NPWP), and trademark certificate or registration from DJKI (including OEM/toll-manufacturing or importer appointment agreements where applicable).",
          "Technical production documents: factory name and address, copy of accredited quality management system certificate (such as SNI ISO 9001:2015), list of critical raw materials, product label/packaging design, production organizational chart, and routine quality control and equipment calibration records."
        ]
      },
      {
        "heading": "Certification Stages, Surveillance, and Marking",
        "paragraphs": [
          "The product certification workflow proceeds sequentially with a maximum processing time of 30 working days excluding product testing and applicant corrective actions. Stages encompass selection (application submission and review by the Certification Technical Division), determination (on-site production process and quality management system assessment plus sample testing), review, decision, and issuance.",
          "For applicants manufacturing products under third-party brands (toll manufacturing/OEM) or acting as importers for overseas manufacturers, the scheme requires legally binding agreements, an importer appointment letter from the overseas manufacturer, and NIB/API importer credentials. Production facilities must also maintain supplier evaluation records, raw material inspections, routine test records, equipment lists, and valid calibration certificates.",
          "Any nonconformity identified during assessment or laboratory testing must be resolved through verified corrective actions before an independent certification decision is made. Ongoing compliance with SNI 02-0086-2005 Triple super phosphate / TSP fertilizer is maintained through periodic surveillance audits and timely recertification."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-npk-padat",
    "scopeNo": 18,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk NPK Padat",
    "titleEn": "Solid NPK Fertilizer",
    "articleTitleId": "Sertifikasi Wajib Pupuk NPK Padat (SNI 2803:2024): Ruang Lingkup HS ex. 3105.20.00 dan Persyaratan SIINas",
    "articleTitleEn": "Mandatory Solid NPK Fertilizer Certification (SNI 2803:2024): HS ex. 3105.20.00 and SIINas",
    "metaDescriptionId": "Penjelasan resmi skema sertifikasi SNI 2803:2024 Pupuk NPK Padat secara wajib (HS ex. 3105.20.00, KBLI 20123/20124) sesuai Lampiran Permenperin Nomor 11 Tahun 2025.",
    "metaDescriptionEn": "Official guide to mandatory SNI 2803:2024 Solid NPK Fertilizer certification under Ministry of Industry Regulation No. 11 of 2025.",
    "image": "/images/products/pupuk-npk-padat.webp",
    "informasiProdukId": "Pupuk NPK Padat yang diberlakukan SNI 2803:2024 secara wajib memiliki pos tarif/HS ex. 3105.20.00 dengan KBLI 20123 dan/atau 20124 sesuai Permenperin No. 11 Tahun 2025.",
    "informasiProdukEn": "Mandatory SNI 2803:2024 Solid NPK Fertilizer falls under HS Code ex. 3105.20.00 and KBLI 20123/20124 under Ministry of Industry Regulation No. 11 of 2025.",
    "dokumenReferensi": "22. Skema Pupuk NPK Padat - SNI 2803-2024 - Lamp. Permenperin No. 11 Tahun 2025.pdf",
    "pdfUrl": "/pdf/skema-lspro/22-skema-pupuk-npk-padat.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Pemberlakuan SNI Wajib Pupuk NPK Padat",
        "paragraphs": [
          "Berdasarkan Lampiran Peraturan Menteri Perindustrian RI Nomor 11 Tahun 2025 tentang Pemberlakuan SNI untuk Nitrogen, Fosfor, dan Kalium Padat Secara Wajib, Pupuk NPK Padat dalam lampiran skema sertifikasi ini merupakan produk pupuk majemuk padat mengandung unsur hara nitrogen, fosfor, dan kalium yang diberlakukan SNI secara wajib.",
          "Regulasi ini memberlakukan SNI 2803:2024 Pupuk NPK Padat secara wajib untuk menjamin keamanan, kesehatan, dan keselamatan konsumen, memelihara kelestarian fungsi lingkungan hidup, meningkatkan daya saing industri nasional, serta menciptakan persaingan usaha yang sehat."
        ]
      },
      {
        "heading": "Ruang Lingkup Produk, Pos Tarif (HS), dan Pengecualian",
        "paragraphs": [
          "Pemberlakuan wajib SNI 2803:2024 Pupuk NPK Padat mencakup Pupuk NPK Padat hasil produksi dalam negeri maupun asal impor yang dipasarkan di dalam wilayah Negara Kesatuan Republik Indonesia dengan nomor pos tarif/harmonized system (HS) ex. 3105.20.00. Skema ini berlaku untuk pelaksanaan sertifikasi awal, surveilen, dan sertifikasi ulang/resertifikasi dengan acuan normatif SNI 2803:2024 dan Permenperin Nomor 45 Tahun 2022.",
          "Pemberlakuan wajib mencakup kewajiban bagi setiap perusahaan industri, importir, maupun perwakilan resmi untuk memastikan bahwa produk yang beredar di wilayah Indonesia telah memenuhi persyaratan SNI yang ditetapkan. Produk yang tidak memenuhi ketentuan SNI wajib dilarang diedarkan atau diperdagangkan di pasar dalam negeri.",
          "Ketentuan pemberlakuan SNI wajib juga mengatur pengecualian terbatas, antara lain untuk barang contoh keperluan riset dan pengembangan dengan jumlah tertentu, barang contoh uji dalam rangka penerbitan Sertifikat SNI, produk sejenis yang memiliki standar tersendiri, atau barang pribadi penumpang sesuai peraturan perundang-undangan."
        ]
      },
      {
        "heading": "Sistem Sertifikasi dan Persyaratan Pemohon",
        "paragraphs": [
          "Pemenuhan terhadap pemberlakuan SNI wajib dilakukan melalui kegiatan penilaian kesesuaian oleh Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh KAN sesuai lingkup SNI 2803:2024 Pupuk NPK Padat dan ditunjuk oleh Menteri Perindustrian. Sertifikasi dilaksanakan oleh LSPro yang ditunjuk melalui seleksi elektronik SIINas, determinasi kesesuaian proses produksi (KBLI 20123 dan/atau KBLI 20124) serta pengujian mutu pupuk NPK padat.",
          "Dalam pengajuan sertifikasi melalui sistem informasi industri nasional (SIINas), perusahaan industri dalam negeri maupun produsen di luar negeri (melalui Perwakilan Resmi di Indonesia) wajib melengkapi persyaratan pokok berikut:"
        ],
        "bullets": [
          "Mengisi formulir permohonan secara elektronik melalui SIINas serta memilih SNI dan LSPro yang ditunjuk.",
          "Melampirkan akta pendirian perusahaan, perizinan berusaha bidang industri sesuai KBLI yang dipersyaratkan, serta bukti kepemilikan merek dari Direktorat Jenderal Kekayaan Intelektual (atau perjanjian kerja sama merek/maklun apabila berlaku).",
          "Menerapkan sistem manajemen mutu SNI ISO 9001:2015 (atau standar sistem manajemen lain yang diakui dalam peraturan terkait).",
          "Mengunggah bukti kepemilikan sertifikat merek kelas 1 (satu) milik sendiri dari Ditjen Kekayaan Intelektual Kementerian Hukum serta perizinan berusaha ruang lingkup industri pupuk."
        ]
      },
      {
        "heading": "Sertifikat SNI, SPPT SNI, Penandaan, dan Pengawasan",
        "paragraphs": [
          "Setelah LSPro melakukan seleksi, determinasi (audit proses produksi, penilaian sistem manajemen mutu, serta pengambilan dan pengujian contoh produk), review, dan keputusan sertifikasi, LSPro menerbitkan Sertifikat SNI. Setiap Sertifikat SNI hanya berlaku untuk satu lokasi produksi dan mencantumkan identitas perusahaan, alamat pabrik, standar acuan, serta tipe atau varian produk yang disertifikasi.",
          "Peraturan juga mengatur ketentuan kerja sama merek dan maklun, di mana pihak penerima kerja sama atau penerima maklun wajib telah memiliki Sertifikat SNI yang masih berlaku untuk lingkup yang sesuai. Bagi produsen di luar negeri, pengajuan permohonan wajib melalui Perwakilan Resmi atau Perwakilan Perusahaan yang berkedudukan secara sah di wilayah hukum Indonesia.",
          "Berdasarkan Sertifikat SNI yang diterbitkan LSPro, pelaku usaha wajib memperoleh Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) dari pejabat berwenang di Kementerian Perindustrian melalui SIINas sebelum membubuhkan Tanda SNI pada produk atau kemasan. Pembubuhan Tanda SNI harus disertai kode atau informasi penandaan yang mudah dibaca dan tidak mudah hilang sesuai tata cara penggunaan tanda SNI yang ditetapkan dalam peraturan.",
          "Pengawasan pelaksanaan pemberlakuan SNI wajib dilakukan oleh Petugas Pengawas Standar Industri (PPSI) baik di fasilitas produksi maupun di peredaran pasar. Pelanggaran terhadap ketentuan pemberlakuan wajib atau ketidaksesuaian hasil pengawasan dapat dikenai sanksi administratif termasuk pembekuan atau pencabutan Sertifikat SNI dan pencabutan SPPT SNI berdasarkan rekomendasi Kepala Badan."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Mandatory SNI Enforcement for Solid NPK Fertilizer",
        "paragraphs": [
          "Under Appendix to Ministry of Industry Regulation No. 11 of 2025 on Mandatory Enforcement of SNI for Solid Nitrogen, Phosphorus, and Potassium, Solid NPK Fertilizer in this certification scheme refers to solid compound fertilizer containing nitrogen, phosphorus, and potassium subject to mandatory SNI enforcement.",
          "This regulation enforces SNI 2803:2024 Solid NPK Fertilizer mandatorily to safeguard human health and safety, preserve environmental functions, strengthen national industrial competitiveness, and foster fair business competition."
        ]
      },
      {
        "heading": "Product Scope, HS Codes, and Exemptions",
        "paragraphs": [
          "Mandatory enforcement of SNI 2803:2024 Solid NPK Fertilizer covers Solid NPK Fertilizer from both domestic production and imports marketed in Indonesia under Tariff Post/HS Code ex. 3105.20.00. This scheme applies to initial certification, surveillance, and recertification referencing SNI 2803:2024 and Ministry of Industry Regulation No. 45 of 2022.",
          "The regulation also specifies limited exemptions, including samples for research and development within stipulated quantity limits, test samples for obtaining an SNI Certificate, distinct products governed by separate standards, and personal passenger goods pursuant to statutory regulations."
        ]
      },
      {
        "heading": "Certification System and Applicant Requirements",
        "paragraphs": [
          "Compliance with mandatory SNI is demonstrated through conformity assessment by a Product Certification Body (LSPro) accredited by KAN for SNI 2803:2024 Solid NPK Fertilizer and appointed by the Minister of Industry. Certification is performed by an appointed LSPro via electronic SIINas selection, conformity determination of production processes (KBLI 20123 and/or 20124), and solid NPK testing.",
          "When submitting an application via the National Industrial Information System (SIINas), domestic industrial companies and overseas manufacturers (through an Official Representative in Indonesia) must fulfill the following core requirements:"
        ],
        "bullets": [
          "Complete the electronic application via SIINas and select the applicable SNI and appointed LSPro.",
          "Submit corporate deed of establishment, industrial business license matching the required KBLI code, and trademark ownership evidence from DJKI (or brand cooperation/OEM agreements where applicable).",
          "Implement SNI ISO 9001:2015 quality management system (or other recognized management standards specified in the regulation).",
          "Upload Class 1 trademark certificate ownership issued by DJKI Ministry of Law and industrial business licensing covering fertilizer manufacturing."
        ]
      },
      {
        "heading": "SNI Certificate, SPPT SNI, Marking, and Supervision",
        "paragraphs": [
          "Following selection, determination (production process/management system audit and sample testing), independent review, and certification decision, LSPro issues an SNI Certificate covering one production site and specifying company identity, factory address, reference standard, and certified product types or variants.",
          "The regulation also governs brand cooperation and toll manufacturing (maklun), requiring the contracted manufacturer to hold a valid SNI Certificate for the relevant scope. Overseas manufacturers must apply through a legally established Official Representative or Company Representative in Indonesia.",
          "Based on the SNI Certificate, the business entity must obtain an SNI Mark Usage Approval Letter (SPPT SNI) from the authorized Ministry of Industry official via SIINas before affixing the SNI mark onto products or packaging. Post-market supervision is carried out by Industrial Standards Supervisory Officers (PPSI), and violations may result in revocation of the SNI Certificate and SPPT SNI upon recommendation of the Head of Agency."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-amonium-sulfat-za",
    "scopeNo": 19,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Amonium Sulfat (ZA)",
    "titleEn": "Ammonium Sulfate (ZA) Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Amonium Sulfat / ZA (SNI 02-1760-2005): Definisi, Regulasi, dan Prosedur",
    "articleTitleEn": "Ammonium Sulfate / ZA Fertilizer Certification (SNI 02-1760-2005): Definition and Procedure",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Amonium Sulfat (ZA) mengacu pada SNI 02-1760-2005 dan Skema LSPro/PSN-SKEMA-01.",
    "metaDescriptionEn": "Official guide to Ammonium Sulfate (ZA) Fertilizer certification under SNI 02-1760-2005 and LSPro/PSN-SKEMA-01.",
    "image": "/images/products/pupuk-amonium-sulfat-za.webp",
    "informasiProdukId": "Pupuk Amonium Sulfat (ZA) adalah pupuk buatan berbentuk kristal dengan rumus kimia (NH4)2SO4 yang mengandung unsur hara nitrogen dan belerang.",
    "informasiProdukEn": "Ammonium Sulfate (ZA) Fertilizer is an artificial crystalline fertilizer with the chemical formula (NH4)2SO4 containing nitrogen and sulfur nutrients.",
    "dokumenReferensi": "23. PSN - Skema Pupuk Amonium Sulfat (ZA).pdf",
    "pdfUrl": "/pdf/skema-lspro/23-skema-pupuk-amonium-sulfat-za.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Karakteristik Pupuk Amonium Sulfat (ZA)",
        "paragraphs": [
          "Berdasarkan dokumen skema sertifikasi resmi LSPro/PSN-SKEMA-01 (Sub Kelompok Produk Pupuk (11.01)), Pupuk Amonium Sulfat (ZA) adalah pupuk buatan berbentuk kristal dengan rumus kimia (NH4)2SO4 yang mengandung unsur hara nitrogen dan belerang, yang juga disebut sebagai pupuk ZA (Zwavelzuur Ammoniak).",
          "Dalam pelaksanaan sertifikasi produk, Pupuk Amonium Sulfat (ZA) dinilai kesesuaiannya terhadap SNI 02-1760-2005 Pupuk amonium sulfat melalui skema sertifikasi Tipe 5 yang menggabungkan asesmen proses produksi, penilaian sistem manajemen mutu, serta pengujian contoh produk di laboratorium."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Regulasi Teknis Acuan",
        "paragraphs": [
          "Skema sertifikasi ini berlaku untuk produk Pupuk Amonium Sulfat (ZA) dengan acuan standar SNI 02-1760-2005 Pupuk amonium sulfat. Selain standar produk utama, dokumen skema mencantumkan regulasi teknis dan standar pendukung berikut:"
        ],
        "bullets": [
          "SNI produk pupuk terkait serta standar lain yang diacu dalam SNI tersebut.",
          "Peraturan Menteri Perindustrian Nomor 25/M-IND/PER/6/2017 tentang Lembaga Penilaian Kesesuaian dalam rangka pemberlakuan dan pengawasan SNI pupuk anorganik tunggal secara wajib.",
          "Peraturan Menteri Perindustrian Nomor 26/M-IND/PER/4/2013 dan perubahannya (Permenperin No. 106/M-IND/PER/11/2015) tentang Pemberlakuan SNI Pupuk Anorganik Tunggal Secara Wajib.",
          "Peraturan Menteri Pertanian Nomor 36/Permentan/SR/10/2017 tentang Pendaftaran Pupuk An-Organik serta peraturan terkait pupuk."
        ]
      },
      {
        "heading": "Persyaratan Dokumen Pemohon Sertifikasi",
        "paragraphs": [
          "Pelaku usaha (produsen dalam negeri maupun importir melalui produsen luar negeri) wajib menyiapkan kelengkapan dokumen administrasi, legalitas perusahaan, serta dokumentasi teknis sebagai dasar tinjauan permohonan oleh Divisi Teknis Sertifikasi:"
        ],
        "bullets": [
          "Dokumen administrasi: surat permohonan sertifikasi, daftar isian permohonan, pedoman mutu, diagram alir proses produksi, daftar induk dokumen dalam bahasa Indonesia atau Inggris, serta surat perjanjian kerja sama sertifikasi.",
          "Dokumen legalitas perusahaan: akta pendirian perusahaan, izin usaha industri (IUI) atau NIB, NPWP, serta sertifikat merek atau tanda daftar merek dari Ditjen HKI (termasuk perjanjian maklun atau penunjukan importir bila relevan).",
          "Dokumen teknis produksi: nama dan alamat pabrik, salinan sertifikat sistem manajemen mutu (seperti SNI ISO 9001:2015 atau standar manajemen terkait dari LSSM terakreditasi), daftar material kritis/bahan baku, desain label/kemasan produk, struktur organisasi penanggung jawab produksi, serta rekaman pengendalian mutu dan kalibrasi peralatan."
        ]
      },
      {
        "heading": "Alur Tahapan Sertifikasi, Surveilen, dan Penandaan",
        "paragraphs": [
          "Proses sertifikasi produk dilaksanakan secara berurutan dengan waktu proses maksimal 30 hari kerja di luar waktu pengujian produk dan penyelesaian tindakan perbaikan oleh pemohon. Tahapan sertifikasi mencakup seleksi (pengajuan dan tinjauan permohonan oleh Divisi Teknis Sertifikasi), determinasi (asesmen proses produksi dan sistem manajemen mutu di lokasi pabrik serta pengambilan contoh produk untuk pengujian laboratorium), tinjauan, keputusan, dan penetapan.",
          "Bagi pemohon yang memproduksi barang dengan merek milik pihak lain (maklun) atau bertindak sebagai importir bagi produsen luar negeri, dokumen skema mensyaratkan bukti perjanjian yang mengikat secara hukum, surat penunjukan importir dari produsen luar negeri, serta kelengkapan NIB dan API Importir. Di fasilitas produksi, pelaku usaha juga harus mendokumentasikan evaluasi pemasok, inspeksi bahan baku, rekaman pengujian rutin, daftar peralatan produksi, serta sertifikat kalibrasi peralatan yang masih berlaku.",
          "Pengambilan contoh produk di fasilitas produksi atau gudang dilakukan oleh petugas pengambil contoh (PPC) sesuai rencana sampling dan standar SNI 0428 atau metode pengambilan contoh yang diacu. Contoh uji kemudian dikirim ke laboratorium penguji yang telah terakreditasi SNI ISO/IEC 17025 untuk memastikan kesesuaian seluruh parameter mutu dan keamanan produk.",
          "Apabila ditemukan ketidaksesuaian selama asesmen pabrik atau hasil uji laboratorium, pemohon wajib melaksanakan koreksi dan tindakan perbaikan sebelum keputusan sertifikasi ditetapkan oleh personel yang independen. Setelah Sertifikat Kesesuaian SNI diterbitkan, pemeliharaan sertifikat dilakukan melalui surveilen berkala serta sertifikasi ulang sebelum masa berlaku berakhir agar konsistensi mutu produk terhadap SNI 02-1760-2005 Pupuk amonium sulfat tetap terjaga.",
          "Pemegang sertifikat bertanggung jawab menjaga kesesuaian produk yang diproduksi atau diedarkan, melaporkan perubahan signifikan pada proses produksi maupun manajemen mutu kepada LSPro, serta menggunakan tanda SNI sesuai SPPT SNI yang diterbitkan oleh instansi berwenang. Apabila terjadi pelanggaran ketentuan atau kegagalan pemeliharaan mutu, LSPro dapat melakukan pembekuan hingga pencabutan sertifikat sesuai prosedur yang berlaku."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Characteristics of Ammonium Sulfate (ZA) Fertilizer",
        "paragraphs": [
          "Based on the official certification scheme document LSPro/PSN-SKEMA-01 (Fertilizer Product Subgroup (11.01)), Ammonium Sulfate (ZA) Fertilizer is an artificial crystalline fertilizer with the chemical formula (NH4)2SO4 containing nitrogen and sulfur nutrients, also known as ZA (Zwavelzuur Ammoniak) fertilizer.",
          "During product certification, Ammonium Sulfate (ZA) Fertilizer is evaluated against SNI 02-1760-2005 Ammonium sulfate fertilizer under a Type 5 certification scheme combining production process assessment, quality management system auditing, and laboratory sample testing."
        ]
      },
      {
        "heading": "Scope and Technical Reference Regulations",
        "paragraphs": [
          "This certification scheme applies to Ammonium Sulfate (ZA) Fertilizer referencing SNI 02-1760-2005 Ammonium sulfate fertilizer. In addition to the main product standard, the scheme specifies the following technical regulations and supporting standards:"
        ],
        "bullets": [
          "Applicable fertilizer SNI and standards referenced therein.",
          "Ministry of Industry Regulation No. 25/M-IND/PER/6/2017 on Conformity Assessment Bodies for mandatory single inorganic fertilizer SNI enforcement.",
          "Ministry of Industry Regulation No. 26/M-IND/PER/4/2013 and its amendment (Regulation No. 106/M-IND/PER/11/2015) on Mandatory SNI for Single Inorganic Fertilizers.",
          "Ministry of Agriculture Regulation No. 36/Permentan/SR/10/2017 on Inorganic Fertilizer Registration and related fertilizer regulations."
        ]
      },
      {
        "heading": "Applicant Documentation Requirements",
        "paragraphs": [
          "Applicants (domestic manufacturers or importers representing overseas manufacturers) must prepare complete administrative, legal, and technical documentation for review by the Certification Technical Division:"
        ],
        "bullets": [
          "Administrative documents: certification application letter, application form, quality manual, production process flowchart, master document list in Indonesian or English, and certification cooperation agreement.",
          "Corporate legal documents: deed of establishment, industrial business license (IUI) or NIB, tax ID (NPWP), and trademark certificate or registration from DJKI (including OEM/toll-manufacturing or importer appointment agreements where applicable).",
          "Technical production documents: factory name and address, copy of accredited quality management system certificate (such as SNI ISO 9001:2015), list of critical raw materials, product label/packaging design, production organizational chart, and routine quality control and equipment calibration records."
        ]
      },
      {
        "heading": "Certification Stages, Surveillance, and Marking",
        "paragraphs": [
          "The product certification workflow proceeds sequentially with a maximum processing time of 30 working days excluding product testing and applicant corrective actions. Stages encompass selection (application submission and review by the Certification Technical Division), determination (on-site production process and quality management system assessment plus sample testing), review, decision, and issuance.",
          "For applicants manufacturing products under third-party brands (toll manufacturing/OEM) or acting as importers for overseas manufacturers, the scheme requires legally binding agreements, an importer appointment letter from the overseas manufacturer, and NIB/API importer credentials. Production facilities must also maintain supplier evaluation records, raw material inspections, routine test records, equipment lists, and valid calibration certificates.",
          "Any nonconformity identified during assessment or laboratory testing must be resolved through verified corrective actions before an independent certification decision is made. Ongoing compliance with SNI 02-1760-2005 Ammonium sulfate fertilizer is maintained through periodic surveillance audits and timely recertification."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-urea",
    "scopeNo": 20,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Urea",
    "titleEn": "Urea Fertilizer",
    "articleTitleId": "Sertifikasi Wajib Pupuk Urea (SNI 2801:2010): Ketentuan Permenperin No. 73 Tahun 2024 dan SPPT SNI",
    "articleTitleEn": "Mandatory Urea Fertilizer Certification (SNI 2801:2010): MOI Reg. No. 73 of 2024 and SPPT SNI",
    "metaDescriptionId": "Penjelasan resmi pemberlakuan wajib SNI 2801:2010 untuk Pupuk Urea berdasarkan Peraturan Menteri Perindustrian RI Nomor 73 Tahun 2024.",
    "metaDescriptionEn": "Official guide to mandatory SNI 2801:2010 Urea Fertilizer enforcement under Ministry of Industry Regulation No. 73 of 2024.",
    "image": "/images/products/pupuk-urea.webp",
    "informasiProdukId": "Pupuk Urea adalah pupuk buatan tunggal mengandung unsur hara utama nitrogen berbentuk butiran (prill) atau gelintiran (granular) dengan rumus kimia CO(NH2)2.",
    "informasiProdukEn": "Urea Fertilizer is a single-nutrient artificial fertilizer containing nitrogen as its primary nutrient in prill or granular form with the formula CO(NH2)2.",
    "dokumenReferensi": "24. Skema Pupuk Urea - SNI 2801-2010 - Lamp. Permenperin No. 73 Tahun 2024 (Halaman 24).pdf",
    "pdfUrl": "/pdf/skema-lspro/24-skema-pupuk-urea.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Pemberlakuan SNI Wajib Pupuk Urea",
        "paragraphs": [
          "Berdasarkan Peraturan Menteri Perindustrian RI Nomor 73 Tahun 2024 tentang Pemberlakuan Standar Nasional Indonesia untuk Pupuk Urea Secara Wajib, Pupuk Urea adalah pupuk buatan yang merupakan pupuk tunggal, mengandung unsur hara utama nitrogen, berbentuk butiran (prill) atau gelintiran (granular) dengan rumus kimia CO(NH2)2.",
          "Regulasi ini memberlakukan SNI 2801:2010 Pupuk urea secara wajib untuk menjamin keamanan, kesehatan, dan keselamatan konsumen, memelihara kelestarian fungsi lingkungan hidup, meningkatkan daya saing industri nasional, serta menciptakan persaingan usaha yang sehat."
        ]
      },
      {
        "heading": "Ruang Lingkup Produk, Pos Tarif (HS), dan Pengecualian",
        "paragraphs": [
          "Pemberlakuan wajib SNI 2801:2010 Pupuk urea mencakup Pupuk Urea hasil produksi dalam negeri maupun asal impor yang dipasarkan di dalam wilayah Negara Kesatuan Republik Indonesia. Setiap Perusahaan Industri di Indonesia maupun Produsen di Luar Negeri yang memproduksi Pupuk Urea untuk dipasarkan di dalam negeri wajib memenuhi ketentuan SNI 2801:2010.",
          "Pemberlakuan wajib mencakup kewajiban bagi setiap perusahaan industri, importir, maupun perwakilan resmi untuk memastikan bahwa produk yang beredar di wilayah Indonesia telah memenuhi persyaratan SNI yang ditetapkan. Produk yang tidak memenuhi ketentuan SNI wajib dilarang diedarkan atau diperdagangkan di pasar dalam negeri.",
          "Ketentuan pemberlakuan SNI wajib juga mengatur pengecualian terbatas, antara lain untuk barang contoh keperluan riset dan pengembangan dengan jumlah tertentu, barang contoh uji dalam rangka penerbitan Sertifikat SNI, produk sejenis yang memiliki standar tersendiri, atau barang pribadi penumpang sesuai peraturan perundang-undangan."
        ]
      },
      {
        "heading": "Sistem Sertifikasi dan Persyaratan Pemohon",
        "paragraphs": [
          "Pemenuhan terhadap pemberlakuan SNI wajib dilakukan melalui kegiatan penilaian kesesuaian oleh Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh KAN sesuai lingkup SNI 2801:2010 Pupuk urea dan ditunjuk oleh Menteri Perindustrian. Penilaian kesesuaian mencakup pemeriksaan sistem manajemen mutu, asesmen proses produksi pupuk urea prill atau granular, serta pengujian contoh produk di laboratorium uji terakreditasi.",
          "Dalam pengajuan sertifikasi melalui sistem informasi industri nasional (SIINas), perusahaan industri dalam negeri maupun produsen di luar negeri (melalui Perwakilan Resmi di Indonesia) wajib melengkapi persyaratan pokok berikut:"
        ],
        "bullets": [
          "Mengisi formulir permohonan secara elektronik melalui SIINas serta memilih SNI dan LSPro yang ditunjuk.",
          "Melampirkan akta pendirian perusahaan, perizinan berusaha bidang industri sesuai KBLI yang dipersyaratkan, serta bukti kepemilikan merek dari Direktorat Jenderal Kekayaan Intelektual (atau perjanjian kerja sama merek/maklun apabila berlaku).",
          "Menerapkan sistem manajemen mutu SNI ISO 9001:2015 (atau standar sistem manajemen lain yang diakui dalam peraturan terkait).",
          "Menyampaikan dokumen teknis produksi, daftar bahan baku, serta bukti kepemilikan merek dan izin berusaha sesuai KBLI industri pupuk melalui SIINas."
        ]
      },
      {
        "heading": "Sertifikat SNI, SPPT SNI, Penandaan, dan Pengawasan",
        "paragraphs": [
          "Setelah LSPro melakukan seleksi, determinasi (audit proses produksi, penilaian sistem manajemen mutu, serta pengambilan dan pengujian contoh produk), review, dan keputusan sertifikasi, LSPro menerbitkan Sertifikat SNI. Setiap Sertifikat SNI hanya berlaku untuk satu lokasi produksi dan mencantumkan identitas perusahaan, alamat pabrik, standar acuan, serta tipe atau varian produk yang disertifikasi.",
          "Peraturan juga mengatur ketentuan kerja sama merek dan maklun, di mana pihak penerima kerja sama atau penerima maklun wajib telah memiliki Sertifikat SNI yang masih berlaku untuk lingkup yang sesuai. Bagi produsen di luar negeri, pengajuan permohonan wajib melalui Perwakilan Resmi atau Perwakilan Perusahaan yang berkedudukan secara sah di wilayah hukum Indonesia.",
          "Berdasarkan Sertifikat SNI yang diterbitkan LSPro, pelaku usaha wajib memperoleh Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) dari pejabat berwenang di Kementerian Perindustrian melalui SIINas sebelum membubuhkan Tanda SNI pada produk atau kemasan. Pembubuhan Tanda SNI harus disertai kode atau informasi penandaan yang mudah dibaca dan tidak mudah hilang sesuai tata cara penggunaan tanda SNI yang ditetapkan dalam peraturan.",
          "Pengawasan pelaksanaan pemberlakuan SNI wajib dilakukan oleh Petugas Pengawas Standar Industri (PPSI) baik di fasilitas produksi maupun di peredaran pasar. Pelanggaran terhadap ketentuan pemberlakuan wajib atau ketidaksesuaian hasil pengawasan dapat dikenai sanksi administratif termasuk pembekuan atau pencabutan Sertifikat SNI dan pencabutan SPPT SNI berdasarkan rekomendasi Kepala Badan."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Mandatory SNI Enforcement for Urea Fertilizer",
        "paragraphs": [
          "Under Ministry of Industry Regulation No. 73 of 2024 on Mandatory Enforcement of SNI for Urea Fertilizer, Urea Fertilizer is a single-nutrient artificial fertilizer containing nitrogen as its primary nutrient, in prill or granular form with the chemical formula CO(NH2)2.",
          "This regulation enforces SNI 2801:2010 Urea fertilizer mandatorily to safeguard human health and safety, preserve environmental functions, strengthen national industrial competitiveness, and foster fair business competition."
        ]
      },
      {
        "heading": "Product Scope, HS Codes, and Exemptions",
        "paragraphs": [
          "Mandatory enforcement of SNI 2801:2010 Urea fertilizer covers Urea Fertilizer from both domestic production and imports marketed in Indonesia. Every domestic Industrial Company and Overseas Manufacturer producing Urea Fertilizer for distribution in Indonesia must comply with SNI 2801:2010.",
          "The regulation also specifies limited exemptions, including samples for research and development within stipulated quantity limits, test samples for obtaining an SNI Certificate, distinct products governed by separate standards, and personal passenger goods pursuant to statutory regulations."
        ]
      },
      {
        "heading": "Certification System and Applicant Requirements",
        "paragraphs": [
          "Compliance with mandatory SNI is demonstrated through conformity assessment by a Product Certification Body (LSPro) accredited by KAN for SNI 2801:2010 Urea fertilizer and appointed by the Minister of Industry. Conformity assessment covers quality management system audit, assessment of prill or granular urea production processes, and accredited laboratory sample testing.",
          "When submitting an application via the National Industrial Information System (SIINas), domestic industrial companies and overseas manufacturers (through an Official Representative in Indonesia) must fulfill the following core requirements:"
        ],
        "bullets": [
          "Complete the electronic application via SIINas and select the applicable SNI and appointed LSPro.",
          "Submit corporate deed of establishment, industrial business license matching the required KBLI code, and trademark ownership evidence from DJKI (or brand cooperation/OEM agreements where applicable).",
          "Implement SNI ISO 9001:2015 quality management system (or other recognized management standards specified in the regulation).",
          "Submit production technical documentation, raw material lists, trademark ownership, and industrial business licenses via SIINas."
        ]
      },
      {
        "heading": "SNI Certificate, SPPT SNI, Marking, and Supervision",
        "paragraphs": [
          "Following selection, determination (production process/management system audit and sample testing), independent review, and certification decision, LSPro issues an SNI Certificate covering one production site and specifying company identity, factory address, reference standard, and certified product types or variants.",
          "The regulation also governs brand cooperation and toll manufacturing (maklun), requiring the contracted manufacturer to hold a valid SNI Certificate for the relevant scope. Overseas manufacturers must apply through a legally established Official Representative or Company Representative in Indonesia.",
          "Based on the SNI Certificate, the business entity must obtain an SNI Mark Usage Approval Letter (SPPT SNI) from the authorized Ministry of Industry official via SIINas before affixing the SNI mark onto products or packaging. Post-market supervision is carried out by Industrial Standards Supervisory Officers (PPSI), and violations may result in revocation of the SNI Certificate and SPPT SNI upon recommendation of the Head of Agency."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-map",
    "scopeNo": 21,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Mono Amonium Fosfat (MAP)",
    "titleEn": "Mono Ammonium Phosphate (MAP) Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Mono Amonium Fosfat (MAP) (SNI 02-2810-2005): Ruang Lingkup, Persyaratan Acuan, dan Evaluasi Kesesuaian",
    "articleTitleEn": "Mono Ammonium Phosphate (MAP) Fertilizer Certification (SNI 02-2810-2005): Scope, Reference Requirements, and Conformity Evaluation",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Mono Amonium Fosfat (MAP) (SNI 02-2810-2005) mengacu pada Lampiran XXV Skema Sertifikasi Produk Pupuk Monoamonium Fosfat (MAP) Peraturan BSN RI Nomor 4 Tahun 2023.",
    "metaDescriptionEn": "Official guide to Mono Ammonium Phosphate (MAP) Fertilizer certification (SNI 02-2810-2005) under Appendix XXV Monoammonium Phosphate (MAP) Fertilizer Scheme of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/pupuk-map.webp",
    "informasiProdukId": "Sertifikasi produk Pupuk Monoamonium Fosfat (MAP) mengacu pada SNI 02-2810-2005 sebagai pedoman evaluasi kesesuaian mutu unsur hara nitrogen dan fosfat.",
    "informasiProdukEn": "Monoammonium Phosphate (MAP) Fertilizer certification references SNI 02-2810-2005 to evaluate conformity of nitrogen and phosphate nutrient quality.",
    "dokumenReferensi": "25. Skema Pupuk Monoamonium Fosfat (MAP) - SNI 02-2810-2005 - Lamp. 25 PBSN RI No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/25-skema-pupuk-map.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Pupuk Mono Amonium Fosfat (MAP)",
        "paragraphs": [
          "Sertifikasi produk Pupuk Mono Amonium Fosfat (MAP) dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran XXV Skema Sertifikasi Produk Pupuk Monoamonium Fosfat (MAP)). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 02-2810-2005 Pupuk monoamonium fosfat.",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Pupuk Mono Amonium Fosfat (MAP) yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Pupuk Mono Amonium Fosfat (MAP) dengan mengacu pada SNI 02-2810-2005 Pupuk monoamonium fosfat serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 02-2810-2005 Pupuk monoamonium fosfat beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001 atau sistem manajemen produksi pupuk yang ditetapkan).",
          "Sertifikasi produk Pupuk Monoamonium Fosfat (MAP) mengacu pada SNI 02-2810-2005 sebagai pedoman evaluasi kesesuaian mutu unsur hara nitrogen dan fosfat.",
          "Ketentuan pendaftaran pupuk dan peraturan teknis peredaran pupuk pertanian yang berlaku di Indonesia.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Pupuk Mono Amonium Fosfat (MAP) dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Mono Ammonium Phosphate (MAP) Fertilizer",
        "paragraphs": [
          "Product certification for Mono Ammonium Phosphate (MAP) Fertilizer is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix XXV Monoammonium Phosphate (MAP) Fertilizer Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 02-2810-2005 Pupuk monoamonium fosfat.",
          "Applying this conformity assessment scheme ensures that Mono Ammonium Phosphate (MAP) Fertilizer products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Mono Ammonium Phosphate (MAP) Fertilizer products in accordance with SNI 02-2810-2005 Pupuk monoamonium fosfat and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 02-2810-2005 Pupuk monoamonium fosfat and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001 or established fertilizer production management systems).",
          "Monoammonium Phosphate (MAP) Fertilizer certification references SNI 02-2810-2005 to evaluate conformity of nitrogen and phosphate nutrient quality.",
          "Agricultural fertilizer registration provisions and applicable distribution regulations in Indonesia.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Mono Ammonium Phosphate (MAP) Fertilizer follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-diamonium-fosfat",
    "scopeNo": 22,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Diamonium Fosfat",
    "titleEn": "Diammonium Phosphate Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Diamonium Fosfat (SNI 02-2858-2005): Ruang Lingkup, Persyaratan Acuan, dan Evaluasi Kesesuaian",
    "articleTitleEn": "Diammonium Phosphate Fertilizer Certification (SNI 02-2858-2005): Scope, Reference Requirements, and Conformity Evaluation",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Diamonium Fosfat (SNI 02-2858-2005) mengacu pada Lampiran XXVII Skema Sertifikasi Produk Pupuk Diamonium Fosfat Peraturan BSN RI Nomor 4 Tahun 2023.",
    "metaDescriptionEn": "Official guide to Diammonium Phosphate Fertilizer certification (SNI 02-2858-2005) under Appendix XXVII Diammonium Phosphate Fertilizer Scheme of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/pupuk-diamonium-fosfat.webp",
    "informasiProdukId": "Sertifikasi produk Pupuk Diamonium Fosfat mengacu pada SNI 02-2858-2005 beserta standar acuan turunannya.",
    "informasiProdukEn": "Diammonium Phosphate Fertilizer certification references SNI 02-2858-2005 and its referenced standards.",
    "dokumenReferensi": "26. Skema Pupuk Diamonium Fosfat - SNI 02-2858-2005 - Lamp. 27 PBSN RI No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/26-skema-pupuk-diamonium-fosfat.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Pupuk Diamonium Fosfat",
        "paragraphs": [
          "Sertifikasi produk Pupuk Diamonium Fosfat dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran XXVII Skema Sertifikasi Produk Pupuk Diamonium Fosfat). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 02-2858-2005 Pupuk diamonium fosfat.",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Pupuk Diamonium Fosfat yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Pupuk Diamonium Fosfat dengan mengacu pada SNI 02-2858-2005 Pupuk diamonium fosfat serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 02-2858-2005 Pupuk diamonium fosfat beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001 atau sistem manajemen produksi pupuk yang ditetapkan).",
          "Sertifikasi produk Pupuk Diamonium Fosfat mengacu pada SNI 02-2858-2005 beserta standar acuan turunannya.",
          "Ketentuan pendaftaran pupuk dan peraturan teknis peredaran pupuk pertanian yang berlaku di Indonesia.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Pupuk Diamonium Fosfat dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Diammonium Phosphate Fertilizer",
        "paragraphs": [
          "Product certification for Diammonium Phosphate Fertilizer is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix XXVII Diammonium Phosphate Fertilizer Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 02-2858-2005 Pupuk diamonium fosfat.",
          "Applying this conformity assessment scheme ensures that Diammonium Phosphate Fertilizer products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Diammonium Phosphate Fertilizer products in accordance with SNI 02-2858-2005 Pupuk diamonium fosfat and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 02-2858-2005 Pupuk diamonium fosfat and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001 or established fertilizer production management systems).",
          "Diammonium Phosphate Fertilizer certification references SNI 02-2858-2005 and its referenced standards.",
          "Agricultural fertilizer registration provisions and applicable distribution regulations in Indonesia.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Diammonium Phosphate Fertilizer follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-urea-amonium-fosfat",
    "scopeNo": 23,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Urea Amonium Fosfat",
    "titleEn": "Urea Ammonium Phosphate Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Urea Amonium Fosfat (SNI 02-2811-2005): Ruang Lingkup, Persyaratan Acuan, dan Evaluasi Kesesuaian",
    "articleTitleEn": "Urea Ammonium Phosphate Fertilizer Certification (SNI 02-2811-2005): Scope, Reference Requirements, and Conformity Evaluation",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Urea Amonium Fosfat (SNI 02-2811-2005) mengacu pada Lampiran XXIII Skema Sertifikasi Produk Pupuk Urea Amonium Fosfat Peraturan BSN RI Nomor 4 Tahun 2023.",
    "metaDescriptionEn": "Official guide to Urea Ammonium Phosphate Fertilizer certification (SNI 02-2811-2005) under Appendix XXIII Urea Ammonium Phosphate Fertilizer Scheme of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/pupuk-urea-amonium-fosfat.webp",
    "informasiProdukId": "Pupuk Urea Amonium Fosfat berbentuk butiran sebagai sumber hara nitrogen dan fosfor yang disertifikasi sesuai SNI 02-2811-2005.",
    "informasiProdukEn": "Urea Ammonium Phosphate Fertilizer is a granular fertilizer supplying nitrogen and phosphorus nutrients certified under SNI 02-2811-2005.",
    "dokumenReferensi": "27. Skema Pupuk Urea Amonium Fosfat - SNI 02-2811-2005 - Lamp. 23 PBSN RI No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/27-skema-pupuk-urea-amonium-fosfat.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Pupuk Urea Amonium Fosfat",
        "paragraphs": [
          "Sertifikasi produk Pupuk Urea Amonium Fosfat dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran XXIII Skema Sertifikasi Produk Pupuk Urea Amonium Fosfat). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 02-2811-2005 Pupuk urea amonium fosfat.",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Pupuk Urea Amonium Fosfat yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Pupuk Urea Amonium Fosfat dengan mengacu pada SNI 02-2811-2005 Pupuk urea amonium fosfat serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 02-2811-2005 Pupuk urea amonium fosfat beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001 atau sistem manajemen produksi pupuk yang ditetapkan).",
          "Pupuk Urea Amonium Fosfat berbentuk butiran sebagai sumber hara nitrogen dan fosfor yang disertifikasi sesuai SNI 02-2811-2005.",
          "Ketentuan pendaftaran pupuk dan peraturan teknis peredaran pupuk pertanian yang berlaku di Indonesia.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Pupuk Urea Amonium Fosfat dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Urea Ammonium Phosphate Fertilizer",
        "paragraphs": [
          "Product certification for Urea Ammonium Phosphate Fertilizer is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix XXIII Urea Ammonium Phosphate Fertilizer Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 02-2811-2005 Pupuk urea amonium fosfat.",
          "Applying this conformity assessment scheme ensures that Urea Ammonium Phosphate Fertilizer products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Urea Ammonium Phosphate Fertilizer products in accordance with SNI 02-2811-2005 Pupuk urea amonium fosfat and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 02-2811-2005 Pupuk urea amonium fosfat and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001 or established fertilizer production management systems).",
          "Urea Ammonium Phosphate Fertilizer is a granular fertilizer supplying nitrogen and phosphorus nutrients certified under SNI 02-2811-2005.",
          "Agricultural fertilizer registration provisions and applicable distribution regulations in Indonesia.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Urea Ammonium Phosphate Fertilizer follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-tripel-super-fosfat-plus-zn",
    "scopeNo": 24,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Tripel Super Fosfat Plus-ZN",
    "titleEn": "Triple Super Phosphate Plus-ZN Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Tripel Super Fosfat Plus-ZN (SNI 02-2800-2005): Ruang Lingkup, Persyaratan Acuan, dan Evaluasi Kesesuaian",
    "articleTitleEn": "Triple Super Phosphate Plus-ZN Fertilizer Certification (SNI 02-2800-2005): Scope, Reference Requirements, and Conformity Evaluation",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Tripel Super Fosfat Plus-ZN (SNI 02-2800-2005) mengacu pada Lampiran XXVI Skema Sertifikasi Produk Pupuk Tripel Superfosfat Plus-Zn Peraturan BSN RI Nomor 4 Tahun 2023.",
    "metaDescriptionEn": "Official guide to Triple Super Phosphate Plus-ZN Fertilizer certification (SNI 02-2800-2005) under Appendix XXVI Triple Superphosphate Plus-Zn Fertilizer Scheme of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/pupuk-tripel-super-fosfat-plus-zn.webp",
    "informasiProdukId": "Sertifikasi produk Pupuk Tripel Super Fosfat Plus-Zn (TSP-36 Plus Zn) mengacu pada SNI 02-2800-2005.",
    "informasiProdukEn": "Triple Super Phosphate Plus-Zn (TSP-36 Plus Zn) certification references SNI 02-2800-2005.",
    "dokumenReferensi": "28. Skema Pupuk Tripel Super Fosfat Plus (TSP-36 Plus Zn) - SNI 02-2800-2005 - Lamp. 26 PBSN RI No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/28-skema-pupuk-tripel-super-fosfat-plus-zn.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Pupuk Tripel Super Fosfat Plus-ZN",
        "paragraphs": [
          "Sertifikasi produk Pupuk Tripel Super Fosfat Plus-ZN dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran XXVI Skema Sertifikasi Produk Pupuk Tripel Superfosfat Plus-Zn). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 02-2800-2005 Pupuk tripel super fosfat plus-Zn (TSP-36 Plus Zn).",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Pupuk Tripel Super Fosfat Plus-ZN yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Pupuk Tripel Super Fosfat Plus-ZN dengan mengacu pada SNI 02-2800-2005 Pupuk tripel super fosfat plus-Zn (TSP-36 Plus Zn) serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 02-2800-2005 Pupuk tripel super fosfat plus-Zn (TSP-36 Plus Zn) beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001 atau sistem manajemen produksi pupuk yang ditetapkan).",
          "Sertifikasi produk Pupuk Tripel Super Fosfat Plus-Zn (TSP-36 Plus Zn) mengacu pada SNI 02-2800-2005.",
          "Ketentuan pendaftaran pupuk dan peraturan teknis peredaran pupuk pertanian yang berlaku di Indonesia.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Pupuk Tripel Super Fosfat Plus-ZN dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Triple Super Phosphate Plus-ZN Fertilizer",
        "paragraphs": [
          "Product certification for Triple Super Phosphate Plus-ZN Fertilizer is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix XXVI Triple Superphosphate Plus-Zn Fertilizer Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 02-2800-2005 Pupuk tripel super fosfat plus-Zn (TSP-36 Plus Zn).",
          "Applying this conformity assessment scheme ensures that Triple Super Phosphate Plus-ZN Fertilizer products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Triple Super Phosphate Plus-ZN Fertilizer products in accordance with SNI 02-2800-2005 Pupuk tripel super fosfat plus-Zn (TSP-36 Plus Zn) and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 02-2800-2005 Pupuk tripel super fosfat plus-Zn (TSP-36 Plus Zn) and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001 or established fertilizer production management systems).",
          "Triple Super Phosphate Plus-Zn (TSP-36 Plus Zn) certification references SNI 02-2800-2005.",
          "Agricultural fertilizer registration provisions and applicable distribution regulations in Indonesia.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Triple Super Phosphate Plus-ZN Fertilizer follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-super-fosfat-plus-zn",
    "scopeNo": 25,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Super Fosfat Plus-ZN",
    "titleEn": "Super Phosphate Plus-ZN Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Super Fosfat Plus-ZN (SNI 02-4873-1998): Ruang Lingkup, Persyaratan Acuan, dan Evaluasi Kesesuaian",
    "articleTitleEn": "Super Phosphate Plus-ZN Fertilizer Certification (SNI 02-4873-1998): Scope, Reference Requirements, and Conformity Evaluation",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Super Fosfat Plus-ZN (SNI 02-4873-1998) mengacu pada Lampiran I Skema Sertifikasi Produk Pupuk SP-36 Plus Zn Peraturan BSN RI Nomor 4 Tahun 2023.",
    "metaDescriptionEn": "Official guide to Super Phosphate Plus-ZN Fertilizer certification (SNI 02-4873-1998) under Appendix I SP-36 Plus Zn Fertilizer Scheme of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/pupuk-super-fosfat-plus-zn.webp",
    "informasiProdukId": "Pupuk SP-36 Plus Zn berbentuk gelintiran (granular) dengan komponen utama monokalsium fosfat Ca(H2PO4)2 dari batuan fosfat alam ditambah unsur hara mikro seng.",
    "informasiProdukEn": "SP-36 Plus Zn Fertilizer is a granular fertilizer primarily composed of monocalcium phosphate Ca(H2PO4)2 from natural phosphate rock enriched with zinc micronutrient.",
    "dokumenReferensi": "29. Skema Pupuk Super Fosfat Plus-Zn - SNI 02-4873-1998 - Lamp. 1 PBSN RI No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/29-skema-pupuk-super-fosfat-plus-zn.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Pupuk Super Fosfat Plus-ZN",
        "paragraphs": [
          "Sertifikasi produk Pupuk Super Fosfat Plus-ZN dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran I Skema Sertifikasi Produk Pupuk SP-36 Plus Zn). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 02-4873-1998 Pupuk super fosfat plus-Zn (SP-36 Plus-Zn).",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Pupuk Super Fosfat Plus-ZN yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Pupuk Super Fosfat Plus-ZN dengan mengacu pada SNI 02-4873-1998 Pupuk super fosfat plus-Zn (SP-36 Plus-Zn) serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 02-4873-1998 Pupuk super fosfat plus-Zn (SP-36 Plus-Zn) beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001 atau sistem manajemen produksi pupuk yang ditetapkan).",
          "Pupuk SP-36 Plus Zn berbentuk gelintiran (granular) dengan komponen utama monokalsium fosfat Ca(H2PO4)2 dari batuan fosfat alam ditambah unsur hara mikro seng.",
          "Ketentuan pendaftaran pupuk dan peraturan teknis peredaran pupuk pertanian yang berlaku di Indonesia.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Pupuk Super Fosfat Plus-ZN dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Super Phosphate Plus-ZN Fertilizer",
        "paragraphs": [
          "Product certification for Super Phosphate Plus-ZN Fertilizer is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix I SP-36 Plus Zn Fertilizer Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 02-4873-1998 Pupuk super fosfat plus-Zn (SP-36 Plus-Zn).",
          "Applying this conformity assessment scheme ensures that Super Phosphate Plus-ZN Fertilizer products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Super Phosphate Plus-ZN Fertilizer products in accordance with SNI 02-4873-1998 Pupuk super fosfat plus-Zn (SP-36 Plus-Zn) and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 02-4873-1998 Pupuk super fosfat plus-Zn (SP-36 Plus-Zn) and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001 or established fertilizer production management systems).",
          "SP-36 Plus Zn Fertilizer is a granular fertilizer primarily composed of monocalcium phosphate Ca(H2PO4)2 from natural phosphate rock enriched with zinc micronutrient.",
          "Agricultural fertilizer registration provisions and applicable distribution regulations in Indonesia.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Super Phosphate Plus-ZN Fertilizer follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-super-fosfat-tunggal",
    "scopeNo": 26,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Super Fosfat Tunggal",
    "titleEn": "Single Super Phosphate Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Super Fosfat Tunggal (SNI 6246:2010): Ruang Lingkup, Persyaratan Acuan, dan Evaluasi Kesesuaian",
    "articleTitleEn": "Single Super Phosphate Fertilizer Certification (SNI 6246:2010): Scope, Reference Requirements, and Conformity Evaluation",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Super Fosfat Tunggal (SNI 6246:2010) mengacu pada Lampiran XXIX Skema Sertifikasi Produk Pupuk Super Fosfat Tunggal Peraturan BSN RI Nomor 4 Tahun 2023.",
    "metaDescriptionEn": "Official guide to Single Super Phosphate Fertilizer certification (SNI 6246:2010) under Appendix XXIX Single Super Phosphate Fertilizer Scheme of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/pupuk-super-fosfat-tunggal.webp",
    "informasiProdukId": "Sertifikasi produk Pupuk Super Fosfat Tunggal (SP-18) mengacu pada SNI 6246:2010.",
    "informasiProdukEn": "Single Super Phosphate (SP-18) Fertilizer certification references SNI 6246:2010.",
    "dokumenReferensi": "30. Skema Pupuk Super Fosfat Tunggal (SP 18) - SNI 6246-2010 - Lamp. 29 PBSN RI No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/30-skema-pupuk-super-fosfat-tunggal-sp-18.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Pupuk Super Fosfat Tunggal",
        "paragraphs": [
          "Sertifikasi produk Pupuk Super Fosfat Tunggal dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran XXIX Skema Sertifikasi Produk Pupuk Super Fosfat Tunggal). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 6246:2010 Pupuk super fosfat tunggal (SP-18).",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Pupuk Super Fosfat Tunggal yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Pupuk Super Fosfat Tunggal dengan mengacu pada SNI 6246:2010 Pupuk super fosfat tunggal (SP-18) serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 6246:2010 Pupuk super fosfat tunggal (SP-18) beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001 atau sistem manajemen produksi pupuk yang ditetapkan).",
          "Sertifikasi produk Pupuk Super Fosfat Tunggal (SP-18) mengacu pada SNI 6246:2010.",
          "Ketentuan pendaftaran pupuk dan peraturan teknis peredaran pupuk pertanian yang berlaku di Indonesia.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Pupuk Super Fosfat Tunggal dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Single Super Phosphate Fertilizer",
        "paragraphs": [
          "Product certification for Single Super Phosphate Fertilizer is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix XXIX Single Super Phosphate Fertilizer Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 6246:2010 Pupuk super fosfat tunggal (SP-18).",
          "Applying this conformity assessment scheme ensures that Single Super Phosphate Fertilizer products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Single Super Phosphate Fertilizer products in accordance with SNI 6246:2010 Pupuk super fosfat tunggal (SP-18) and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 6246:2010 Pupuk super fosfat tunggal (SP-18) and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001 or established fertilizer production management systems).",
          "Single Super Phosphate (SP-18) Fertilizer certification references SNI 6246:2010.",
          "Agricultural fertilizer registration provisions and applicable distribution regulations in Indonesia.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Single Super Phosphate Fertilizer follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-dolomit",
    "scopeNo": 27,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Dolomit",
    "titleEn": "Dolomite Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Dolomit (SNI 02-2804-2005): Ruang Lingkup, Persyaratan Acuan, dan Evaluasi Kesesuaian",
    "articleTitleEn": "Dolomite Fertilizer Certification (SNI 02-2804-2005): Scope, Reference Requirements, and Conformity Evaluation",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Dolomit (SNI 02-2804-2005) mengacu pada Lampiran III Skema Sertifikasi Produk Dolomit Peraturan BSN RI Nomor 4 Tahun 2023.",
    "metaDescriptionEn": "Official guide to Dolomite Fertilizer certification (SNI 02-2804-2005) under Appendix III Dolomite Product Scheme of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/pupuk-dolomit.webp",
    "informasiProdukId": "Pupuk Dolomit terbuat dari bahan mineral alam mengandung unsur hara magnesium dan kalsium berbentuk bubuk dengan rumus kimia CaMg(CO3)2.",
    "informasiProdukEn": "Dolomite Fertilizer is made from natural mineral material containing magnesium and calcium nutrients in powder form with the chemical formula CaMg(CO3)2.",
    "dokumenReferensi": "31. Skema Pupuk Dolomit - SNI 02-2804-2005 - Lamp. 3 PBSN RI No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/31-skema-pupuk-dolomit.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Pupuk Dolomit",
        "paragraphs": [
          "Sertifikasi produk Pupuk Dolomit dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran III Skema Sertifikasi Produk Dolomit). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 02-2804-2005 Pupuk dolomit.",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Pupuk Dolomit yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Pupuk Dolomit dengan mengacu pada SNI 02-2804-2005 Pupuk dolomit serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 02-2804-2005 Pupuk dolomit beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001 atau sistem manajemen produksi pupuk yang ditetapkan).",
          "Pupuk Dolomit terbuat dari bahan mineral alam mengandung unsur hara magnesium dan kalsium berbentuk bubuk dengan rumus kimia CaMg(CO3)2.",
          "Ketentuan pendaftaran pupuk dan peraturan teknis peredaran pupuk pertanian yang berlaku di Indonesia.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Pupuk Dolomit dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Dolomite Fertilizer",
        "paragraphs": [
          "Product certification for Dolomite Fertilizer is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix III Dolomite Product Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 02-2804-2005 Pupuk dolomit.",
          "Applying this conformity assessment scheme ensures that Dolomite Fertilizer products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Dolomite Fertilizer products in accordance with SNI 02-2804-2005 Pupuk dolomit and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 02-2804-2005 Pupuk dolomit and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001 or established fertilizer production management systems).",
          "Dolomite Fertilizer is made from natural mineral material containing magnesium and calcium nutrients in powder form with the chemical formula CaMg(CO3)2.",
          "Agricultural fertilizer registration provisions and applicable distribution regulations in Indonesia.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Dolomite Fertilizer follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-borat",
    "scopeNo": 28,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Borat",
    "titleEn": "Borate Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Borat (SNI 02-4959-1999): Ruang Lingkup, Persyaratan Acuan, dan Evaluasi Kesesuaian",
    "articleTitleEn": "Borate Fertilizer Certification (SNI 02-4959-1999): Scope, Reference Requirements, and Conformity Evaluation",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Borat (SNI 02-4959-1999) mengacu pada Lampiran XXII Skema Sertifikasi Produk Pupuk Borat Peraturan BSN RI Nomor 4 Tahun 2023.",
    "metaDescriptionEn": "Official guide to Borate Fertilizer certification (SNI 02-4959-1999) under Appendix XXII Borate Fertilizer Scheme of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/pupuk-borat.webp",
    "informasiProdukId": "Pupuk Borat berbentuk tepung yang mudah dicurahkan dengan rumus kimia Na2B4O7.5H2O sesuai SNI 02-4959-1999.",
    "informasiProdukEn": "Borate Fertilizer is a free-flowing powder with the chemical formula Na2B4O7.5H2O certified under SNI 02-4959-1999.",
    "dokumenReferensi": "32. Skema Pupuk Borat - SNI 02-4959-1999 - Lamp. 22 PBSN RI No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/32-skema-pupuk-borat.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Pupuk Borat",
        "paragraphs": [
          "Sertifikasi produk Pupuk Borat dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran XXII Skema Sertifikasi Produk Pupuk Borat). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 02-4959-1999 Pupuk borat.",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Pupuk Borat yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Pupuk Borat dengan mengacu pada SNI 02-4959-1999 Pupuk borat serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 02-4959-1999 Pupuk borat beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001 atau sistem manajemen produksi pupuk yang ditetapkan).",
          "Pupuk Borat berbentuk tepung yang mudah dicurahkan dengan rumus kimia Na2B4O7.5H2O sesuai SNI 02-4959-1999.",
          "Ketentuan pendaftaran pupuk dan peraturan teknis peredaran pupuk pertanian yang berlaku di Indonesia.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Pupuk Borat dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Borate Fertilizer",
        "paragraphs": [
          "Product certification for Borate Fertilizer is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix XXII Borate Fertilizer Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 02-4959-1999 Pupuk borat.",
          "Applying this conformity assessment scheme ensures that Borate Fertilizer products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Borate Fertilizer products in accordance with SNI 02-4959-1999 Pupuk borat and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 02-4959-1999 Pupuk borat and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001 or established fertilizer production management systems).",
          "Borate Fertilizer is a free-flowing powder with the chemical formula Na2B4O7.5H2O certified under SNI 02-4959-1999.",
          "Agricultural fertilizer registration provisions and applicable distribution regulations in Indonesia.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Borate Fertilizer follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-amonium-klorida",
    "scopeNo": 29,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Amonium Klorida",
    "titleEn": "Ammonium Chloride Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Amonium Klorida (SNI 02-2581-2005): Ruang Lingkup, Persyaratan Acuan, dan Evaluasi Kesesuaian",
    "articleTitleEn": "Ammonium Chloride Fertilizer Certification (SNI 02-2581-2005): Scope, Reference Requirements, and Conformity Evaluation",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Amonium Klorida (SNI 02-2581-2005) mengacu pada Lampiran XXIV Skema Sertifikasi Produk Pupuk Amonium Klorida Peraturan BSN RI Nomor 4 Tahun 2023.",
    "metaDescriptionEn": "Official guide to Ammonium Chloride Fertilizer certification (SNI 02-2581-2005) under Appendix XXIV Ammonium Chloride Fertilizer Scheme of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/pupuk-amonium-klorida.webp",
    "informasiProdukId": "Pupuk Amonium Klorida berbentuk kristal dengan komponen utama nitrogen berumus kimia NH4Cl.",
    "informasiProdukEn": "Ammonium Chloride Fertilizer is a crystalline fertilizer with nitrogen as its primary component and the chemical formula NH4Cl.",
    "dokumenReferensi": "33. Skema Pupuk Amonium Klorida - SNI 02-2581-2005 - Lamp. 24 PBSN RI No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/33-skema-pupuk-amonium-klorida.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Pupuk Amonium Klorida",
        "paragraphs": [
          "Sertifikasi produk Pupuk Amonium Klorida dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran XXIV Skema Sertifikasi Produk Pupuk Amonium Klorida). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 02-2581-2005 Pupuk amonium klorida.",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Pupuk Amonium Klorida yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Pupuk Amonium Klorida dengan mengacu pada SNI 02-2581-2005 Pupuk amonium klorida serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 02-2581-2005 Pupuk amonium klorida beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001 atau sistem manajemen produksi pupuk yang ditetapkan).",
          "Pupuk Amonium Klorida berbentuk kristal dengan komponen utama nitrogen berumus kimia NH4Cl.",
          "Ketentuan pendaftaran pupuk dan peraturan teknis peredaran pupuk pertanian yang berlaku di Indonesia.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Pupuk Amonium Klorida dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Ammonium Chloride Fertilizer",
        "paragraphs": [
          "Product certification for Ammonium Chloride Fertilizer is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix XXIV Ammonium Chloride Fertilizer Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 02-2581-2005 Pupuk amonium klorida.",
          "Applying this conformity assessment scheme ensures that Ammonium Chloride Fertilizer products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Ammonium Chloride Fertilizer products in accordance with SNI 02-2581-2005 Pupuk amonium klorida and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 02-2581-2005 Pupuk amonium klorida and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001 or established fertilizer production management systems).",
          "Ammonium Chloride Fertilizer is a crystalline fertilizer with nitrogen as its primary component and the chemical formula NH4Cl.",
          "Agricultural fertilizer registration provisions and applicable distribution regulations in Indonesia.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Ammonium Chloride Fertilizer follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-kiseret",
    "scopeNo": 30,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Kiseret",
    "titleEn": "Kieserite Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Kiseret (SNI 02-2807-1992): Ruang Lingkup, Persyaratan Acuan, dan Evaluasi Kesesuaian",
    "articleTitleEn": "Kieserite Fertilizer Certification (SNI 02-2807-1992): Scope, Reference Requirements, and Conformity Evaluation",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Kiseret (SNI 02-2807-1992) mengacu pada Lampiran XXI Skema Sertifikasi Produk Pupuk Kiserit Peraturan BSN RI Nomor 4 Tahun 2023.",
    "metaDescriptionEn": "Official guide to Kieserite Fertilizer certification (SNI 02-2807-1992) under Appendix XXI Kieserite Fertilizer Scheme of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/pupuk-kiseret.webp",
    "informasiProdukId": "Pupuk Kiserit berbentuk butiran mengandung unsur hara magnesium dan belerang dengan rumus kimia MgSO4.H2O.",
    "informasiProdukEn": "Kieserite Fertilizer is a granular fertilizer containing magnesium and sulfur nutrients with the formula MgSO4.H2O.",
    "dokumenReferensi": "34. Skema Pupuk Kiseret - SNI 02-2807-1992 - Lamp. 21 PBSN RI No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/34-skema-pupuk-kiseret.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Pupuk Kiseret",
        "paragraphs": [
          "Sertifikasi produk Pupuk Kiseret dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran XXI Skema Sertifikasi Produk Pupuk Kiserit). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 02-2807-1992 Pupuk kiseret.",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Pupuk Kiseret yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Pupuk Kiseret dengan mengacu pada SNI 02-2807-1992 Pupuk kiseret serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 02-2807-1992 Pupuk kiseret beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001 atau sistem manajemen produksi pupuk yang ditetapkan).",
          "Pupuk Kiserit berbentuk butiran mengandung unsur hara magnesium dan belerang dengan rumus kimia MgSO4.H2O.",
          "Ketentuan pendaftaran pupuk dan peraturan teknis peredaran pupuk pertanian yang berlaku di Indonesia.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Pupuk Kiseret dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Kieserite Fertilizer",
        "paragraphs": [
          "Product certification for Kieserite Fertilizer is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix XXI Kieserite Fertilizer Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 02-2807-1992 Pupuk kiseret.",
          "Applying this conformity assessment scheme ensures that Kieserite Fertilizer products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Kieserite Fertilizer products in accordance with SNI 02-2807-1992 Pupuk kiseret and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 02-2807-1992 Pupuk kiseret and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001 or established fertilizer production management systems).",
          "Kieserite Fertilizer is a granular fertilizer containing magnesium and sulfur nutrients with the formula MgSO4.H2O.",
          "Agricultural fertilizer registration provisions and applicable distribution regulations in Indonesia.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Kieserite Fertilizer follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-kalium-sulfat",
    "scopeNo": 31,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Kalium Sulfat",
    "titleEn": "Potassium Sulfate Fertilizer",
    "articleTitleId": "Sertifikasi Pupuk Kalium Sulfat (SNI 2809:2014): Ruang Lingkup, Persyaratan Acuan, dan Evaluasi Kesesuaian",
    "articleTitleEn": "Potassium Sulfate Fertilizer Certification (SNI 2809:2014): Scope, Reference Requirements, and Conformity Evaluation",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Kalium Sulfat (SNI 2809:2014) mengacu pada Lampiran II Skema Sertifikasi Produk Pupuk Kalium Sulfat Peraturan BSN RI Nomor 4 Tahun 2023.",
    "metaDescriptionEn": "Official guide to Potassium Sulfate Fertilizer certification (SNI 2809:2014) under Appendix II Potassium Sulfate Fertilizer Scheme of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/pupuk-kalium-sulfat.webp",
    "informasiProdukId": "Pupuk Kalium Sulfat berbentuk butiran atau serbuk yang disertifikasi sesuai lingkup SNI 2809:2014.",
    "informasiProdukEn": "Potassium Sulfate Fertilizer is a granular or powder fertilizer certified under SNI 2809:2014.",
    "dokumenReferensi": "35. Skema Pupuk Kalium Sulfat - SNI 2809-2014 - Lamp. 2 PBSN RI No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/35-skema-pupuk-kalium-sulfat.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Pupuk Kalium Sulfat",
        "paragraphs": [
          "Sertifikasi produk Pupuk Kalium Sulfat dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran II Skema Sertifikasi Produk Pupuk Kalium Sulfat). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 2809:2014 Pupuk kalium sulfat.",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Pupuk Kalium Sulfat yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Pupuk Kalium Sulfat dengan mengacu pada SNI 2809:2014 Pupuk kalium sulfat serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 2809:2014 Pupuk kalium sulfat beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001 atau sistem manajemen produksi pupuk yang ditetapkan).",
          "Pupuk Kalium Sulfat berbentuk butiran atau serbuk yang disertifikasi sesuai lingkup SNI 2809:2014.",
          "Ketentuan pendaftaran pupuk dan peraturan teknis peredaran pupuk pertanian yang berlaku di Indonesia.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Pupuk Kalium Sulfat dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Potassium Sulfate Fertilizer",
        "paragraphs": [
          "Product certification for Potassium Sulfate Fertilizer is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix II Potassium Sulfate Fertilizer Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 2809:2014 Pupuk kalium sulfat.",
          "Applying this conformity assessment scheme ensures that Potassium Sulfate Fertilizer products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Potassium Sulfate Fertilizer products in accordance with SNI 2809:2014 Pupuk kalium sulfat and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 2809:2014 Pupuk kalium sulfat and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001 or established fertilizer production management systems).",
          "Potassium Sulfate Fertilizer is a granular or powder fertilizer certified under SNI 2809:2014.",
          "Agricultural fertilizer registration provisions and applicable distribution regulations in Indonesia.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Potassium Sulfate Fertilizer follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "pupuk-cair-haspramin",
    "scopeNo": 32,
    "categoryPath": "/kimia",
    "categoryLabelId": "Bahan dan Produk Kimia",
    "categoryLabelEn": "Chemical Materials and Products",
    "titleId": "Pupuk Cair Hasil Samping Proses Asam Amino (Haspramin)",
    "titleEn": "Amino Acid Process By-product Liquid Fertilizer (Haspramin)",
    "articleTitleId": "Sertifikasi Pupuk Cair Hasil Samping Proses Asam Amino (Haspramin) (SNI 4958:2015): Ruang Lingkup, Persyaratan Acuan, dan Evaluasi Kesesuaian",
    "articleTitleEn": "Amino Acid Process By-product Liquid Fertilizer (Haspramin) Certification (SNI 4958:2015): Scope, Reference Requirements, and Conformity Evaluation",
    "metaDescriptionId": "Panduan resmi sertifikasi Pupuk Cair Hasil Samping Proses Asam Amino (Haspramin) (SNI 4958:2015) mengacu pada Lampiran XXVIII Skema Sertifikasi Produk Pupuk Cair Sisa Proses Asam Amino Peraturan BSN RI Nomor 4 Tahun 2023.",
    "metaDescriptionEn": "Official guide to Amino Acid Process By-product Liquid Fertilizer (Haspramin) certification (SNI 4958:2015) under Appendix XXVIII Liquid Fertilizer By-product of Amino Acid Process Scheme of BSN Regulation No. 4 of 2023.",
    "image": "/images/products/pupuk-cair-haspramin.webp",
    "informasiProdukId": "Pupuk cair sisa proses asam amino (Haspramin) disertifikasi terhadap SNI 4958:2015 berdasarkan Lampiran XXVIII PBSN No. 4 Tahun 2023.",
    "informasiProdukEn": "Liquid fertilizer by-product of amino acid processing (Haspramin) is certified against SNI 4958:2015 under Appendix XXVIII of BSN Regulation No. 4 of 2023.",
    "dokumenReferensi": "36. Skema Pupuk cair hasil samping proses asam amino (Haspramin) - SNI 4958-2015 - Lamp. 28 PBSN RI No. 4 Tahun 2023.pdf",
    "pdfUrl": "/pdf/skema-lspro/36-skema-pupuk-cair-haspramin.pdf",
    "sectionsId": [
      {
        "heading": "Gambaran Umum dan Dasar Regulasi Pupuk Cair Hasil Samping Proses Asam Amino (Haspramin)",
        "paragraphs": [
          "Sertifikasi produk Pupuk Cair Hasil Samping Proses Asam Amino (Haspramin) dilaksanakan berdasarkan Peraturan Badan Standardisasi Nasional (PBSN) RI Nomor 4 Tahun 2023 tentang Perubahan Kedua atas Peraturan BSN Nomor 4 Tahun 2021 (Lampiran XXVIII Skema Sertifikasi Produk Pupuk Cair Sisa Proses Asam Amino). Dokumen ini menjadi pedoman teknis bagi Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh Komite Akreditasi Nasional (KAN) sesuai standar SNI ISO/IEC 17065 dalam menilai kesesuaian produk terhadap SNI 4958:2015 Pupuk cair hasil samping proses asam amino (Haspramin).",
          "Penerapan skema penilaian kesesuaian bertujuan memastikan bahwa Pupuk Cair Hasil Samping Proses Asam Amino (Haspramin) yang beredar memenuhi persyaratan mutu, keamanan, serta ketentuan peraturan perundang-undangan yang berlaku di Indonesia. Pelaku usaha yang mengajukan sertifikasi harus membuktikan konsistensi proses produksi dan pengendalian mutu secara terdokumentasi."
        ]
      },
      {
        "heading": "Ruang Lingkup dan Persyaratan Acuan",
        "paragraphs": [
          "Ruang lingkup dokumen ini berlaku sebagai acuan pelaksanaan sertifikasi produk Pupuk Cair Hasil Samping Proses Asam Amino (Haspramin) dengan mengacu pada SNI 4958:2015 Pupuk cair hasil samping proses asam amino (Haspramin) serta standar lain yang diacu di dalamnya.",
          "Berdasarkan ketentuan dalam skema sertifikasi resmi, persyaratan acuan yang wajib dipenuhi oleh pemohon meliputi:"
        ],
        "bullets": [
          "Pemenuhan persyaratan mutu dan teknis dalam SNI 4958:2015 Pupuk cair hasil samping proses asam amino (Haspramin) beserta standar acuan turunannya.",
          "Penerapan sistem manajemen mutu atau sistem manajemen produksi (SNI ISO 9001 atau sistem manajemen produksi pupuk yang ditetapkan).",
          "Pupuk cair sisa proses asam amino (Haspramin) disertifikasi terhadap SNI 4958:2015 berdasarkan Lampiran XXVIII PBSN No. 4 Tahun 2023.",
          "Ketentuan pendaftaran pupuk dan peraturan teknis peredaran pupuk pertanian yang berlaku di Indonesia.",
          "Kepatuhan terhadap peraturan perundang-undangan terkait pelabelan, kemasan, dan peredaran produk."
        ]
      },
      {
        "heading": "Tahapan Penilaian Kesesuaian dan Sertifikasi",
        "paragraphs": [
          "Penilaian kesesuaian produk Pupuk Cair Hasil Samping Proses Asam Amino (Haspramin) dilakukan melalui rangkaian kegiatan sertifikasi yang terstruktur. Setiap tahapan dilaksanakan oleh personel yang kompeten dan independen guna menjaga objektivitas keputusan sertifikasi."
        ],
        "subsections": [
          {
            "heading": "1. Pengajuan dan Tinjauan Permohonan",
            "paragraphs": [
              "Pemohon menyampaikan surat permohonan sertifikasi disertai dokumen legalitas usaha, bukti kepemilikan atau pendaftaran merek, struktur organisasi penanggung jawab produksi, serta dokumen sistem mutu. LSPro melakukan tinjauan permohonan untuk memastikan kelengkapan informasi, kejelasan ruang lingkup, dan kesiapan evaluasi."
            ]
          },
          {
            "heading": "2. Evaluasi Kesesuaian, Audit Proses, dan Pengujian Contoh",
            "paragraphs": [
              "Evaluasi dilakukan dalam dua tahap utama. Tahap pertama mencakup audit kecukupan dokumen dan pemeriksaan kesesuaian awal. Tahap kedua berupa asesmen langsung terhadap proses produksi dan penerapan sistem manajemen mutu di lokasi pabrik atau unit pengolahan, disertai pengambilan contoh produk secara representatif untuk diuji di laboratorium penguji yang terakreditasi sesuai SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Pemeriksaan penerimaan bahan baku, pengendalian tahapan kritis proses produksi, dan inspeksi produk akhir.",
              "Verifikasi kalibrasi peralatan ukur dan rekaman pengendalian mutu rutin.",
              "Pengujian contoh produk terhadap seluruh parameter yang dipersyaratkan dalam SNI acuan."
            ]
          },
          {
            "heading": "3. Tinjauan, Keputusan, dan Penerbitan Sertifikat",
            "paragraphs": [
              "Apabila terdapat ketidaksesuaian selama evaluasi, pemohon diberikan kesempatan melakukan tindakan perbaikan beserta verifikasi buktinya. Hasil evaluasi kemudian ditinjau oleh personel independen untuk menetapkan keputusan sertifikasi. Jika dinyatakan memenuhi seluruh persyaratan, LSPro menerbitkan Sertifikat Kesesuaian SNI."
            ]
          }
        ]
      },
      {
        "heading": "Penggunaan Tanda SNI, Surveilen, dan Sertifikasi Ulang",
        "paragraphs": [
          "Setelah memperoleh Sertifikat Kesesuaian dari LSPro, pelaku usaha dapat mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) sesuai ketentuan Badan Standardisasi Nasional (BSN) sebelum membubuhkan tanda SNI pada produk atau kemasan. Penandaan harus mencantumkan informasi produk dan identitas pelaku usaha secara jelas sesuai regulasi pelabelan.",
          "Pengujian contoh produk dalam rangka evaluasi awal maupun surveilen dilaksanakan oleh laboratorium penguji yang telah diakreditasi sesuai SNI ISO/IEC 17025 oleh KAN atau badan akreditasi penandatangan perjanjian saling pengakuan (ILAC/APLAC MRA). Apabila ditemukan ketidaksesuaian pada hasil audit maupun pengujian laboratorium, pelaku usaha wajib menyelesaikan tindakan perbaikan hingga terverifikasi oleh LSPro.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala yang meliputi audit pemeliharaan sistem mutu serta pengambilan dan pengujian contoh produk guna memastikan konsistensi pemenuhan persyaratan SNI. Menjelang berakhirnya masa berlaku sertifikat, pelaku usaha dapat mengajukan sertifikasi ulang (resertifikasi), perluasan, atau pengurangan ruang lingkup sesuai prosedur yang ditetapkan.",
          "LSPro juga menetapkan mekanisme pembekuan dan pencabutan sertifikat apabila pemegang sertifikat gagal mempertahankan pemenuhan persyaratan atau menyalahgunakan tanda kesesuaian. Pelaku usaha berhak mengajukan keluhan maupun banding atas keputusan sertifikasi untuk ditindaklanjuti secara objektif sesuai tata kelola lembaga sertifikasi."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Overview and Regulatory Basis for Amino Acid Process By-product Liquid Fertilizer (Haspramin)",
        "paragraphs": [
          "Product certification for Amino Acid Process By-product Liquid Fertilizer (Haspramin) is conducted under National Standardization Agency (BSN) Regulation No. 4 of 2023 (Second Amendment to BSN Regulation No. 4 of 2021) (Appendix XXVIII Liquid Fertilizer By-product of Amino Acid Process Scheme). This document serves as the technical guideline for Product Certification Bodies (LSPro) accredited by the National Accreditation Committee (KAN) under SNI ISO/IEC 17065 when assessing product conformity against SNI 4958:2015 Pupuk cair hasil samping proses asam amino (Haspramin).",
          "Applying this conformity assessment scheme ensures that Amino Acid Process By-product Liquid Fertilizer (Haspramin) products meet quality, safety, and regulatory requirements in Indonesia. Applicants must demonstrate consistent production controls and documented quality management."
        ]
      },
      {
        "heading": "Scope and Reference Requirements",
        "paragraphs": [
          "This scheme applies as the reference for certifying Amino Acid Process By-product Liquid Fertilizer (Haspramin) products in accordance with SNI 4958:2015 Pupuk cair hasil samping proses asam amino (Haspramin) and its normative references.",
          "Under the official certification scheme, applicants must fulfill the following reference requirements:"
        ],
        "bullets": [
          "Compliance with quality and technical specifications set out in SNI 4958:2015 Pupuk cair hasil samping proses asam amino (Haspramin) and referenced standards.",
          "Implementation of a quality or production management system (SNI ISO 9001 or established fertilizer production management systems).",
          "Liquid fertilizer by-product of amino acid processing (Haspramin) is certified against SNI 4958:2015 under Appendix XXVIII of BSN Regulation No. 4 of 2023.",
          "Agricultural fertilizer registration provisions and applicable distribution regulations in Indonesia.",
          "Compliance with applicable regulations on product labeling, packaging, and market distribution."
        ]
      },
      {
        "heading": "Conformity Assessment and Certification Stages",
        "paragraphs": [
          "Conformity assessment for Amino Acid Process By-product Liquid Fertilizer (Haspramin) follows a structured certification sequence carried out by competent and independent personnel to maintain objective certification decisions."
        ],
        "subsections": [
          {
            "heading": "1. Application Submission and Review",
            "paragraphs": [
              "The applicant submits a certification application supported by business legality documents, trademark registration or ownership evidence, production organization structure, and quality system documentation. LSPro reviews the application to confirm completeness, defined scope, and readiness for evaluation."
            ]
          },
          {
            "heading": "2. Conformity Evaluation, Process Audit, and Sample Testing",
            "paragraphs": [
              "Evaluation takes place in two stages. Stage 1 covers document adequacy review, while Stage 2 comprises an on-site assessment of production processes and quality management implementation, paired with representative sampling for laboratory testing under SNI ISO/IEC 17025."
            ],
            "bullets": [
              "Inspection of raw material intake, control of critical production stages, and final product checks.",
              "Verification of measuring equipment calibration and routine quality control records.",
              "Laboratory testing of product samples against all parameters required by the reference SNI."
            ]
          },
          {
            "heading": "3. Review, Decision, and Certificate Issuance",
            "paragraphs": [
              "If nonconformities are identified during evaluation, the applicant must implement corrective actions subject to verification. Independent personnel then review the evaluation results and establish the certification decision. Upon full compliance, LSPro issues the SNI Certificate of Conformity."
            ]
          }
        ]
      },
      {
        "heading": "SNI Mark Usage, Surveillance, and Recertification",
        "paragraphs": [
          "After obtaining the Certificate of Conformity from LSPro, the business entity applies for an SNI Mark Usage Approval Letter (SPPT SNI) in accordance with National Standardization Agency (BSN) regulations before affixing the SNI mark onto products or packaging. Product labeling must state product information and business identity clearly under applicable labeling regulations.",
          "Product sample testing during initial evaluation and surveillance is performed by testing laboratories accredited under SNI ISO/IEC 17025 by KAN or accreditation bodies signatory to ILAC/APLAC mutual recognition arrangements. Any nonconformity found during audits or laboratory testing must be resolved through verified corrective actions.",
          "Throughout the certificate validity period, LSPro conducts periodic surveillance consisting of quality system maintenance audits and product sample testing to verify continued compliance with SNI requirements. Prior to certificate expiration, applicants may apply for recertification, scope expansion, or scope reduction following established procedures."
        ]
      }
    ]
  },
  {
    "slug": "pasar-rakyat",
    "scopeNo": 33,
    "categoryPath": "/jasa-lainnya",
    "categoryLabelId": "Jasa Lainnya",
    "categoryLabelEn": "Other Services",
    "titleId": "Pasar Rakyat",
    "titleEn": "People's Market",
    "articleTitleId": "Skema Sertifikasi Pasar Rakyat (SNI 8152:2025): Pedoman Penilaian Kesesuaian Sektor Jasa",
    "articleTitleEn": "People's Market Certification Scheme (SNI 8152:2025): Service Sector Guidelines",
    "metaDescriptionId": "Panduan resmi Skema Penilaian Kesesuaian Sektor Jasa untuk Pasar Rakyat berdasarkan Peraturan BSN RI Nomor 7 Tahun 2024 meliputi evaluasi tahap 1, tahap 2, dan SPPT SNI.",
    "metaDescriptionEn": "Official guide to Service Sector Conformity Assessment Scheme for People's Markets under BSN Regulation No. 7 of 2024.",
    "image": "/images/banners/banner-jasa.webp",
    "informasiProdukId": "Skema sertifikasi sektor jasa berdasarkan Peraturan BSN Nomor 7 Tahun 2024 dilaksanakan oleh LSPro terakreditasi KAN (SNI ISO/IEC 17065) melalui evaluasi tahap 1, tahap 2, keputusan, dan SPPT SNI.",
    "informasiProdukEn": "Service sector certification under BSN Regulation No. 7 of 2024 is conducted by KAN-accredited LSPro (SNI ISO/IEC 17065) through stage 1 and stage 2 evaluation, decision, and SPPT SNI.",
    "dokumenReferensi": "37. Skema Pasar Rakyat - SNI 8152-2025 - PBSN NO. 7 Tahun 2024.pdf",
    "pdfUrl": "/pdf/skema-lspro/37-skema-pasar-rakyat.pdf",
    "sectionsId": [
      {
        "heading": "Dasar Regulasi Sertifikasi Sektor Jasa Pasar Rakyat",
        "paragraphs": [
          "Penilaian kesesuaian untuk layanan Pasar Rakyat (SNI 8152:2025, revisi dari SNI 8152:2021) mengacu pada Peraturan Badan Standardisasi Nasional (BSN) RI Nomor 7 Tahun 2024 tentang Skema Penilaian Kesesuaian Terhadap Standar Nasional Indonesia Sektor Jasa. Peraturan ini disusun untuk melaksanakan ketentuan Pasal 42 ayat (2) Peraturan Pemerintah Nomor 34 Tahun 2018.",
          "Sesuai Pasal 2 peraturan tersebut, sertifikasi terhadap jasa dilaksanakan oleh Lembaga Sertifikasi Produk (LSPro) yang telah diakreditasi oleh Komite Akreditasi Nasional (KAN) berdasarkan SNI ISO/IEC 17065. Untuk usaha mikro dan kecil, penerapan skema mempertimbangkan ruang lingkup, lokasi usaha, jumlah personel, risiko ketidaksesuaian, dan kompleksitas layanan."
        ]
      },
      {
        "heading": "Kelengkapan Permohonan Sertifikasi Jasa",
        "paragraphs": [
          "Berdasarkan Pasal 7 Peraturan BSN Nomor 7 Tahun 2024, pelaku usaha pengelola layanan jasa wajib melengkapi dokumen permohonan yang mencakup tiga kelompok informasi utama:"
        ],
        "bullets": [
          "Informasi pemohon: nama dan alamat pemohon, identitas serta kedudukan personel penanggung jawab, dokumen legalitas operasional jasa atau izin berusaha sesuai peraturan perundang-undangan, serta bukti kepemilikan merek jasa apabila ada.",
          "Informasi jasa: ruang lingkup layanan dan persyaratan acuan SNI yang diajukan.",
          "Informasi proses penyediaan jasa: struktur organisasi dan penanggung jawab penyediaan jasa, bukti pengelolaan dan pengendalian mutu pemenuhan SNI, serta sertifikat penerapan sistem manajemen mutu (seperti SNI ISO 9001) dari lembaga sertifikasi terakreditasi apabila tersedia."
        ]
      },
      {
        "heading": "Tahapan Evaluasi, Keputusan, dan Penerbitan Sertifikat",
        "paragraphs": [
          "Setelah LSPro memastikan kelengkapan informasi dan kompetensi personel melalui tinjauan permohonan (Pasal 8), proses dilanjutkan dengan evaluasi dua tahap. Evaluasi tahap 1 (Pasal 14) memeriksa kesesuaian dokumen dan informasi yang disampaikan pemohon; apabila terdapat ketidaksesuaian, pemohon diberi kesempatan melakukan tindakan perbaikan sesuai batas waktu kebijakan LSPro.",
          "Apabila evaluasi tahap 1 dinyatakan memenuhi persyaratan, LSPro melaksanakan evaluasi tahap 2 di lokasi penyediaan jasa untuk memverifikasi penerapan persyaratan SNI secara langsung. Berdasarkan hasil review oleh personel independen, LSPro menetapkan keputusan sertifikasi dan menerbitkan Sertifikat Kesesuaian terhadap SNI.",
          "Sesuai ketentuan dalam Peraturan BSN Nomor 7 Tahun 2024, personel yang melaksanakan tinjauan dan pengambilan keputusan sertifikasi harus berbeda dan independen dari personel yang melaksanakan evaluasi tahap 1 dan tahap 2. Pemegang sertifikat juga wajib menjaga konsistensi mutu layanan selama masa berlaku sertifikat serta melaporkan perubahan signifikan pada struktur pengelolaan atau ruang lingkup layanan kepada LSPro penerbit.",
          "Apabila pemohon mengajukan sertifikasi untuk lebih dari satu lokasi pasar atau unit layanan, LSPro melakukan peninjauan terhadap kecukupan lokasi sampel dan jadwal asesmen lapangan sesuai kompleksitas pengelolaan jasa yang diajukan, guna memastikan setiap unit layanan memenuhi persyaratan acuan secara objektif dan konsisten."
        ]
      },
      {
        "heading": "Pelaporan, SPPT SNI, Surveilen, dan Transfer Sertifikasi",
        "paragraphs": [
          "Setelah Sertifikat Kesesuaian diterbitkan oleh LSPro, LSPro melaporkan sertifikat tersebut kepada Badan Standardisasi Nasional (BSN) melalui sistem BangBeni. Pelaku usaha kemudian mengajukan permohonan Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) kepada BSN melalui BangBeni sebelum menggunakan Tanda SNI pada layanan atau media terkait sesuai ketentuan bentuk dan ukuran tanda SNI.",
          "Selama masa berlaku sertifikat, LSPro melaksanakan kegiatan surveilen secara berkala untuk memastikan layanan Pasar Rakyat tetap memenuhi persyaratan SNI 8152 secara konsisten. Apabila terjadi ketidaksesuaian pada saat surveilen, pengelola pasar wajib melakukan tindakan perbaikan dalam jangka waktu yang ditetapkan. Jika ketidaksesuaian tidak ditindaklanjuti atau terjadi penyalahgunaan sertifikat, LSPro berwenang membekukan hingga mencabut sertifikat sesuai ketentuan peraturan.",
          "Pelaku usaha jasa juga berhak mengajukan permohonan perluasan atau pengurangan ruang lingkup sertifikasi apabila terjadi penambahan atau perubahan layanan yang disediakan. Setiap perubahan ruang lingkup dievaluasi kembali oleh LSPro sesuai tingkat risiko dan persyaratan acuan yang berlaku.",
          "Peraturan BSN Nomor 7 Tahun 2024 juga mengatur mekanisme Transfer Sertifikasi antar-LSPro terakreditasi dengan ruang lingkup yang sama. Untuk mengajukan Transfer Sertifikasi, pemohon sekurang-kurangnya melengkapi Sertifikat Kesesuaian dan SPPT SNI yang masih berlaku beserta hasil audit berupa laporan audit dan laporan ketidaksesuaian dari sertifikasi awal, sertifikasi ulang, atau surveilen yang sedang berjalan."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Regulatory Basis for People's Market Service Certification",
        "paragraphs": [
          "Conformity assessment for People's Market services (SNI 8152:2025, revising SNI 8152:2021) follows National Standardization Agency (BSN) Regulation No. 7 of 2024 on Conformity Assessment Schemes for SNI in the Service Sector, implementing Article 42 paragraph (2) of Government Regulation No. 34 of 2018.",
          "Under Article 2, service certification is performed by a Product Certification Body (LSPro) accredited by KAN under SNI ISO/IEC 17065. For micro and small enterprises, scheme implementation considers scope, business location, personnel count, nonconformity risk, and service complexity."
        ]
      },
      {
        "heading": "Service Certification Application Requirements",
        "paragraphs": [
          "Pursuant to Article 7 of BSN Regulation No. 7 of 2024, service providers must submit application documents covering three core areas:"
        ],
        "bullets": [
          "Applicant information: name, address, responsible person identity and position, operational legality documents or business licenses, and service trademark ownership evidence where applicable.",
          "Service information: scope of services and applicable SNI reference requirements.",
          "Service delivery process information: organizational structure, evidence of quality control meeting SNI requirements, and accredited quality management system certificates (such as SNI ISO 9001) if available."
        ]
      },
      {
        "heading": "Evaluation Stages, Decision, and Certificate Issuance",
        "paragraphs": [
          "After LSPro verifies completeness and competence during application review (Article 8), evaluation proceeds in two stages. Stage 1 (Article 14) assesses submitted documentation; if nonconformities arise, the applicant is given time to complete corrective actions.",
          "Upon passing Stage 1, LSPro conducts Stage 2 on-site evaluation at the service location to verify direct SNI implementation. Independent personnel then review the findings, determine the certification decision, and issue the Certificate of Conformity."
        ]
      },
      {
        "heading": "Reporting, SPPT SNI, and Certification Transfer",
        "paragraphs": [
          "Following issuance of the Certificate of Conformity by LSPro, the service operator applies to BSN for an SNI Mark Usage Approval Letter (SPPT SNI) before displaying the SNI mark.",
          "BSN Regulation No. 7 of 2024 also regulates ongoing surveillance and Certification Transfer mechanisms between accredited LSPros holding identical scopes to ensure continuity of service quality assurance."
        ]
      }
    ]
  },
  {
    "slug": "cookware",
    "scopeNo": 34,
    "categoryPath": "/logam",
    "categoryLabelId": "Logam dan Produk Logam",
    "categoryLabelEn": "Metal and Metal Products",
    "titleId": "Peralatan Masak (Cookware) dari Logam Tahan Karat",
    "titleEn": "Cookware Made of Corrosion-Resistant Metal",
    "articleTitleId": "Sertifikasi Wajib Peralatan Masak (Cookware) dari Logam (SNI 8752:2020): Pos Tarif HS dan Ketentuan Permenperin",
    "articleTitleEn": "Mandatory Metal Cookware Certification (SNI 8752:2020): HS Codes and MOI Provisions",
    "metaDescriptionId": "Panduan resmi pemberlakuan SNI 8752:2020 Peralatan Masak (Cookware) dari Logam secara wajib berdasarkan Peraturan Menteri Perindustrian RI Nomor 53 Tahun 2024.",
    "metaDescriptionEn": "Official guide to mandatory SNI 8752:2020 Metal Cookware enforcement under Ministry of Industry Regulation No. 53 of 2024.",
    "image": "/images/products/cookware.webp",
    "informasiProdukId": "Peralatan Masak (Cookware) dari Logam adalah peralatan memasak, menyajikan, atau menyimpan masakan berbahan baku logam (dengan atau tanpa lapisan) yang bersinggungan langsung dengan makanan/minuman.",
    "informasiProdukEn": "Metal Cookware refers to utensils used for cooking, serving, or storing food made from metallic materials (coated or uncoated) in direct contact with food and beverages.",
    "dokumenReferensi": "38. Skema Cookware & Flatware - Permenperin No. 53 Tahun 2024 (Halaman 57).pdf",
    "pdfUrl": "/pdf/skema-lspro/38-skema-cookware-permenperin-53-2024.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Pemberlakuan SNI Wajib Peralatan Masak (Cookware) dari Logam",
        "paragraphs": [
          "Berdasarkan Peraturan Menteri Perindustrian RI Nomor 53 Tahun 2024 tentang Pemberlakuan SNI untuk Peralatan Masak (Cookware) dari Logam serta Peralatan Makan dan Perlengkapan Masak dari Baja Tahan Karat (Stainless Steel Flatware) Secara Wajib, Peralatan Masak (Cookware) dari Logam adalah peralatan yang digunakan untuk memasak (alat masak), menyajikan, dan/atau menyimpan masakan atau makanan (alat saji dan/atau simpan) dengan bahan baku logam baik tanpa atau dengan lapisan yang bersinggungan langsung dengan makanan dan minuman.",
          "Regulasi ini memberlakukan SNI 8752:2020 Peralatan Masak (Cookware) dari Logam secara wajib untuk menjamin keamanan, kesehatan, dan keselamatan konsumen, memelihara kelestarian fungsi lingkungan hidup, meningkatkan daya saing industri nasional, serta menciptakan persaingan usaha yang sehat."
        ]
      },
      {
        "heading": "Ruang Lingkup Produk, Pos Tarif (HS), dan Pengecualian",
        "paragraphs": [
          "Pemberlakuan wajib SNI 8752:2020 Peralatan Masak (Cookware) dari Logam mencakup Peralatan Masak (Cookware) dari Logam hasil produksi dalam negeri maupun asal impor yang dipasarkan di dalam wilayah Negara Kesatuan Republik Indonesia dengan pos tarif/Harmonized System (HS) Ex. 7323.93.10, Ex. 7323.93.90, Ex. 7323.94.00, Ex. 7323.99.10, Ex. 7323.99.90, Ex. 7615.10.90, Ex. 7616.10.90, Ex. 7616.99.59, dan Ex. 7616.99.90. Pemberlakuan wajib berlaku untuk seluruh produk cookware yang memenuhi cakupan HS tersebut, baik dari produsen dalam negeri maupun impor.",
          "Pemberlakuan wajib mencakup kewajiban bagi setiap perusahaan industri, importir, maupun perwakilan resmi untuk memastikan bahwa produk yang beredar di wilayah Indonesia telah memenuhi persyaratan SNI yang ditetapkan. Produk yang tidak memenuhi ketentuan SNI wajib dilarang diedarkan atau diperdagangkan di pasar dalam negeri.",
          "Ketentuan pemberlakuan SNI wajib juga mengatur pengecualian terbatas, antara lain untuk barang contoh keperluan riset dan pengembangan dengan jumlah tertentu, barang contoh uji dalam rangka penerbitan Sertifikat SNI, produk sejenis yang memiliki standar tersendiri, atau barang pribadi penumpang sesuai peraturan perundang-undangan."
        ]
      },
      {
        "heading": "Sistem Sertifikasi dan Persyaratan Pemohon",
        "paragraphs": [
          "Pemenuhan terhadap pemberlakuan SNI wajib dilakukan melalui kegiatan penilaian kesesuaian oleh Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh KAN sesuai lingkup SNI 8752:2020 Peralatan Masak (Cookware) dari Logam dan ditunjuk oleh Menteri Perindustrian. Satu Sertifikat SNI diterbitkan untuk satu lokasi produksi dengan memperhatikan ketentuan sistem manajemen mutu SNI ISO 9001:2015 serta ketentuan kerja sama merek atau maklun bila berlaku.",
          "Dalam pengajuan sertifikasi melalui sistem informasi industri nasional (SIINas), perusahaan industri dalam negeri maupun produsen di luar negeri (melalui Perwakilan Resmi di Indonesia) wajib melengkapi persyaratan pokok berikut:"
        ],
        "bullets": [
          "Mengisi formulir permohonan secara elektronik melalui SIINas serta memilih SNI dan LSPro yang ditunjuk.",
          "Melampirkan akta pendirian perusahaan, perizinan berusaha bidang industri sesuai KBLI yang dipersyaratkan, serta bukti kepemilikan merek dari Direktorat Jenderal Kekayaan Intelektual (atau perjanjian kerja sama merek/maklun apabila berlaku).",
          "Menerapkan sistem manajemen mutu SNI ISO 9001:2015 (atau standar sistem manajemen lain yang diakui dalam peraturan terkait).",
          "Melampirkan spesifikasi material logam, jenis lapisan (bila ada), daftar tipe/varian produk, serta bukti pendaftaran merek melalui SIINas."
        ]
      },
      {
        "heading": "Sertifikat SNI, SPPT SNI, Penandaan, dan Pengawasan",
        "paragraphs": [
          "Setelah LSPro melakukan seleksi, determinasi (audit proses produksi, penilaian sistem manajemen mutu, serta pengambilan dan pengujian contoh produk), review, dan keputusan sertifikasi, LSPro menerbitkan Sertifikat SNI. Setiap Sertifikat SNI hanya berlaku untuk satu lokasi produksi dan mencantumkan identitas perusahaan, alamat pabrik, standar acuan, serta tipe atau varian produk yang disertifikasi.",
          "Peraturan juga mengatur ketentuan kerja sama merek dan maklun, di mana pihak penerima kerja sama atau penerima maklun wajib telah memiliki Sertifikat SNI yang masih berlaku untuk lingkup yang sesuai. Bagi produsen di luar negeri, pengajuan permohonan wajib melalui Perwakilan Resmi atau Perwakilan Perusahaan yang berkedudukan secara sah di wilayah hukum Indonesia.",
          "Berdasarkan Sertifikat SNI yang diterbitkan LSPro, pelaku usaha wajib memperoleh Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) dari pejabat berwenang di Kementerian Perindustrian melalui SIINas sebelum membubuhkan Tanda SNI pada produk atau kemasan. Pembubuhan Tanda SNI harus disertai kode atau informasi penandaan yang mudah dibaca dan tidak mudah hilang sesuai tata cara penggunaan tanda SNI yang ditetapkan dalam peraturan.",
          "Pengawasan pelaksanaan pemberlakuan SNI wajib dilakukan oleh Petugas Pengawas Standar Industri (PPSI) baik di fasilitas produksi maupun di peredaran pasar. Pelanggaran terhadap ketentuan pemberlakuan wajib atau ketidaksesuaian hasil pengawasan dapat dikenai sanksi administratif termasuk pembekuan atau pencabutan Sertifikat SNI dan pencabutan SPPT SNI berdasarkan rekomendasi Kepala Badan."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Mandatory SNI Enforcement for Metal Cookware",
        "paragraphs": [
          "Under Ministry of Industry Regulation No. 53 of 2024 on Mandatory Enforcement of SNI for Metal Cookware and Stainless Steel Flatware, Metal Cookware refers to utensils used for cooking, serving, and/or storing food made from metallic raw materials, with or without coating, that come into direct contact with food and beverages.",
          "This regulation enforces SNI 8752:2020 Metal Cookware mandatorily to safeguard human health and safety, preserve environmental functions, strengthen national industrial competitiveness, and foster fair business competition."
        ]
      },
      {
        "heading": "Product Scope, HS Codes, and Exemptions",
        "paragraphs": [
          "Mandatory enforcement of SNI 8752:2020 Metal Cookware covers Metal Cookware from both domestic production and imports marketed in Indonesia under Tariff Post/HS Codes Ex. 7323.93.10, Ex. 7323.93.90, Ex. 7323.94.00, Ex. 7323.99.10, Ex. 7323.99.90, Ex. 7615.10.90, Ex. 7616.10.90, Ex. 7616.99.59, and Ex. 7616.99.90. Mandatory enforcement applies to all cookware products falling under those HS codes, whether domestically manufactured or imported.",
          "The regulation also specifies limited exemptions, including samples for research and development within stipulated quantity limits, test samples for obtaining an SNI Certificate, distinct products governed by separate standards, and personal passenger goods pursuant to statutory regulations."
        ]
      },
      {
        "heading": "Certification System and Applicant Requirements",
        "paragraphs": [
          "Compliance with mandatory SNI is demonstrated through conformity assessment by a Product Certification Body (LSPro) accredited by KAN for SNI 8752:2020 Metal Cookware and appointed by the Minister of Industry. One SNI Certificate is issued per production site in compliance with SNI ISO 9001:2015 and brand cooperation or toll-manufacturing rules where applicable.",
          "When submitting an application via the National Industrial Information System (SIINas), domestic industrial companies and overseas manufacturers (through an Official Representative in Indonesia) must fulfill the following core requirements:"
        ],
        "bullets": [
          "Complete the electronic application via SIINas and select the applicable SNI and appointed LSPro.",
          "Submit corporate deed of establishment, industrial business license matching the required KBLI code, and trademark ownership evidence from DJKI (or brand cooperation/OEM agreements where applicable).",
          "Implement SNI ISO 9001:2015 quality management system (or other recognized management standards specified in the regulation).",
          "Submit metallic material specifications, coating details (if any), product type/variant lists, and trademark registration proof via SIINas."
        ]
      },
      {
        "heading": "SNI Certificate, SPPT SNI, Marking, and Supervision",
        "paragraphs": [
          "Following selection, determination (production process/management system audit and sample testing), independent review, and certification decision, LSPro issues an SNI Certificate covering one production site and specifying company identity, factory address, reference standard, and certified product types or variants.",
          "The regulation also governs brand cooperation and toll manufacturing (maklun), requiring the contracted manufacturer to hold a valid SNI Certificate for the relevant scope. Overseas manufacturers must apply through a legally established Official Representative or Company Representative in Indonesia.",
          "Based on the SNI Certificate, the business entity must obtain an SNI Mark Usage Approval Letter (SPPT SNI) from the authorized Ministry of Industry official via SIINas before affixing the SNI mark onto products or packaging. Post-market supervision is carried out by Industrial Standards Supervisory Officers (PPSI), and violations may result in revocation of the SNI Certificate and SPPT SNI upon recommendation of the Head of Agency."
        ]
      }
    ]
  },
  {
    "slug": "flatware",
    "scopeNo": 35,
    "categoryPath": "/logam",
    "categoryLabelId": "Logam dan Produk Logam",
    "categoryLabelEn": "Metal and Metal Products",
    "titleId": "Peralatan Makan dan Perlengkapan Masak dari Baja Tahan Karat (Stainless Steel Flatware)",
    "titleEn": "Cutlery and Cooking Utensils Made of Stainless Steel (Stainless Steel Flatware)",
    "articleTitleId": "Sertifikasi Wajib Stainless Steel Flatware (SNI 8753:2020): Ketentuan Permenperin No. 53 Tahun 2024",
    "articleTitleEn": "Mandatory Stainless Steel Flatware Certification (SNI 8753:2020): MOI Reg. No. 53 of 2024",
    "metaDescriptionId": "Panduan resmi pemberlakuan SNI 8753:2020 Stainless Steel Flatware secara wajib sesuai Peraturan Menteri Perindustrian RI Nomor 53 Tahun 2024.",
    "metaDescriptionEn": "Official guide to mandatory SNI 8753:2020 Stainless Steel Flatware enforcement under Ministry of Industry Regulation No. 53 of 2024.",
    "image": "/images/products/flatware.webp",
    "informasiProdukId": "Stainless Steel Flatware adalah alat bantu berbahan baja tahan karat untuk keperluan makan, melengkapi keperluan memasak, dan/atau saji yang bersinggungan dengan makanan.",
    "informasiProdukEn": "Stainless Steel Flatware refers to stainless steel utensils used for eating, complementing cooking, and/or serving food.",
    "dokumenReferensi": "39. Skema Cookware & Flatware - Permenperin No. 53 Tahun 2024 (Halaman 57).pdf",
    "pdfUrl": "/pdf/skema-lspro/39-skema-flatware-permenperin-53-2024.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Pemberlakuan SNI Wajib Peralatan Makan dan Perlengkapan Masak dari Baja Tahan Karat (Stainless Steel Flatware)",
        "paragraphs": [
          "Berdasarkan Peraturan Menteri Perindustrian RI Nomor 53 Tahun 2024 tentang Pemberlakuan SNI untuk Peralatan Masak (Cookware) dari Logam serta Peralatan Makan dan Perlengkapan Masak dari Baja Tahan Karat (Stainless Steel Flatware) Secara Wajib, Peralatan Makan dan Perlengkapan Masak dari Baja Tahan Karat (Stainless Steel Flatware) adalah alat bantu yang digunakan untuk keperluan makan dan/atau untuk melengkapi keperluan memasak dan/atau saji yang terbuat dari baja tahan karat.",
          "Regulasi ini memberlakukan SNI 8753:2020 Peralatan Makan dan Perlengkapan Masak dari Baja Tahan Karat (Stainless Steel Flatware) secara wajib untuk menjamin keamanan, kesehatan, dan keselamatan konsumen, memelihara kelestarian fungsi lingkungan hidup, meningkatkan daya saing industri nasional, serta menciptakan persaingan usaha yang sehat."
        ]
      },
      {
        "heading": "Ruang Lingkup Produk, Pos Tarif (HS), dan Pengecualian",
        "paragraphs": [
          "Pemberlakuan wajib SNI 8753:2020 Peralatan Makan dan Perlengkapan Masak dari Baja Tahan Karat (Stainless Steel Flatware) mencakup Peralatan Makan dan Perlengkapan Masak dari Baja Tahan Karat (Stainless Steel Flatware) hasil produksi dalam negeri maupun asal impor yang dipasarkan di dalam wilayah Negara Kesatuan Republik Indonesia (mencakup pos tarif HS 8211.10.00, 8211.91.00, Ex. 8211.92.99, serta pos tarif terkait dalam Pasal 2 ayat (4)). Ketentuan wajib ini memastikan peralatan makan dan perlengkapan saji baja tahan karat memenuhi aspek keamanan, ketahanan korosi, dan mutu standar nasional.",
          "Pemberlakuan wajib mencakup kewajiban bagi setiap perusahaan industri, importir, maupun perwakilan resmi untuk memastikan bahwa produk yang beredar di wilayah Indonesia telah memenuhi persyaratan SNI yang ditetapkan. Produk yang tidak memenuhi ketentuan SNI wajib dilarang diedarkan atau diperdagangkan di pasar dalam negeri.",
          "Ketentuan pemberlakuan SNI wajib juga mengatur pengecualian terbatas, antara lain untuk barang contoh keperluan riset dan pengembangan dengan jumlah tertentu, barang contoh uji dalam rangka penerbitan Sertifikat SNI, produk sejenis yang memiliki standar tersendiri, atau barang pribadi penumpang sesuai peraturan perundang-undangan."
        ]
      },
      {
        "heading": "Sistem Sertifikasi dan Persyaratan Pemohon",
        "paragraphs": [
          "Pemenuhan terhadap pemberlakuan SNI wajib dilakukan melalui kegiatan penilaian kesesuaian oleh Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh KAN sesuai lingkup SNI 8753:2020 Peralatan Makan dan Perlengkapan Masak dari Baja Tahan Karat (Stainless Steel Flatware) dan ditunjuk oleh Menteri Perindustrian. Evaluasi dilakukan oleh LSPro terakreditasi KAN untuk lingkup SNI 8753:2020 melalui pemeriksaan sistem manajemen mutu, proses manufaktur, serta pengujian laboratorium.",
          "Dalam pengajuan sertifikasi melalui sistem informasi industri nasional (SIINas), perusahaan industri dalam negeri maupun produsen di luar negeri (melalui Perwakilan Resmi di Indonesia) wajib melengkapi persyaratan pokok berikut:"
        ],
        "bullets": [
          "Mengisi formulir permohonan secara elektronik melalui SIINas serta memilih SNI dan LSPro yang ditunjuk.",
          "Melampirkan akta pendirian perusahaan, perizinan berusaha bidang industri sesuai KBLI yang dipersyaratkan, serta bukti kepemilikan merek dari Direktorat Jenderal Kekayaan Intelektual (atau perjanjian kerja sama merek/maklun apabila berlaku).",
          "Menerapkan sistem manajemen mutu SNI ISO 9001:2015 (atau standar sistem manajemen lain yang diakui dalam peraturan terkait).",
          "Menyertakan spesifikasi kelas baja tahan karat, daftar varian produk flatware, diagram proses produksi, dan dokumen merek melalui SIINas."
        ]
      },
      {
        "heading": "Sertifikat SNI, SPPT SNI, Penandaan, dan Pengawasan",
        "paragraphs": [
          "Setelah LSPro melakukan seleksi, determinasi (audit proses produksi, penilaian sistem manajemen mutu, serta pengambilan dan pengujian contoh produk), review, dan keputusan sertifikasi, LSPro menerbitkan Sertifikat SNI. Setiap Sertifikat SNI hanya berlaku untuk satu lokasi produksi dan mencantumkan identitas perusahaan, alamat pabrik, standar acuan, serta tipe atau varian produk yang disertifikasi.",
          "Peraturan juga mengatur ketentuan kerja sama merek dan maklun, di mana pihak penerima kerja sama atau penerima maklun wajib telah memiliki Sertifikat SNI yang masih berlaku untuk lingkup yang sesuai. Bagi produsen di luar negeri, pengajuan permohonan wajib melalui Perwakilan Resmi atau Perwakilan Perusahaan yang berkedudukan secara sah di wilayah hukum Indonesia.",
          "Berdasarkan Sertifikat SNI yang diterbitkan LSPro, pelaku usaha wajib memperoleh Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) dari pejabat berwenang di Kementerian Perindustrian melalui SIINas sebelum membubuhkan Tanda SNI pada produk atau kemasan. Pembubuhan Tanda SNI harus disertai kode atau informasi penandaan yang mudah dibaca dan tidak mudah hilang sesuai tata cara penggunaan tanda SNI yang ditetapkan dalam peraturan.",
          "Pengawasan pelaksanaan pemberlakuan SNI wajib dilakukan oleh Petugas Pengawas Standar Industri (PPSI) baik di fasilitas produksi maupun di peredaran pasar. Pelanggaran terhadap ketentuan pemberlakuan wajib atau ketidaksesuaian hasil pengawasan dapat dikenai sanksi administratif termasuk pembekuan atau pencabutan Sertifikat SNI dan pencabutan SPPT SNI berdasarkan rekomendasi Kepala Badan."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Mandatory SNI Enforcement for Stainless Steel Flatware",
        "paragraphs": [
          "Under Ministry of Industry Regulation No. 53 of 2024 on Mandatory Enforcement of SNI for Metal Cookware and Stainless Steel Flatware, Stainless Steel Flatware refers to utensils made of stainless steel used for eating and/or complementing cooking and/or serving needs.",
          "This regulation enforces SNI 8753:2020 Stainless Steel Flatware mandatorily to safeguard human health and safety, preserve environmental functions, strengthen national industrial competitiveness, and foster fair business competition."
        ]
      },
      {
        "heading": "Product Scope, HS Codes, and Exemptions",
        "paragraphs": [
          "Mandatory enforcement of SNI 8753:2020 Stainless Steel Flatware covers Stainless Steel Flatware from both domestic production and imports marketed in Indonesia (covering HS Codes 8211.10.00, 8211.91.00, Ex. 8211.92.99, and related tariff lines in Article 2 paragraph (4)). This mandatory requirement ensures stainless steel cutlery and serving utensils meet national safety, corrosion resistance, and quality standards.",
          "The regulation also specifies limited exemptions, including samples for research and development within stipulated quantity limits, test samples for obtaining an SNI Certificate, distinct products governed by separate standards, and personal passenger goods pursuant to statutory regulations."
        ]
      },
      {
        "heading": "Certification System and Applicant Requirements",
        "paragraphs": [
          "Compliance with mandatory SNI is demonstrated through conformity assessment by a Product Certification Body (LSPro) accredited by KAN for SNI 8753:2020 Stainless Steel Flatware and appointed by the Minister of Industry. Evaluation is conducted by KAN-accredited LSPro for SNI 8753:2020 through quality management system review, manufacturing assessment, and laboratory testing.",
          "When submitting an application via the National Industrial Information System (SIINas), domestic industrial companies and overseas manufacturers (through an Official Representative in Indonesia) must fulfill the following core requirements:"
        ],
        "bullets": [
          "Complete the electronic application via SIINas and select the applicable SNI and appointed LSPro.",
          "Submit corporate deed of establishment, industrial business license matching the required KBLI code, and trademark ownership evidence from DJKI (or brand cooperation/OEM agreements where applicable).",
          "Implement SNI ISO 9001:2015 quality management system (or other recognized management standards specified in the regulation).",
          "Provide stainless steel grade specifications, flatware variant lists, production process flowcharts, and trademark documentation via SIINas."
        ]
      },
      {
        "heading": "SNI Certificate, SPPT SNI, Marking, and Supervision",
        "paragraphs": [
          "Following selection, determination (production process/management system audit and sample testing), independent review, and certification decision, LSPro issues an SNI Certificate covering one production site and specifying company identity, factory address, reference standard, and certified product types or variants.",
          "The regulation also governs brand cooperation and toll manufacturing (maklun), requiring the contracted manufacturer to hold a valid SNI Certificate for the relevant scope. Overseas manufacturers must apply through a legally established Official Representative or Company Representative in Indonesia.",
          "Based on the SNI Certificate, the business entity must obtain an SNI Mark Usage Approval Letter (SPPT SNI) from the authorized Ministry of Industry official via SIINas before affixing the SNI mark onto products or packaging. Post-market supervision is carried out by Industrial Standards Supervisory Officers (PPSI), and violations may result in revocation of the SNI Certificate and SPPT SNI upon recommendation of the Head of Agency."
        ]
      }
    ]
  },
  {
    "slug": "food-tray",
    "scopeNo": 36,
    "categoryPath": "/logam",
    "categoryLabelId": "Logam dan Produk Logam",
    "categoryLabelEn": "Metal and Metal Products",
    "titleId": "Wadah Bersekat (Food Tray) dari Baja Tahan Karat untuk Makanan",
    "titleEn": "Compartmented Containers (Food Tray) Made of Stainless Steel for Food",
    "articleTitleId": "Sertifikasi Wajib Food Tray Baja Tahan Karat (SNI 9369:2025): Kelas Material, HS, dan Ketentuan Permenperin No. 1 Tahun 2026",
    "articleTitleEn": "Mandatory Stainless Steel Food Tray Certification (SNI 9369:2025): Steel Grades and MOI Reg. No. 1 of 2026",
    "metaDescriptionId": "Panduan resmi pemberlakuan SNI 9369:2025 Wadah Bersekat (Food Tray) Baja Tahan Karat secara wajib sesuai Permenperin Nomor 1 Tahun 2026.",
    "metaDescriptionEn": "Official guide to mandatory SNI 9369:2025 Stainless Steel Food Tray enforcement under Ministry of Industry Regulation No. 1 of 2026.",
    "image": "/images/products/foodtray.webp",
    "informasiProdukId": "Wadah Bersekat (Food Tray) adalah wadah nampan bersekat dua lekukan atau lebih dari baja tahan karat kelas 304, 304 H, 304 L, 310 S, 316, atau 316 L sesuai SNI 9369:2025.",
    "informasiProdukEn": "Compartmented Food Tray is a tray container with two or more compartments made of stainless steel grades 304, 304 H, 304 L, 310 S, 316, or 316 L per SNI 9369:2025.",
    "dokumenReferensi": "40. Skema Food Tray - Permenperin No 1 Tahun 2026.pdf",
    "pdfUrl": "/pdf/skema-lspro/40-skema-food-tray-permenperin-1-2026.pdf",
    "sectionsId": [
      {
        "heading": "Pengertian dan Pemberlakuan SNI Wajib Wadah Bersekat dari Baja Tahan Karat untuk Makanan (Food Tray)",
        "paragraphs": [
          "Berdasarkan Peraturan Menteri Perindustrian RI Nomor 1 Tahun 2026 tentang Pemberlakuan Standar Nasional Indonesia untuk Wadah Bersekat dari Baja Tahan Karat untuk Makanan Secara Wajib, Wadah Bersekat dari Baja Tahan Karat untuk Makanan adalah wadah berbentuk nampan yang memiliki sekat berupa dua lekukan atau lebih yang terbuat dari baja tahan karat kelas 304, 304 H, 304 L, 310 S, 316, dan 316 L dalam bentuk persegi panjang, bulat, oval, atau bujur sangkar (dengan tutup dan/atau tanpa tutup) untuk menempatkan makanan.",
          "Regulasi ini memberlakukan SNI 9369:2025 Wadah bersekat dari baja tahan karat untuk makanan secara wajib untuk menjamin keamanan, kesehatan, dan keselamatan konsumen, memelihara kelestarian fungsi lingkungan hidup, meningkatkan daya saing industri nasional, serta menciptakan persaingan usaha yang sehat."
        ]
      },
      {
        "heading": "Ruang Lingkup Produk, Pos Tarif (HS), dan Pengecualian",
        "paragraphs": [
          "Pemberlakuan wajib SNI 9369:2025 Wadah bersekat dari baja tahan karat untuk makanan mencakup Wadah Bersekat dari Baja Tahan Karat untuk Makanan (Food Tray) hasil produksi dalam negeri maupun asal impor yang dipasarkan di dalam wilayah Negara Kesatuan Republik Indonesia dengan nomor pos tarif/harmonized system Ex. 7323.93.10 dan Ex. 7323.93.90. Peraturan ini berlaku untuk wadah bersekat hasil produksi dalam negeri maupun asal impor yang dipasarkan di wilayah NKRI.",
          "Pemberlakuan wajib mencakup kewajiban bagi setiap perusahaan industri, importir, maupun perwakilan resmi untuk memastikan bahwa produk yang beredar di wilayah Indonesia telah memenuhi persyaratan SNI yang ditetapkan. Produk yang tidak memenuhi ketentuan SNI wajib dilarang diedarkan atau diperdagangkan di pasar dalam negeri.",
          "Ketentuan pemberlakuan SNI wajib juga mengatur pengecualian terbatas, antara lain untuk barang contoh keperluan riset dan pengembangan dengan jumlah tertentu, barang contoh uji dalam rangka penerbitan Sertifikat SNI, produk sejenis yang memiliki standar tersendiri, atau barang pribadi penumpang sesuai peraturan perundang-undangan."
        ]
      },
      {
        "heading": "Sistem Sertifikasi dan Persyaratan Pemohon",
        "paragraphs": [
          "Pemenuhan terhadap pemberlakuan SNI wajib dilakukan melalui kegiatan penilaian kesesuaian oleh Lembaga Sertifikasi Produk (LSPro) yang telah terakreditasi oleh KAN sesuai lingkup SNI 9369:2025 Wadah bersekat dari baja tahan karat untuk makanan dan ditunjuk oleh Menteri Perindustrian. Penilaian kesesuaian dilakukan oleh LSPro terakreditasi KAN untuk lingkup SNI 9369:2025, mencakup pemeriksaan sistem manajemen mutu SNI ISO 9001:2015 dan pengujian contoh produk.",
          "Dalam pengajuan sertifikasi melalui sistem informasi industri nasional (SIINas), perusahaan industri dalam negeri maupun produsen di luar negeri (melalui Perwakilan Resmi di Indonesia) wajib melengkapi persyaratan pokok berikut:"
        ],
        "bullets": [
          "Mengisi formulir permohonan secara elektronik melalui SIINas serta memilih SNI dan LSPro yang ditunjuk.",
          "Melampirkan akta pendirian perusahaan, perizinan berusaha bidang industri sesuai KBLI yang dipersyaratkan, serta bukti kepemilikan merek dari Direktorat Jenderal Kekayaan Intelektual (atau perjanjian kerja sama merek/maklun apabila berlaku).",
          "Menerapkan sistem manajemen mutu SNI ISO 9001:2015 (atau standar sistem manajemen lain yang diakui dalam peraturan terkait).",
          "Melampirkan spesifikasi kelas baja tahan karat (304/304H/304L/310S/316/316L), bentuk dan ukuran wadah, serta dokumen legalitas dan merek melalui SIINas."
        ]
      },
      {
        "heading": "Sertifikat SNI, SPPT SNI, Penandaan, dan Pengawasan",
        "paragraphs": [
          "Setelah LSPro melakukan seleksi, determinasi (audit proses produksi, penilaian sistem manajemen mutu, serta pengambilan dan pengujian contoh produk), review, dan keputusan sertifikasi, LSPro menerbitkan Sertifikat SNI. Setiap Sertifikat SNI hanya berlaku untuk satu lokasi produksi dan mencantumkan identitas perusahaan, alamat pabrik, standar acuan, serta tipe atau varian produk yang disertifikasi.",
          "Peraturan juga mengatur ketentuan kerja sama merek dan maklun, di mana pihak penerima kerja sama atau penerima maklun wajib telah memiliki Sertifikat SNI yang masih berlaku untuk lingkup yang sesuai. Bagi produsen di luar negeri, pengajuan permohonan wajib melalui Perwakilan Resmi atau Perwakilan Perusahaan yang berkedudukan secara sah di wilayah hukum Indonesia.",
          "Berdasarkan Sertifikat SNI yang diterbitkan LSPro, pelaku usaha wajib memperoleh Surat Persetujuan Penggunaan Tanda SNI (SPPT SNI) dari pejabat berwenang di Kementerian Perindustrian melalui SIINas sebelum membubuhkan Tanda SNI pada produk atau kemasan. Pembubuhan Tanda SNI harus disertai kode atau informasi penandaan yang mudah dibaca dan tidak mudah hilang sesuai tata cara penggunaan tanda SNI yang ditetapkan dalam peraturan.",
          "Pengawasan pelaksanaan pemberlakuan SNI wajib dilakukan oleh Petugas Pengawas Standar Industri (PPSI) baik di fasilitas produksi maupun di peredaran pasar. Pelanggaran terhadap ketentuan pemberlakuan wajib atau ketidaksesuaian hasil pengawasan dapat dikenai sanksi administratif termasuk pembekuan atau pencabutan Sertifikat SNI dan pencabutan SPPT SNI berdasarkan rekomendasi Kepala Badan."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Definition and Mandatory SNI Enforcement for Compartmented Stainless Steel Food Containers (Food Tray)",
        "paragraphs": [
          "Under Ministry of Industry Regulation No. 1 of 2026 on Mandatory Enforcement of SNI for Compartmented Stainless Steel Food Containers, Compartmented Stainless Steel Food Containers are tray-shaped containers having two or more compartments made of stainless steel grades 304, 304 H, 304 L, 310 S, 316, and 316 L in rectangular, round, oval, or square forms (with or without lids) for holding food.",
          "This regulation enforces SNI 9369:2025 Compartmented stainless steel containers for food mandatorily to safeguard human health and safety, preserve environmental functions, strengthen national industrial competitiveness, and foster fair business competition."
        ]
      },
      {
        "heading": "Product Scope, HS Codes, and Exemptions",
        "paragraphs": [
          "Mandatory enforcement of SNI 9369:2025 Compartmented stainless steel containers for food covers Compartmented Stainless Steel Food Containers (Food Tray) from both domestic production and imports marketed in Indonesia under Tariff Post/Harmonized System Codes Ex. 7323.93.10 and Ex. 7323.93.90. This regulation applies to compartmented containers produced domestically or imported and marketed in Indonesia.",
          "The regulation also specifies limited exemptions, including samples for research and development within stipulated quantity limits, test samples for obtaining an SNI Certificate, distinct products governed by separate standards, and personal passenger goods pursuant to statutory regulations."
        ]
      },
      {
        "heading": "Certification System and Applicant Requirements",
        "paragraphs": [
          "Compliance with mandatory SNI is demonstrated through conformity assessment by a Product Certification Body (LSPro) accredited by KAN for SNI 9369:2025 Compartmented stainless steel containers for food and appointed by the Minister of Industry. Conformity assessment is conducted by KAN-accredited LSPro for SNI 9369:2025, covering SNI ISO 9001:2015 quality management audit and sample testing.",
          "When submitting an application via the National Industrial Information System (SIINas), domestic industrial companies and overseas manufacturers (through an Official Representative in Indonesia) must fulfill the following core requirements:"
        ],
        "bullets": [
          "Complete the electronic application via SIINas and select the applicable SNI and appointed LSPro.",
          "Submit corporate deed of establishment, industrial business license matching the required KBLI code, and trademark ownership evidence from DJKI (or brand cooperation/OEM agreements where applicable).",
          "Implement SNI ISO 9001:2015 quality management system (or other recognized management standards specified in the regulation).",
          "Submit stainless steel grade specifications (304/304H/304L/310S/316/316L), container shapes/dimensions, and legal/trademark documents via SIINas."
        ]
      },
      {
        "heading": "SNI Certificate, SPPT SNI, Marking, and Supervision",
        "paragraphs": [
          "Following selection, determination (production process/management system audit and sample testing), independent review, and certification decision, LSPro issues an SNI Certificate covering one production site and specifying company identity, factory address, reference standard, and certified product types or variants.",
          "The regulation also governs brand cooperation and toll manufacturing (maklun), requiring the contracted manufacturer to hold a valid SNI Certificate for the relevant scope. Overseas manufacturers must apply through a legally established Official Representative or Company Representative in Indonesia.",
          "Based on the SNI Certificate, the business entity must obtain an SNI Mark Usage Approval Letter (SPPT SNI) from the authorized Ministry of Industry official via SIINas before affixing the SNI mark onto products or packaging. Post-market supervision is carried out by Industrial Standards Supervisory Officers (PPSI), and violations may result in revocation of the SNI Certificate and SPPT SNI upon recommendation of the Head of Agency."
        ]
      }
    ]
  }
];

export function getProductArticleBySlug(slug) {
  return PRODUCT_ARTICLES.find((item) => item.slug === slug);
}
