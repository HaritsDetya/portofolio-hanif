export const personalInfo = {
  name: "Muhamad Hanif Rahman Aziz",
  shortName: "Hanif Aziz",
  role: "Electrical Engineering Specialist",
  tagline: "Sistem Tenaga Listrik • Proteksi & Gardu Induk • Perencanaan Distribusi • Integrasi Energi Terbarukan (PLTS & BESS)",
  institution: "Universitas Gadjah Mada (UGM)",
  major: "Sarjana Terapan (D4) Teknologi Rekayasa Elektro",
  status: "Mahasiswa Tingkat Akhir (Semester 8)",
  gpa: "3.77 / 4.00",
  location: "Jetis, Bantul, D.I. Yogyakarta, Indonesia",
  email: "muhamadhanifrahmanaziz@mail.ugm.ac.id",
  phone: "+62 896-0773-2340",
  whatsappUrl: "https://wa.me/6289607732340?text=Halo%20Hanif,%20saya%20tertarik%20dengan%20profil%20dan%20portofolio%20Anda.",
  linkedin: "https://www.linkedin.com/in/muhamad-hanif-rahman-aziz-91306a265/",
  resumePdf: "/Muhamad-Hanif-Rahman-Aziz-Resume.pdf",
  profileImage: "/profile.jpg",
  aboutBio: `Mahasiswa tingkat akhir Program Sarjana Terapan Teknologi Rekayasa Elektro di Universitas Gadjah Mada (UGM) dengan rekam jejak praktis yang kuat di bidang proteksi sistem tenaga listrik, pemeliharaan gardu induk 150 kV, dan perencanaan sistem distribusi. Berpengalaman magang di BUMN energi terkemuka (PT PLN dan PT Pertamina Geothermal Energy) serta dipercaya sebagai Asisten Praktikum di laboratorium kampus. Memiliki kemahiran mendalam pada software standar industri seperti DIgSILENT PowerFactory, ETAP, HOMER Pro, DIALux, dan pemrograman Python.`
};

export const quickStats = [
  { label: "Indeks Prestasi Kumulatif (IPK)", value: "3.77", suffix: "/4.00", desc: "Konsisten berprestasi di UGM" },
  { label: "Pengalaman Magang Industri", value: "3", suffix: "+ Unit", desc: "PLN UID, PLN ULTG & Pertamina PGE" },
  { label: "Asisten Praktikum Lab", value: "3", suffix: "x Periode", desc: "Proteksi, Instalasi & Mesin Listrik" },
  { label: "Software Rekayasa Listrik", value: "12", suffix: "+ Tools", desc: "DIgSILENT, ETAP, Python, CAD, dll" }
];

export const specializations = [
  {
    id: "power-systems",
    title: "Perencanaan Sistem Distribusi & Aliran Daya",
    badge: "Power Systems",
    icon: "Network",
    color: "from-blue-500/20 to-cyan-500/20 text-cyan-400 border-cyan-500/30",
    description: "Analisis aliran daya (load flow), studi hubung singkat (short circuit), dan evaluasi keseimbangan kapasitas gardu induk serta kemampuan alih beban pada kondisi kontingensi.",
    technologies: ["DIgSILENT PowerFactory", "ETAP", "Load Flow Analysis", "Contingency Analysis"]
  },
  {
    id: "protection-high-voltage",
    title: "Proteksi & Pemeliharaan Gardu Induk 150 kV",
    badge: "Protection & Substation",
    icon: "ShieldAlert",
    color: "from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30",
    description: "Evaluasi koordinasi relai arus lebih (OCR/OUVR/SEPAM) berdasarkan IEEE Std 242 (CTI 0.2–0.4s), optimasi pentanahan (PUIL 2000 ≤ 5 Ω), dan Condition-Based Maintenance (CBM) peralatan tegangan tinggi.",
    technologies: ["IEEE Std 242", "PUIL 2000", "Partial Discharge", "Thermography", "Transformer Oil Sampling"]
  },
  {
    id: "renewable-energy",
    title: "Integrasi Energi Terbarukan & BESS",
    badge: "Clean Energy & Storage",
    icon: "Zap",
    color: "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30",
    description: "Kajian teknis integrasi PLTS (455 kWp) dan Battery Energy Storage System (1.823 MWh) pada sistem kelistrikan terisolasi Karimunjawa serta studi keandalan pembangkit panas bumi (Geothermal).",
    technologies: ["HOMER Pro", "PLTS Grid-Tied", "BESS Modeling", "Geothermal Systems", "Energy Transition"]
  }
];

export const experiences = [
  {
    category: "industry",
    role: "Electrical Distribution Planning Intern",
    company: "PT PLN (Persero) Unit Induk Distribusi Jawa Tengah & D.I. Yogyakarta (UID Jateng & DIY)",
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
    company: "PT Pertamina Geothermal Energy Tbk – Area Kamojang",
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
    period: "Feb 2026 - Jun 2026",
    type: "Academic & Lab",
    logoColor: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    summary: "Membimbing mahasiswa dalam pemodelan proteksi sistem tenaga menggunakan software ETAP dan pengoperasian modul relai fisik.",
    highlights: [
      "Membimbing praktikum koordinasi dan pengujian sistem proteksi kelistrikan.",
      "Mendampingi mahasiswa dalam simulasi dan setting relai proteksi industri (OCR, OUVR, dan relai digital Schneider SEPAM) menggunakan ETAP.",
      "Mempersiapkan modul dan perangkat laboratorium bersama dosen pengampu serta laboran."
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
    title: "Power Systems & Electrical Simulation",
    icon: "Activity",
    description: "Perangkat lunak analisis aliran daya, hubung singkat, proteksi, dan studi energi terbarukan.",
    skills: [
      { name: "DIgSILENT PowerFactory", level: "Expert", tags: ["Power Flow", "Contingency", "BESS Study"] },
      { name: "ETAP", level: "Advanced", tags: ["Relay Coordination", "Short Circuit", "Protection"] },
      { name: "HOMER Pro", level: "Advanced", tags: ["Hybrid Microgrid", "Renewable Optimization"] },
      { name: "DIALux", level: "Advanced", tags: ["Lighting Design", "Lux Simulation"] },
      { name: "Proteus", level: "Intermediate", tags: ["Circuit Simulation", "Microcontroller"] }
    ]
  },
  {
    title: "Engineering Hardware, CAD & Control",
    icon: "Cpu",
    description: "Perancangan teknis, wiring diagram, PLC automation, dan pengujian peralatan tegangan tinggi.",
    skills: [
      { name: "AutoCAD & Autodesk Inventor", level: "Advanced", tags: ["Single Line Diagram", "3D Modeling"] },
      { name: "CX-Programmer (Omron PLC)", level: "Intermediate", tags: ["Ladder Diagram", "Industrial Automation"] },
      { name: "Eagle & KiCad", level: "Intermediate", tags: ["PCB Design", "Schematics"] },
      { name: "Arduino IDE & Embedded", level: "Advanced", tags: ["Microcontroller", "Sensors", "IoT"] },
      { name: "Relay Testing (SEPAM, OCR, OUVR)", level: "Advanced", tags: ["Secondary Injection", "Tripping Logic"] }
    ]
  },
  {
    title: "Programming, Data & Analytics",
    icon: "Code",
    description: "Otomasi komputasi rekayasa, analisis data kelistrikan, dan pemodelan matematis.",
    skills: [
      { name: "Python", level: "Advanced", tags: ["Data Analysis", "Automation Scripts", "Numerical Computing"] },
      { name: "MATLAB", level: "Advanced", tags: ["Simulink", "Matrix Computation", "Control Systems"] }
    ]
  },
  {
    title: "Design & Productivity",
    icon: "Layers",
    description: "Penyusunan laporan teknis standar industri, visualisasi data, dan desain grafis.",
    skills: [
      { name: "Microsoft Office (Word, Excel, PPT)", level: "Expert", tags: ["Technical Reporting", "Formulas & Pivot"] },
      { name: "Figma", level: "Intermediate", tags: ["UI/UX Mockups", "Presentation Layout"] },
      { name: "Canva", level: "Advanced", tags: ["Visual Documentation", "Infographics"] }
    ]
  }
];

export const softSkillsList = [
  "Technical Documentation & Reporting",
  "Analytical & Critical Problem Solving",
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
    period: "Agustus 2022 - November 2026 (Estimasi)",
    gpa: "3.77 / 4.00",
    description: "Berfokus mendalam pada sistem tenaga listrik, proteksi ketenagalistrikan, sistem distribusi, integrasi energi baru terbarukan (EBT), serta optimasi sistem tenaga melalui proyek akademik, praktikum laboratorium, dan riset tugas akhir.",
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
