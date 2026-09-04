export const personalInfo = {
  name: "Muhamad Hanif Rahman Aziz",
  shortName: "Hanif Aziz",
  role: "Electrical Power System & Renewable Energy Engineer",
  tagline: "Power Systems • Proteksi & Gardu Induk 150 kV • Distribusi & Optimasi PSO • Integrasi EBT (PLTS & BESS)",
  institution: "Universitas Gadjah Mada (UGM)",
  major: "Sarjana Terapan (D4) Teknologi Rekayasa Elektro",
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
  aboutBio: `Sarjana Terapan Teknologi Rekayasa Elektro dari Universitas Gadjah Mada (UGM) dengan rekam jejak praktis yang kuat di bidang sistem tenaga listrik, proteksi gardu induk 150 kV, dan perencanaan sistem distribusi 20 kV. Berhasil menyelesaikan penelitian tugas akhir/skripsi mengenai rekonfigurasi jaringan distribusi berbasis Particle Swarm Optimization (PSO) pada GI Sragen. Berpengalaman magang di BUMN energi terkemuka (PT PLN UID Jateng & DIY, PT PLN ULTG Surakarta, dan PT Pertamina Geothermal Energy Kamojang) serta berpengalaman sebagai Asisten Praktikum Lab UGM. Mahir menggunakan DIgSILENT PowerFactory, ETAP, PVsyst, HOMER Pro, Python (Pandapower), dan DIALux.`
};

export const quickStats = [
  { label: "Indeks Prestasi Kumulatif (IPK)", value: "3.77", suffix: "/4.00", desc: "Telah Lulus & Yudisium UGM" },
  { label: "Pengalaman Magang Industri", value: "3", suffix: "+ Unit", desc: "PLN UID, PLN ULTG & Pertamina PGE" },
  { label: "Asisten Praktikum Lab", value: "3", suffix: "x Periode", desc: "Proteksi, Instalasi & Mesin Listrik" },
  { label: "Software Rekayasa Listrik", value: "14", suffix: "+ Tools", desc: "DIgSILENT, ETAP, PVsyst, Python, dll" }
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
      stage: "Tahap 1: Alokasi Beban & Pembentukan SRN18",
      method: "Newton-Raphson Load Flow + Fitness Evaluation",
      description: "Menentukan persentase peralihan beban dari SRN06 dan SRN16 ke penyulang baru SRN18. Konfigurasi dengan SRN16 sebagai acuan hulu (Skenario 2) menghasilkan fitness terbaik 0.9235.",
      details: [
        "59.31% beban penyulang SRN06 dialihkan ke SRN18.",
        "90.00% beban penyulang SRN16 dialihkan ke SRN18.",
        "Rugi daya saluran berhasil dipangkas sebesar 29.69%."
      ]
    },
    {
      stage: "Tahap 2: Penempatan Sakelar & Minimalisasi EENS",
      method: "Particle Swarm Optimization + N-1 Contingency",
      description: "Menentukan lokasi optimal 4 Sectionalizing Switch (Normally Closed / NC) dan 4 Tie Switch (Normally Open / NO) guna isolasi gangguan dan manuver otomatis.",
      details: [
        "Line-06-11, Line-06-22, Line-06-24, Line-06-27 sebagai switch pemisah (NC).",
        "Tie SW-06-1, Tie SW-16-1, Tie SW-16-2, Tie SW-16-3 sebagai switch penghubung cadangan (NO).",
        "Menerapkan dynamic load shedding apabila hasil manuver melanggar batas tegangan atau arus."
      ]
    }
  ],

  resultsComparison: [
    {
      parameter: "Arus Maksimum Sistem",
      before: "325.3 A (Overload > 250 A)",
      after: "249.9 A (Aman operasional)",
      change: "Turun 23.18%",
      status: "Memenuhi Standar Aman"
    },
    {
      parameter: "Tegangan Minimum",
      before: "0.8692 pu (17.38 kV)",
      after: "0.9026 pu (18.05 kV)",
      change: "Naik +3.87%",
      status: "Sesuai SPLN T6.001:2013 (≥ 0.90 pu)"
    },
    {
      parameter: "Rugi-Rugi Daya",
      before: "915.77 kW",
      after: "643.88 kW",
      change: "Tereduksi 29.69%",
      status: "Efisiensi Jaringan Meningkat"
    },
    {
      parameter: "Ketahanan Kontingensi N-1",
      before: "Gagal Backup Trafo",
      after: "Mampu Manuver Antarpenyulang",
      change: "Keandalan Tinggi",
      status: "ES Meningkat, ENS & EENS Terkendali"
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
    description: "Kajian teknis integrasi PLTS (455 kWp) dan BESS (1.823 MWh) pada sistem kelistrikan Karimunjawa, perencanaan PLTS elektrifikasi desa menggunakan PVsyst, serta studi pembangkit Geothermal.",
    technologies: ["PVsyst", "HOMER Pro", "PLTS Grid-Tied / Off-Grid", "BESS Modeling", "Geothermal Kamojang"]
  }
];

export const experiences = [
  {
    category: "industry",
    role: "Electrical Distribution Planning Intern",
    company: "PT PLN (Persero) Unit Induk Distribusi Jawa Tengah dan D.I. Yogyakarta (UID Jateng & DIY)",
    location: "Semarang, Jawa Tengah",
    period: "Sep 2025 - Des 2025",
    type: "Internship",
    logoColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    summary: "Berfokus pada perencanaan sistem distribusi ketenagalistrikan, analisis stabilitas jaringan, dan studi integrasi EBT di wilayah Jawa Tengah dan DIY.",
    highlights: [
      "Melaksanakan perencanaan sistem distribusi, analisis aliran daya, dan studi keseimbangan kapasitas menggunakan DIgSILENT PowerFactory untuk pengembangan jaringan listrik Jateng & DIY.",
      "Menyusun kajian teknis integrasi Pembangkit Listrik Tenaga Surya (PLTS) berkapasitas 455 kWp dan Battery Energy Storage System (BESS) berkapasitas 1,823 MWh pada sistem kelistrikan Karimunjawa guna memaksimalkan penetrasi energi bersih.",
      "Melakukan evaluasi keseimbangan kapasitas gardu induk dan simulasi skenario alih beban (load transfer) untuk menjamin keandalan sistem pada kondisi kontingensi (N-1 contingency).",
      "Menyusun laporan teknis komprehensif dan rekomendasi rekayasa sebagai landasan investasi dan ekspansi infrastruktur kelistrikan PLN."
    ],
    tools: ["DIgSILENT PowerFactory", "ETAP", "HOMER Pro", "Python", "Power Flow Study", "BESS Sizing"]
  },
  {
    category: "industry",
    role: "Electrical Engineering Intern",
    company: "PT PLN (Persero) Unit Layanan Transmisi dan Gardu Induk (ULTG) Surakarta",
    location: "Surakarta, Jawa Tengah",
    period: "Sep 2024 - Des 2024",
    type: "Internship",
    logoColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    summary: "Bertanggung jawab dalam pemeliharaan preventif/prediktif (CBM), pengujian relai proteksi, dan optimasi sistem pentanahan gardu induk 150 kV.",
    highlights: [
      "Melakukan pengukuran tahanan pentanahan (grounding resistance) pada menara transmisi & gardu induk 150 kV, serta merancang penambahan elektroda paralel hingga nilai tahanan berhasil memenuhi standar PUIL 2000 (≤ 5 Ω).",
      "Terlibat langsung dalam pelaksanaan Condition-Based Maintenance (CBM) peralatan tegangan tinggi 150 kV meliputi uji termografi inframerah, pengukuran partial discharge (PD), dan pengambilan sampel minyak trafo.",
      "Melakukan konfigurasi, inspeksi berkala, serta uji fungsi (functional testing) relai proteksi transmisi dan gardu induk untuk memastikan koordinasi tripping bekerja presisi."
    ],
    tools: ["High Voltage 150 kV", "Relay Testing", "CBM", "Grounding PUIL 2000", "Thermography", "Partial Discharge"]
  },
  {
    category: "industry",
    role: "Electrical Engineering Intern",
    company: "PT Pertamina Geothermal Energy Tbk – Area Kamojang Bandung",
    location: "Garut, Jawa Barat",
    period: "Jul 2024 - Agu 2024",
    type: "Internship",
    logoColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    summary: "Mengevaluasi skema proteksi kelistrikan pada salah satu pembangkit listrik tenaga panas bumi terbesar di Indonesia.",
    highlights: [
      "Melakukan evaluasi dan kurva koordinasi relai arus lebih (Overcurrent Relay / OCR) pada sistem distribusi tenaga listrik berdasarkan standar internasional IEEE Std 242.",
      "Mengoptimalkan Coordination Time Interval (CTI) pada rentang ideal 0,2–0,4 detik guna meningkatkan selektivitas dan mencegah terjadinya nuisance tripping.",
      "Menyusun dokumentasi teknis dan laporan evaluasi rekayasa pemeliharaan sistem proteksi pembangkit secara terstruktur."
    ],
    tools: ["IEEE Std 242", "Overcurrent Relay (OCR)", "CTI Coordination", "Geothermal Power Plant", "Technical Reporting"]
  },
  {
    category: "academic",
    role: "Asisten Praktikum Proteksi Sistem Tenaga Listrik",
    company: "Departemen Teknik Elektro dan Informatika, Sekolah Vokasi UGM",
    location: "Yogyakarta",
    period: "Feb 2026 – Jun 2026 & Feb 2025 – Jun 2025",
    type: "Academic & Lab",
    logoColor: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    summary: "Membimbing mahasiswa dalam pemodelan proteksi sistem tenaga menggunakan software ETAP dan pengoperasian modul relai fisik.",
    highlights: [
      "Membimbing praktikum koordinasi dan pengujian sistem proteksi kelistrikan selama 2 periode tahun akademik.",
      "Mendampingi mahasiswa dalam simulasi dan setting relai proteksi industri (OCR, OUVR, dan relai digital Schneider SEPAM) menggunakan ETAP.",
      "Mempersiapkan modul dan peralatan laboratorium bersama dosen pengampu serta laboran."
    ],
    tools: ["ETAP", "Schneider SEPAM", "OCR / OUVR", "Relay Coordination", "Lab Instruction"]
  },
  {
    category: "academic",
    role: "Asisten Praktikum Teknik Instalasi Listrik Penerangan",
    company: "Departemen Teknik Elektro dan Informatika, Sekolah Vokasi UGM",
    location: "Yogyakarta",
    period: "Feb 2026 - Jun 2026",
    type: "Academic & Lab",
    logoColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
    summary: "Membimbing perancangan instalasi kelistrikan gedung, simulasi pencahayaan DIALux, dan rangkaian kendali otomatis.",
    highlights: [
      "Membimbing perancangan wiring diagram dan instalasi berbasis hardware (rangkaian ATS, sensor LDR, Timer TDR, saklar hotel, dan seri-paralel).",
      "Melakukan pelatihan simulasi kuat pencahayaan (lux level) ruangan sesuai standar SNI menggunakan software DIALux.",
      "Memastikan kepatuhan standar K3 laboratorium selama praktikum berlangsung."
    ],
    tools: ["DIALux", "Wiring Diagram", "Automatic Transfer Switch (ATS)", "Lighting Design", "SNI Standards"]
  },
  {
    category: "academic",
    role: "Asisten Praktikum Mesin Listrik I",
    company: "Departemen Teknik Elektro dan Informatika, Sekolah Vokasi UGM",
    location: "Yogyakarta",
    period: "Feb 2024 - Jun 2024",
    type: "Academic & Lab",
    logoColor: "bg-teal-500/10 text-teal-400 border-teal-500/30",
    summary: "Mengawasi pengoperasian dan pengujian karakteristik performa motor serta generator AC/DC.",
    highlights: [
      "Membimbing mahasiswa dalam prosedur start-up, pengujian karakteristik beban nol (no-load test), dan uji berbeban pada mesin-mesin listrik.",
      "Membantu mahasiswa menganalisis efisiensi, torsi, dan karakteristik regulasi tegangan motor/generator.",
      "Memelihara kesiapan operasional instrumen ukur daya dan mesin laboratorium."
    ],
    tools: ["AC/DC Electrical Machines", "Motor-Generator Testing", "Power Measurements", "Laboratory Safety"]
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
      { name: "PVsyst", level: "Advanced", tags: ["Solar PV Planning", "Irradiance Modeling", "Rural Electrification"] },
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
      { name: "AutoCAD & Autodesk Inventor", level: "Advanced", tags: ["Single Line Diagram", "3D Modeling"] },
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
    degree: "Sarjana Terapan (D.Tr. / D4) Teknologi Rekayasa Elektro",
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
