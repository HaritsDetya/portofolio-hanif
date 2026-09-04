export const personalInfo = {
  name: "Muhamad Hanif Rahman Aziz",
  shortName: "Hanif Aziz",
  role: "Electrical Power System & Renewable Energy Engineer",
  tagline: "Power Systems • Proteksi & Gardu Induk 150 kV • Distribusi & Optimasi PSO • Integrasi EBT (PLTS & BESS)",
  institution: "Universitas Gadjah Mada (UGM)",
  major: "Sarjana Terapan (S.Tr.T.) Teknologi Rekayasa Elektro",
  status: "Lulusan Sarjana Terapan UGM • Telah Yudisium",
  gpa: "3.77 / 4.00",
  location: "Jetis, Bantul, D.I. Yogyakarta, Indonesia",
  email: "muhamadhanifrahmanaziz@mail.ugm.ac.id",
  secondaryEmail: "rahmanhanif222@gmail.com",
  phone: "+62 896-0773-2340",
  whatsappUrl: "https://wa.me/6289607732340?text=Halo%20Hanif,%20saya%20tertarik%20dengan%20profil%20dan%20portofolio%20teknik%20elektro%20Anda.",
  linkedin: "https://www.linkedin.com/in/muhamad-hanif-rahman-aziz-91306a265/",
  resumePdf: "/Muhamad-Hanif-Rahman-Aziz-Resume.pdf",
  profileImage: "/profile.jpg",
  aboutBio: `Sarjana Terapan Teknologi Rekayasa Elektro dari Universitas Gadjah Mada (UGM) dengan rekam jejak praktis yang kuat di bidang sistem tenaga listrik, proteksi gardu induk 150 kV, dan perencanaan sistem distribusi 20 kV. Berhasil menyelesaikan penelitian skripsi mengenai rekonfigurasi jaringan distribusi berbasis Particle Swarm Optimization (PSO) pada GI Sragen. Berpengalaman dalam perencanaan proyek PLTS 242 desa untuk PT PLN Enjiniring, magang di BUMN energi terkemuka (PT PLN UID Jateng & DIY, PT PLN ULTG Surakarta, PT Pertamina Geothermal Energy Kamojang), asisten praktikum laboratorium elektro UGM, serta aktif dalam pengabdian masyarakat (KKN-PPM dan inspeksi instalasi PUIL). Mahir menggunakan DIgSILENT PowerFactory, ETAP, PVsyst, HOMER Pro, Python (Pandapower), AutoCAD, dan DIALux.`
};

export const quickStats = [
  { label: "Indeks Prestasi Kumulatif (IPK)", value: "3.77", suffix: "/4.00", desc: "Telah Lulus & Yudisium UGM" },
  { label: "Perencanaan PLTS Desa", value: "242", suffix: " Desa", desc: "PT PLN Enjiniring x Castle Rock" },
  { label: "Pengalaman Magang BUMN", value: "3", suffix: "+ Unit", desc: "PLN UID, PLN ULTG & Pertamina PGE" },
  { label: "Lab Asdos & Pengabdian", value: "5", suffix: "+ Program", desc: "Lab DTEDI, KKN-PPM & Edukasi PUIL" }
];

export const featuredProjects = [
  {
    id: "plts-desa-242",
    title: "Perencanaan Desain Elektrikal & Simulasi PVsyst PLTS 242 Desa",
    subtitle: "Studi Kelayakan Teknis (Feasibility Study) Elektrifikasi Desa Berkelanjutan",
    role: "Electrical Engineering / PV System Design",
    period: "Agu 2026 – Nov 2026",
    statusBadge: "Proyek Terkini (Aug - Nov 2026)",
    client: "PT PLN Enjiniring",
    vendor: "Castle Rock",
    location: "242 Lokasi Desa di Indonesia",
    summary: "Terlibat dalam tim engineering Castle Rock pada proyek perencanaan PLTS untuk 242 lokasi desa milik PT PLN Enjiniring. Bertanggung jawab penuh pada electrical design menggunakan AutoCAD dan simulasi performa sistem PLTS menggunakan PVsyst sebagai bagian fundamental dari penyusunan dokumen Feasibility Study (FS).",
    metrics: [
      { label: "Cakupan Wilayah", value: "242 Lokasi", desc: "Desa elektrifikasi nasional" },
      { label: "Pemilik Proyek", value: "PT PLN Enjiniring", desc: "BUMN Ketenagalistrikan" },
      { label: "Konsultan Rekayasa", value: "Castle Rock", desc: "Tim Engineering Utama" },
      { label: "Dokumen Rekayasa", value: "Feasibility Study", desc: "Desain & Simulasi Kinerja" }
    ],
    keyPoints: [
      "Menyusun Single Line Diagram (SLD), sistem pembumian (grounding), sistem proteksi petir (lightning protection), dan detailed electrical drawing instalasi menggunakan AutoCAD.",
      "Melakukan pemodelan dan simulasi performa energi pembangkit PLTS menggunakan PVsyst dengan memperhitungkan profil beban harian/musiman, Global Horizontal Irradiance (GHI), konfigurasi modul surya, inverter, dan Battery Energy Storage System (BESS).",
      "Menyesuaikan konfigurasi dan spesifikasi sistem PLTS secara presisi berdasarkan karakteristik geografi, luas lahan, dan kebutuhan beban spesifik pada masing-masing 242 lokasi desa.",
      "Menyajikan analisis teknis komprehensif untuk mendukung pengambilan keputusan investasi dan implementasi energi terbarukan di daerah 3T."
    ],
    tools: ["PVsyst", "AutoCAD", "Single Line Diagram (SLD)", "Solar PV Design", "BESS Sizing", "Lightning & Grounding", "Feasibility Study (FS)"]
  }
];

export const capstoneProject = {
  title: "Rekonfigurasi Jaringan Menggunakan Metode Particle Swarm Optimization untuk Meningkatkan Keandalan Sistem Distribusi pada GI Sragen",
  shortTitle: "Optimasi Jaringan Distribusi GI Sragen (PSO)",
  category: "Skripsi / Capstone Final Project",
  institution: "Departemen Teknik Elektro dan Informatika, Sekolah Vokasi UGM",
  focus: "Power System Optimization • Network Reconfiguration • Reliability • N-1 Contingency • Particle Swarm Optimization",
  summary: "Penelitian komprehensif untuk mengatasi masalah overload dan voltage drop pada Penyulang SRN06 dan SRN16 GI Sragen melalui pembangunan penyulang baru SRN18 serta penempatan sakelar pemisah (NC) dan penghubung (NO) secara optimal menggunakan algoritma 2-Stage PSO.",
  
  existingProblems: [
    {
      metric: "325.3 A & 318.4 A",
      label: "Arus Puncak Penyulang SRN06 & SRN16",
      desc: "Melebihi batas aman operasional 250 A (15 penghantar teridentifikasi mengalami overload)."
    },
    {
      metric: "0.869 pu (17.38 kV)",
      label: "Drop Tegangan Kritis",
      desc: "Tegangan ujung penyulang SRN16 turun di bawah batas regulasi minimum SPLN T6.001:2013 (≥ 0.90 pu)."
    },
    {
      metric: "915.77 kW",
      label: "Total Rugi Daya Eksisting",
      desc: "Rugi-rugi daya jaringan penyaluran tinggi karena panjang saluran (SRN06: 56.52 km, SRN16: 59.92 km)."
    },
    {
      metric: "0% Manuver Optimal",
      label: "Ketiadaan Cadangan Backup",
      desc: "Kondisi eksisting tidak memungkinkan saling backup saat gangguan trafo karena pembebanan mencapai batas trip PMT."
    }
  ],

  optimizationStages: [
    {
      stage: "Tahap 1: Pemindahan Beban & Sizing Penyulang Baru (SRN18)",
      algorithm: "PSO Tahap 1 (Aliran Daya Newton-Raphson)",
      keyFindings: [
        "Skenario 2 (acuan SRN16) terpilih sebagai konfigurasi terbaik dengan nilai Fitness 0.9235.",
        "Pemindahan beban optimal: 59.31% beban SRN06 dan 90.00% beban SRN16 dialihkan ke penyulang baru SRN18.",
        "Arus maksimum sistem terpangkas dari 325.3 A menjadi 249.9 A (turun 23.18%), sukses berada di bawah batas aman operasional 250 A.",
        "Drop tegangan kritis diperbaiki dari 0.869 pu menjadi 0.9026 pu (meningkat 3.87%), telah memenuhi batas SPLN T6.001:2013 (≥ 0.90 pu)."
      ]
    },
    {
      stage: "Tahap 2: Penempatan Sakelar Seksi (NC) & Sakelar Penghubung (NO)",
      algorithm: "PSO Tahap 2 (Reliability Index EENS Optimization)",
      keyFindings: [
        "Optimalisasi penempatan 4 Sakelar NO (Tie Switch) dan 7 Sakelar NC (Sectionalizing Switch) pada titik-titik strategis.",
        "Tie switch memfasilitasi manuver interkoneksi cadangan antarpenyulang SRN06, SRN16, dan SRN18.",
        "Penerapan skema load-shedding dinamis jika simulasi manuver melanggar batas operasional tegangan atau arus."
      ]
    }
  ],

  resultsComparison: [
    {
      metric: "Arus Maksimum Penghantar",
      before: "325.3 A (Overload)",
      after: "249.9 A (Aman)",
      improvement: "Turun 23.18%",
      standard: "Batas Normal Aman ≤ 250 A",
      status: "PASS"
    },
    {
      metric: "Tegangan Ujung Terendah (Vmin)",
      before: "0.8690 pu (17.38 kV)",
      after: "0.9026 pu (18.05 kV)",
      improvement: "+3.87% (+0.67 kV)",
      standard: "SPLN T6.001:2013 (≥ 0.90 pu)",
      status: "PASS"
    },
    {
      metric: "Total Rugi-Rugi Daya (Power Loss)",
      before: "915.77 kW",
      after: "643.88 kW",
      improvement: "Turun 29.69%",
      standard: "Efisiensi Penyaluran Maksimal",
      status: "PASS"
    },
    {
      metric: "Kemampuan Manuver Kontingensi N-1",
      before: "Tidak Mampu Backup",
      after: "Mampu Manuver 3 Arah",
      improvement: "Saling Backup Terjamin",
      standard: "Standar Keandalan Sistem N-1",
      status: "PASS"
    }
  ],

  contingencyResults: [
    {
      scenario: "Kontingensi Trafo 1 (Terhubung SRN06)",
      survivedLoad: "0.70 MW",
      shedLoad: "6.16 MW",
      energySupplied: "134.53 MWh",
      ens: "1,182.42 MWh",
      eens: "17.97 MWh/tahun"
    },
    {
      scenario: "Kontingensi Trafo 2 (Terhubung SRN16)",
      survivedLoad: "3.49 MW",
      shedLoad: "2.63 MW",
      energySupplied: "669.63 MWh (Tertinggi)",
      ens: "504.74 MWh",
      eens: "7.67 MWh/tahun"
    },
    {
      scenario: "Kontingensi Trafo 3 (Terhubung SRN18)",
      survivedLoad: "3.31 MW",
      shedLoad: "0.33 MW",
      energySupplied: "635.39 MWh",
      ens: "63.77 MWh (Terendah)",
      eens: "0.97 MWh/tahun (Performa Terbaik)"
    }
  ],

  toolsUsed: ["Python", "Pandapower", "DIgSILENT PowerFactory", "ETAP", "Microsoft Excel"]
};

export const specializations = [
  {
    id: "power-systems",
    title: "Perencanaan Distribusi 20 kV & Rekonfigurasi PSO",
    badge: "Power Distribution & AI",
    icon: "Network",
    color: "from-blue-500/20 to-cyan-500/20 text-cyan-400 border-cyan-500/30",
    description: "Analisis aliran daya (Newton-Raphson), optimasi rekonfigurasi jaringan berbasis Particle Swarm Optimization (PSO), perbaikan drop tegangan sesuai SPLN, dan evaluasi kontingensi N-1.",
    technologies: ["DIgSILENT PowerFactory", "ETAP", "Pandapower (Python)", "Particle Swarm Optimization (PSO)", "SPLN T6.001:2013"]
  },
  {
    id: "protection-high-voltage",
    title: "Proteksi & Pemeliharaan Gardu Induk 150 kV",
    badge: "Protection & Substation",
    icon: "ShieldAlert",
    color: "from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30",
    description: "Evaluasi koordinasi relai arus lebih (OCR/OUVR/SEPAM) berdasarkan IEEE Std 242 (CTI 0.2–0.4s), optimasi pentanahan (PUIL 2000 ≤ 5 Ω), dan Condition-Based Maintenance (CBM) peralatan tegangan tinggi.",
    technologies: ["IEEE Std 242", "PUIL 2000", "Relay Coordination", "Partial Discharge", "Thermography", "CBM 150 kV"]
  },
  {
    id: "renewable-energy",
    title: "Integrasi Energi Terbarukan, PVsyst & BESS",
    badge: "Clean Energy & Storage",
    icon: "Zap",
    color: "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30",
    description: "Perencanaan PLTS skala desa untuk 242 lokasi menggunakan PVsyst & AutoCAD, kajian integrasi PLTS (455 kWp) dan BESS (1.823 MWh) di Karimunjawa, serta studi pembangkit Geothermal.",
    technologies: ["PVsyst", "AutoCAD", "HOMER Pro", "PLTS 242 Desa", "BESS Modeling", "Geothermal Kamojang"]
  }
];

export const experiences = [
  {
    id: "pln-uid",
    category: "industry",
    role: "Electrical Distribution Planning Intern",
    company: "PT PLN (Persero) Unit Induk Distribusi Jawa Tengah dan D.I. Yogyakarta (UID Jateng & DIY)",
    location: "Semarang, Jawa Tengah",
    period: "Sep 2025 - Des 2025",
    type: "Magang Industri BUMN",
    logoColor: "bg-blue-500/10 text-blue-700 border-blue-500/30",
    summary: "Berfokus pada perencanaan sistem distribusi ketenagalistrikan, analisis stabilitas jaringan, dan studi integrasi EBT di wilayah Jawa Tengah dan DIY.",
    highlights: [
      "Melaksanakan perencanaan sistem distribusi, analisis aliran daya, dan studi keseimbangan kapasitas menggunakan DIgSILENT PowerFactory untuk pengembangan jaringan listrik Jateng & DIY.",
      "Menyusun kajian teknis integrasi Pembangkit Listrik Tenaga Surya (PLTS) berkapasitas 455 kWp dan Battery Energy Storage System (BESS) berkapasitas 1,823 MWh pada sistem kelistrikan Karimunjawa guna memaksimalkan penetrasi energi bersih.",
      "Melakukan evaluasi keseimbangan kapasitas gardu induk dan simulasi skenario alih beban (load transfer) untuk menjamin keandalan sistem pada kondisi kontingensi (N-1 contingency).",
      "Menyusun laporan teknis komprehensif dan rekomendasi rekayasa sebagai landasan investasi dan ekspansi infrastruktur kelistrikan PLN."
    ],
    tools: ["DIgSILENT PowerFactory", "ETAP", "HOMER Pro", "Python", "Power Flow Study", "BESS Sizing"],
    photos: [
      { src: "/gallery/MAGANG/UID/WhatsApp Image 2026-09-03 at 20.57.40.jpeg", caption: "Kunjungan Lapangan & Observasi PLN UID Jateng & DIY" },
      { src: "/gallery/MAGANG/UID/WhatsApp Image 2026-09-03 at 21.00.19.jpeg", caption: "Tim Mahasiswa Magang PLN UID Jateng & DIY" },
      { src: "/gallery/MAGANG/UID/1.jpeg", caption: "Studi dan Analisis Sistem Kelistrikan Distribusi" },
      { src: "/gallery/MAGANG/UID/WhatsApp Image 2026-09-03 at 20.57.41.jpeg", caption: "Diskusi Teknis Perencanaan Jaringan Tenaga Listrik" },
      { src: "/gallery/MAGANG/UID/2.jpeg", caption: "Dokumentasi Lapangan Fasilitas Distribusi PLN" },
      { src: "/gallery/MAGANG/UID/3.jpeg", caption: "Kajian Keseimbangan Kapasitas & Alih Beban" },
      { src: "/gallery/MAGANG/UID/WhatsApp Image 2026-09-03 at 20.59.26.jpeg", caption: "Observasi Infrastruktur Jaringan Regional" },
      { src: "/gallery/MAGANG/UID/WhatsApp Image 2026-09-03 at 21.00.18.jpeg", caption: "Kegiatan Teknis Divisi Perencanaan Sistem Distribusi" }
    ]
  },
  {
    id: "pln-ultg",
    category: "industry",
    role: "Electrical Engineering Intern",
    company: "PT PLN (Persero) Unit Layanan Transmisi dan Gardu Induk (ULTG) Surakarta",
    location: "Surakarta, Jawa Tengah",
    period: "Sep 2024 - Des 2024",
    type: "Magang Industri BUMN",
    logoColor: "bg-cyan-500/10 text-cyan-800 border-cyan-500/30",
    summary: "Bertanggung jawab dalam pemeliharaan preventif/prediktif (CBM), pengujian relai proteksi, dan optimasi sistem pentanahan gardu induk 150 kV.",
    highlights: [
      "Melakukan pengukuran tahanan pentanahan (grounding resistance) pada menara transmisi & gardu induk 150 kV, serta merancang penambahan elektroda paralel hingga nilai tahanan berhasil memenuhi standar PUIL 2000 (≤ 5 Ω).",
      "Terlibat langsung dalam pelaksanaan Condition-Based Maintenance (CBM) peralatan tegangan tinggi 150 kV meliputi uji termografi inframerah, pengukuran partial discharge (PD), dan pengambilan sampel minyak trafo.",
      "Melakukan konfigurasi, inspeksi berkala, serta uji fungsi (functional testing) relai proteksi transmisi dan gardu induk untuk memastikan koordinasi tripping bekerja presisi."
    ],
    tools: ["High Voltage 150 kV", "Relay Testing", "CBM", "Grounding PUIL 2000", "Thermography", "Partial Discharge"],
    photos: [
      { src: "/gallery/MAGANG/ULTG/GI.jpeg", caption: "Observasi Switchyard Gardu Induk 150 kV" },
      { src: "/gallery/MAGANG/ULTG/GI 1.jpeg", caption: "Infrastruktur Trafo Tenaga & Bay Gardu Induk" },
      { src: "/gallery/MAGANG/ULTG/Foto bareng.jpeg", caption: "Foto Bersama Tim Pemeliharaan PLN ULTG Surakarta" },
      { src: "/gallery/MAGANG/ULTG/WhatsApp Image 2026-09-04 at 11.27.01.jpeg", caption: "Inspeksi Teknis Pemeliharaan Peralatan Tegangan Tinggi" },
      { src: "/gallery/MAGANG/ULTG/WhatsApp Image 2026-09-04 at 11.27.27.jpeg", caption: "Pengujian Relai Proteksi & Sistem Pentanahan Gardu Induk" }
    ]
  },
  {
    id: "pertamina-pge",
    category: "industry",
    role: "Electrical Engineering Intern",
    company: "PT Pertamina Geothermal Energy Tbk – Area Kamojang Bandung",
    location: "Garut, Jawa Barat",
    period: "Jul 2024 - Agu 2024",
    type: "Magang Industri BUMN",
    logoColor: "bg-emerald-500/10 text-emerald-800 border-emerald-500/30",
    summary: "Mengevaluasi skema proteksi kelistrikan pada salah satu pembangkit listrik tenaga panas bumi terbesar di Indonesia.",
    highlights: [
      "Melakukan evaluasi dan kurva koordinasi relai arus lebih (Overcurrent Relay / OCR) pada sistem distribusi tenaga listrik berdasarkan standar internasional IEEE Std 242.",
      "Mengoptimalkan Coordination Time Interval (CTI) pada rentang ideal 0,2–0,4 detik guna meningkatkan selektivitas dan mencegah terjadinya nuisance tripping.",
      "Menyusun dokumentasi teknis dan laporan evaluasi rekayasa pemeliharaan sistem proteksi pembangkit secara terstruktur."
    ],
    tools: ["IEEE Std 242", "Overcurrent Relay (OCR)", "CTI Coordination", "Geothermal Power Plant", "Technical Reporting"],
    photos: [
      { src: "/gallery/MAGANG/PERTAMINA/2016_0114_07235300.jpg", caption: "Fasilitas Pembangkit Geothermal PGE Kamojang" },
      { src: "/gallery/MAGANG/PERTAMINA/2016_0114_07251100.jpg", caption: "Observasi Lapangan Sistem Pipa & Turbin Geothermal" },
      { src: "/gallery/MAGANG/PERTAMINA/2016_0114_07364100.jpg", caption: "Kunjungan Fasilitas Produksi Energi Bersih Panas Bumi" },
      { src: "/gallery/MAGANG/PERTAMINA/2016_0114_07471500.jpg", caption: "Kajian Teknis Koordinasi Relai Proteksi Pembangkit" },
      { src: "/gallery/MAGANG/PERTAMINA/2016_0114_08002600.jpg", caption: "Dokumentasi Kegiatan Magang di Area Kamojang" }
    ]
  },
  {
    id: "pengabdian-dtedi",
    category: "community",
    role: "Tim Edukasi & Inspeksi Keselamatan Kelistrikan PUIL 2011",
    company: "Departemen Teknik Elektro dan Informatika (DTEDI), Sekolah Vokasi UGM",
    location: "Yogyakarta",
    period: "7 & 12 Agustus 2026",
    type: "Pengabdian Masyarakat",
    logoColor: "bg-amber-500/10 text-amber-800 border-amber-500/30",
    summary: "Program pengabdian masyarakat DTEDI UGM untuk edukasi keselamatan kelistrikan dan audit inspeksi instalasi gedung publik sesuai standar PUIL 2011.",
    highlights: [
      "Tergabung dalam tim pengabdian DTEDI Sekolah Vokasi UGM untuk program edukasi keselamatan ketenagalistrikan dan inspeksi instalasi berstandar PUIL 2011.",
      "Melaksanakan audit inspeksi teknis menyeluruh terhadap kelayakan instalasi listrik pada dua gedung fasilitas umum guna memitigasi bahaya kebakaran dan sentuh langsung/tak langsung.",
      "Memberikan pelatihan interaktif kepada 25 peserta pengelola fasilitas publik mengenai manajemen beban, pembumian aman, dan pencegahan korsleting listrik."
    ],
    tools: ["PUIL 2011", "Inspeksi Instalasi", "Keselamatan Kelistrikan (K3)", "Edukasi Komunitas"],
    photos: [
      { src: "/gallery/PENGABDIAN/20260807_104157.jpg", caption: "Inspeksi Teknis Instalasi Listrik Gedung Fasilitas Umum" },
      { src: "/gallery/PENGABDIAN/20260807_111023.jpg", caption: "Pemeriksaan Panel Distribusi & Pembumian PUIL 2011" },
      { src: "/gallery/PENGABDIAN/WhatsApp Image 2026-09-04 at 17.43.03.jpeg", caption: "Pelaksanaan Edukasi Keselamatan Bersama Pengelola Fasilitas" }
    ]
  },
  {
    id: "kkn-kayugerit",
    category: "community",
    role: "Koordinator Program Kelistrikan & Teknologi KKN-PPM UGM",
    company: "Universitas Gadjah Mada (Direktorat Pengabdian kepada Masyarakat)",
    location: "Sub Unit Kayugerit, Patuk, Gunung Kidul, D.I. Yogyakarta",
    period: "Jun 2025 - Agu 2025",
    type: "Pengabdian Masyarakat (KKN-PPM)",
    logoColor: "bg-teal-500/10 text-teal-800 border-teal-500/30",
    summary: "Program KKN-PPM UGM Periode 2-2025 berfokus pada program individu bidang kelistrikan untuk efisiensi energi kawasan BUMKal dan fasilitas desa.",
    highlights: [
      "Merancang dan memasang instalasi sistem lampu otomatis untuk penerangan kawasan usaha BUMKal guna menekan konsumsi energi listrik pedesaan.",
      "Mengimplementasikan sistem penerangan otomatis berbasis sensor LDR (Light Dependent Resistor) untuk Tugu Garuda Kalurahan Terbah.",
      "Membuka program servis barang elektronik gratis bagi warga dan perawatan fasilitas kelistrikan kantor kalurahan.",
      "Menyusun pemetaan teknis dan infografis potensi wilayah desa serta potensi usaha BUMKal.",
      "Berpartisipasi aktif dalam kegiatan sosial dan keagamaan bersama masyarakat Kalurahan Terbah."
    ],
    tools: ["Sensor LDR", "Otomasi Penerangan", "Servis Elektronika", "Elektrifikasi Desa", "Pemberdayaan Masyarakat"],
    photos: [
      { src: "/gallery/PENGABDIAN/WhatsApp Image 2026-09-04 at 17.43.03.jpeg", caption: "Implementasi Program Kelistrikan & Pemberdayaan Masyarakat" },
      { src: "/gallery/PENGABDIAN/20260807_104157.jpg", caption: "Pemasangan Instalasi Otomasi Penerangan Desa" },
      { src: "/gallery/PENGABDIAN/20260807_111023.jpg", caption: "Pemeriksaan dan Perawatan Kelistrikan Fasilitas Kalurahan" }
    ]
  },
  {
    id: "asdos-proteksi",
    category: "academic",
    role: "Asisten Praktikum Proteksi Sistem Tenaga Listrik",
    company: "Departemen Teknik Elektro dan Informatika, Sekolah Vokasi UGM",
    location: "Yogyakarta",
    period: "Feb 2026 – Jun 2026 & Feb 2025 – Jun 2025",
    type: "Asisten Lab Akademik",
    logoColor: "bg-purple-500/10 text-purple-800 border-purple-500/30",
    summary: "Membimbing mahasiswa dalam pemodelan proteksi sistem tenaga menggunakan software ETAP dan pengoperasian modul relai fisik.",
    highlights: [
      "Membimbing praktikum koordinasi dan pengujian sistem proteksi kelistrikan selama 2 periode tahun akademik berturut-turut.",
      "Mendampingi mahasiswa dalam simulasi dan setting relai proteksi industri (OCR, OUVR, dan relai digital Schneider SEPAM) menggunakan ETAP.",
      "Mempersiapkan modul praktikum, pengujian injeksi arus sekunder, serta evaluasi laporan teknis bersama dosen pengampu."
    ],
    tools: ["ETAP", "Schneider SEPAM", "OCR / OUVR", "Relay Coordination", "Lab Instruction"],
    photos: [
      { src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.30.14.jpeg", caption: "Pendampingan Mahasiswa Praktikum Lab Proteksi Sistem Tenaga" },
      { src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.30.15.jpeg", caption: "Bimbingan Setting & Pengujian Relai Proteksi Digital" },
      { src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.32.18.jpeg", caption: "Praktikum Laboratorium Teknik Elektro & Informatika UGM" },
      { src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.34.50.jpeg", caption: "Pengujian Karakteristik Kurva Tripping Relai Proteksi" },
      { src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.34.501.jpeg", caption: "Dokumentasi Tim Asisten Praktikum Laboratorium Elektro UGM" }
    ]
  },
  {
    id: "asdos-instalasi",
    category: "academic",
    role: "Asisten Praktikum Teknik Instalasi Listrik Penerangan",
    company: "Departemen Teknik Elektro dan Informatika, Sekolah Vokasi UGM",
    location: "Yogyakarta",
    period: "Feb 2026 - Jun 2026",
    type: "Asisten Lab Akademik",
    logoColor: "bg-indigo-500/10 text-indigo-800 border-indigo-500/30",
    summary: "Membimbing perancangan instalasi kelistrikan gedung, simulasi pencahayaan DIALux, dan rangkaian kendali otomatis.",
    highlights: [
      "Membimbing perancangan wiring diagram dan instalasi berbasis hardware (rangkaian ATS, sensor LDR, Timer TDR, saklar hotel, dan seri-paralel).",
      "Melakukan pelatihan simulasi kuat pencahayaan (lux level) ruangan sesuai standar SNI menggunakan software DIALux.",
      "Memastikan kepatuhan standar K3 laboratorium selama praktikum berlangsung."
    ],
    tools: ["DIALux", "Wiring Diagram", "Automatic Transfer Switch (ATS)", "Lighting Design", "SNI Standards"],
    photos: [
      { src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.32.18.jpeg", caption: "Instruksi Pembuatan Wiring Diagram Instalasi Penerangan" },
      { src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.30.14.jpeg", caption: "Pengujian Rangkaian ATS & Sensor Otomasi di Meja Praktikum" }
    ]
  },
  {
    id: "asdos-mesin",
    category: "academic",
    role: "Asisten Praktikum Mesin Listrik I",
    company: "Departemen Teknik Elektro dan Informatika, Sekolah Vokasi UGM",
    location: "Yogyakarta",
    period: "Feb 2024 - Jun 2024",
    type: "Asisten Lab Akademik",
    logoColor: "bg-emerald-500/10 text-emerald-800 border-emerald-500/30",
    summary: "Mengawasi pengoperasian dan pengujian karakteristik performa motor serta generator AC/DC.",
    highlights: [
      "Membimbing mahasiswa dalam prosedur start-up, pengujian karakteristik beban nol (no-load test), dan uji berbeban pada mesin-mesin listrik.",
      "Membantu mahasiswa menganalisis efisiensi, torsi, dan karakteristik regulasi tegangan motor/generator.",
      "Memelihara kesiapan operasional instrumen ukur daya dan mesin laboratorium."
    ],
    tools: ["AC/DC Electrical Machines", "Motor-Generator Testing", "Power Measurements", "Laboratory Safety"],
    photos: [
      { src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.34.50.jpeg", caption: "Pengujian Mesin Listrik & Pengukuran Daya Dinamis" },
      { src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.34.501.jpeg", caption: "Monitoring Karakteristik Motor-Generator AC/DC" }
    ]
  }
];

export const skillCategories = [
  {
    title: "Power Systems, Simulation & AI Optimization",
    icon: "Activity",
    description: "Software analisis aliran daya, hubung singkat, proteksi, simulasi EBT, dan algoritma optimasi.",
    skills: [
      { name: "DIgSILENT PowerFactory", level: "Expert", tags: ["Power Flow", "Contingency", "BESS Study"] },
      { name: "ETAP", level: "Advanced", tags: ["Relay Coordination", "Short Circuit", "Protection"] },
      { name: "PVsyst", level: "Expert", tags: ["Solar PV Planning", "242 PLTS Desa", "Rural Electrification"] },
      { name: "HOMER Pro", level: "Advanced", tags: ["Hybrid Microgrid", "Renewable Optimization"] },
      { name: "Pandapower (Python)", level: "Advanced", tags: ["Network Modeling", "Automated Load Flow"] },
      { name: "DIALux", level: "Advanced", tags: ["Lighting Design", "Lux Simulation"] }
    ]
  },
  {
    title: "Engineering Hardware, CAD & Control",
    icon: "Cpu",
    description: "Perancangan teknis, wiring diagram, PLC automation, dan pengujian peralatan gardu induk.",
    skills: [
      { name: "AutoCAD & Autodesk Inventor", level: "Expert", tags: ["Single Line Diagram (SLD)", "Electrical Drawing", "3D CAD"] },
      { name: "CX-Programmer (Omron PLC)", level: "Intermediate", tags: ["Ladder Diagram", "Industrial Automation"] },
      { name: "Eagle & KiCad", level: "Intermediate", tags: ["PCB Design", "Schematics"] },
      { name: "Arduino IDE & Embedded", level: "Advanced", tags: ["Microcontroller", "Sensors", "IoT"] },
      { name: "Relay Testing (SEPAM, OCR, OUVR)", level: "Advanced", tags: ["Secondary Injection", "Tripping Logic"] }
    ]
  },
  {
    title: "Programming, Optimization & Analytics",
    icon: "Code",
    description: "Algoritma metaheuristik PSO, otomasi komputasi rekayasa, dan pemodelan matematis.",
    skills: [
      { name: "Python", level: "Advanced", tags: ["Particle Swarm Optimization (PSO)", "Data Analysis", "Automation"] },
      { name: "MATLAB", level: "Advanced", tags: ["Simulink", "Matrix Computation", "Control Systems"] },
      { name: "Microsoft Excel", level: "Expert", tags: ["Technical Calculations", "Data Modeling", "Macros"] }
    ]
  },
  {
    title: "Design & Productivity",
    icon: "Layers",
    description: "Penyusunan laporan teknis standar industri, visualisasi data, dan desain presentasi.",
    skills: [
      { name: "Microsoft Office Suite", level: "Expert", tags: ["Technical Reporting", "Presentations"] },
      { name: "Figma", level: "Intermediate", tags: ["UI/UX Mockups", "Presentation Layout"] },
      { name: "Canva", level: "Advanced", tags: ["Visual Documentation", "Infographics"] }
    ]
  }
];

export const softSkillsList = [
  "Problem Solving & Analytical Thinking",
  "Technical Documentation & Reporting",
  "Cross-Functional Team Collaboration",
  "Project Logistics & Coordination",
  "Public Speaking & Mentoring",
  "Adaptability in High-Voltage Environments",
  "Time & Task Management"
];

export const educationList = [
  {
    degree: "Sarjana Terapan Teknik (S.Tr.T.) Teknologi Rekayasa Elektro",
    institution: "Universitas Gadjah Mada (UGM)",
    department: "Departemen Teknik Elektro dan Informatika, Sekolah Vokasi",
    location: "Sleman, D.I. Yogyakarta",
    period: "Agustus 2022 - November 2026",
    gpa: "3.77 / 4.00",
    statusText: "Telah Menyelesaikan Seluruh Studi & Yudisium",
    description: "Berfokus mendalam pada sistem tenaga listrik, proteksi ketenagalistrikan, sistem distribusi, integrasi energi baru terbarukan (EBT), serta optimasi sistem tenaga melalui penelitian skripsi di GI Sragen.",
    courses: [
      "Analisis Sistem Tenaga",
      "Proteksi Sistem Tenaga Listrik",
      "Transmisi & Distribusi Tenaga Listrik",
      "Pembangkitan Energi Listrik & EBT",
      "Mesin-Mesin Listrik",
      "Teknik Tegangan Tinggi",
      "Instalasi Tenaga & Penerangan",
      "Otomasi Industri & PLC"
    ]
  }
];

export const organizations = [
  {
    role: "Sekretaris II",
    organization: "Himpunan Mahasiswa Teknik Elektro (HMTE) UGM",
    period: "Jan 2024 - Des 2024",
    location: "Universitas Gadjah Mada",
    highlights: [
      "Mengelola administrasi persuratan resmi organisasi, notulensi rapat pleno & harian, serta pengarsipan digital.",
      "Mengoordinasikan perizinan kegiatan dan legalitas administratif seluruh program kerja pengurus HMTE.",
      "Mengelola sistem database anggota aktif dan memfasilitasi jalur komunikasi internal maupun eksternal organisasi."
    ]
  },
  {
    role: "Koordinator Logistik – MABARIN (Program Kebersamaan Ramadan)",
    organization: "KMINTRO UGM (Keluarga Muslim Teknik Elektro & Informatika)",
    period: "Mar 2024 - Apr 2024",
    location: "Universitas Gadjah Mada",
    highlights: [
      "Merencanakan dan memimpin rantai logistik untuk program pengabdian masyarakat dan keagamaan berskala departemen.",
      "Mengelola alokasi anggaran dan pengadaan perlengkapan acara secara efisien dan tepat waktu.",
      "Mengoordinasikan tim lapangan dengan vendor penyedia kebutuhan logistik acara."
    ]
  }
];
