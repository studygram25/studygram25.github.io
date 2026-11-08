export interface PricingPlan {
  id: string;
  name: string;
  type: 'individu' | 'grup';
  level: 'SD' | 'SMP' | 'SMA' | 'UTBK';
  curriculum: 'Nasional' | 'Internasional';
  description: string;
  sessionsPerMonth: string;
  duration: string;
  highlights: string[];
  recommended?: boolean;
}

export interface TutorProfile {
  id: string;
  name: string;
  title: string;
  university: string;
  experience: string;
  subjects: string[];
  curriculums: string[];
  avatar: string;
  bio: string;
  rating: number;
}

export interface TestimonialItem {
  id: string;
  studentName: string;
  schoolOrPTN: string;
  level: string;
  curriculum: string;
  program: string;
  quote: string;
  achievement: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const SITE_CONFIG = {
  brandName: 'Studygram',
  tagline: 'Solusi Bimbingan Belajar Online Terarah, Fleksibel & Terbukti Berprestasi',
  description:
    'Studygram menghadirkan bimbingan belajar daring personal (Privat Individu & Privat Grup) untuk jenjang SD, SMP, SMA, hingga persiapan UTBK/SNBT dengan dukungan Kurikulum Nasional maupun Internasional (Cambridge & IB).',
  adminWhatsApp: process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || '6281234567890', // Default placeholder dummy
  defaultWAMessage:
    'Halo Admin, saya ingin tanya harga paket privat individu dan privat grup, baik kurikulum nasional maupun internasional.',
  googleFormUrl: process.env.NEXT_PUBLIC_GOOGLE_FORM_URL || 'https://forms.gle/sampleRegistration', // Default placeholder dummy
  email: 'halo@studygram.id',
  operationalHours: 'Senin - Sabtu: 08.00 - 21.00 WIB',
  address: 'Jakarta, Indonesia (Layanan Online Seluruh Indonesia & Mancanegara)',
  stats: [
    { label: 'Siswa Terbimbing', value: '1.200+' },
    { label: 'Tutor Terseleksi PTN & LN', value: '85+' },
    { label: 'Tingkat Kepuasan Siswa', value: '98%' },
    { label: 'Lolos PTN Favorit & Kedokteran', value: '94%' },
  ],
};

export const PRICING_DATA: PricingPlan[] = [
  // SD
  {
    id: 'sd-nasional-ind',
    name: 'Privat Individu SD (Nasional)',
    type: 'individu',
    level: 'SD',
    curriculum: 'Nasional',
    description: 'Pendampingan 1-on-1 intensif fokus penguatan konsep dasar Matematika, IPA, dan Bahasa Indonesia.',
    sessionsPerMonth: '8 - 12 Sesi/Bulan',
    duration: '60 Menit/Sesi',
    highlights: [
      '1 Siswa 1 Guru (Fokus 100%)',
      'Kurikulum Merdeka & K-13',
      'Pendampingan PR & Ujian Sekolah',
      'Jadwal fleksibel dapat diatur',
      'Laporan perkembangan belajar bulanan',
    ],
  },
  {
    id: 'sd-nasional-grp',
    name: 'Privat Grup SD (Nasional)',
    type: 'grup',
    level: 'SD',
    curriculum: 'Nasional',
    description: 'Belajar interaktif bersama teman dalam kelompok kecil (3-5 siswa) yang menyenangkan dan kolaboratif.',
    sessionsPerMonth: '8 Sesi/Bulan',
    duration: '60 Menit/Sesi',
    highlights: [
      'Kelompok kecil (3-5 Siswa)',
      'Suasana belajar seru & kompetitif positif',
      'Materi terstruktur & kuis interaktif',
      'Rekaman kelas setiap pertemuan',
      'Biaya lebih terjangkau per siswa',
    ],
  },
  {
    id: 'sd-inter-ind',
    name: 'Privat Individu SD (Internasional)',
    type: 'individu',
    level: 'SD',
    curriculum: 'Internasional',
    description: 'Pendampingan bilingual/full English untuk Cambridge Primary (Checkpoint) & IB Primary Years Programme (PYP).',
    sessionsPerMonth: '8 - 12 Sesi/Bulan',
    duration: '60 Menit/Sesi',
    highlights: [
      'Cambridge Primary & IB PYP specialist',
      'Pengantar bilingual / full English',
      'Fokus Science, Math, & English',
      'Latihan past papers & Cambridge style assessment',
      'Konsultasi tutor via WhatsApp',
    ],
    recommended: true,
  },
  {
    id: 'sd-inter-grp',
    name: 'Privat Grup SD (Internasional)',
    type: 'grup',
    level: 'SD',
    curriculum: 'Internasional',
    description: 'Belajar kurikulum internasional kelompok kecil dengan studi kasus dan diskusi bahasa Inggris.',
    sessionsPerMonth: '8 Sesi/Bulan',
    duration: '60 Menit/Sesi',
    highlights: [
      'Maksimal 4 siswa per kelompok',
      'Kurikulum Cambridge Primary',
      'Latihan soal berbasis nalar kritis',
      'Modul digital & worksheet eksklusif',
    ],
  },

  // SMP
  {
    id: 'smp-nasional-ind',
    name: 'Privat Individu SMP (Nasional)',
    type: 'individu',
    level: 'SMP',
    curriculum: 'Nasional',
    description: 'Bimbingan personal pendalaman konsep Matematika, IPA (Fisika/Biologi), dan persiapan Asesmen Nasional.',
    sessionsPerMonth: '8 - 12 Sesi/Bulan',
    duration: '75 Menit/Sesi',
    highlights: [
      'Tutor lulusan PTN favorit bidang eksak',
      'Pemahaman konsep mendalam & trik cepat',
      'Bebas request materi sekolah & bedah PR',
      'Bank soal AKM & Ujian Sekolah',
      'Evaluasi hasil belajar berkala',
    ],
    recommended: true,
  },
  {
    id: 'smp-nasional-grp',
    name: 'Privat Grup SMP (Nasional)',
    type: 'grup',
    level: 'SMP',
    curriculum: 'Nasional',
    description: 'Kelas belajar kelompok terarah untuk meningkatkan ranking kelas dan persiapan ujian semester.',
    sessionsPerMonth: '8 Sesi/Bulan',
    duration: '75 Menit/Sesi',
    highlights: [
      '3-5 siswa se-level',
      'Diskusi kelompok & problem solving',
      'Modul materi lengkap & rangkuman rumus',
      'Akses rekaman kelas selamanya',
    ],
  },
  {
    id: 'smp-inter-ind',
    name: 'Privat Individu SMP (Internasional)',
    type: 'individu',
    level: 'SMP',
    curriculum: 'Internasional',
    description: 'Persiapan matang Cambridge Lower Secondary Checkpoint dan persiapan awal menuju IGCSE.',
    sessionsPerMonth: '8 - 12 Sesi/Bulan',
    duration: '75 Menit/Sesi',
    highlights: [
      'Cambridge Lower Secondary & IB MYP',
      'Tutor berpengalaman kurikulum internasional',
      'Penyelesaian Past Papers Checkpoint',
      'Feedback tertulis setiap penugasan',
    ],
  },
  {
    id: 'smp-inter-grp',
    name: 'Privat Grup SMP (Internasional)',
    type: 'grup',
    level: 'SMP',
    curriculum: 'Internasional',
    description: 'Kelas mini kelompok Cambridge checkpoint dengan latihan pemecahan soal berstandar internasional.',
    sessionsPerMonth: '8 Sesi/Bulan',
    duration: '75 Menit/Sesi',
    highlights: [
      'Maksimal 4 siswa',
      'Latihan Cambridge Checkpoint',
      'Tutor fasih bahasa Inggris',
      'Worksheet dan kunci pembahasan',
    ],
  },

  // SMA
  {
    id: 'sma-nasional-ind',
    name: 'Privat Individu SMA (Nasional)',
    type: 'individu',
    level: 'SMA',
    curriculum: 'Nasional',
    description: 'Pendampingan privat IPA/IPS tingkat SMA untuk mendongkrak nilai rapor demi kelolosan jalur SNBP/Prestasi.',
    sessionsPerMonth: '8 - 16 Sesi/Bulan',
    duration: '90 Menit/Sesi',
    highlights: [
      'Fokus mapel prioritas (Matematika, Fisika, Kimia, Biologi, Ekonomi)',
      'Strategi amankan nilai rapor SNBP',
      'Bedah tuntas materi sulit & PR sekolah',
      'Tryout rutin & evaluasi daya serap',
      'Konsultasi jurusan kuliah gratis',
    ],
    recommended: true,
  },
  {
    id: 'sma-nasional-grp',
    name: 'Privat Grup SMA (Nasional)',
    type: 'grup',
    level: 'SMA',
    curriculum: 'Nasional',
    description: 'Kelompok belajar hemat dan efektif untuk persiapan ujian semester dan penguasaan materi sekolah.',
    sessionsPerMonth: '8 Sesi/Bulan',
    duration: '90 Menit/Sesi',
    highlights: [
      '3-5 siswa dengan kurikulum seragam',
      'Fokus materi esensial SMA',
      'Bedah soal HOTS (Higher Order Thinking Skills)',
      'Video rekaman kelas HD',
    ],
  },
  {
    id: 'sma-inter-ind',
    name: 'Privat Individu SMA (Internasional)',
    type: 'individu',
    level: 'SMA',
    curriculum: 'Internasional',
    description: 'Bimbingan intensif IGCSE, Cambridge AS/A-Level, dan IB Diploma Programme (DP) untuk persiapan kuliah luar negeri.',
    sessionsPerMonth: '8 - 16 Sesi/Bulan',
    duration: '90 Menit/Sesi',
    highlights: [
      'Spesialisasi Cambridge A-Level & IB DP',
      'Tutor berpengalaman lulusan kampus top dunia',
      'Bedah Marking Scheme & Past Paper Exam 10 tahun terakhir',
      'Bimbingan Internal Assessment (IA) & Extended Essay',
    ],
    recommended: true,
  },
  {
    id: 'sma-inter-grp',
    name: 'Privat Grup SMA (Internasional)',
    type: 'grup',
    level: 'SMA',
    curriculum: 'Internasional',
    description: 'Grup belajar IGCSE & A-Level dengan fokus pemecahan soal berbobot tinggi.',
    sessionsPerMonth: '8 Sesi/Bulan',
    duration: '90 Menit/Sesi',
    highlights: [
      'Maksimal 4 siswa per sesi',
      'Latihan soal standar Cambridge & IB',
      'Sesi Q&A interaktif',
      'Akses materi digital premium',
    ],
  },

  // UTBK
  {
    id: 'utbk-ind',
    name: 'Privat Individu UTBK-SNBT Intensif',
    type: 'individu',
    level: 'UTBK',
    curriculum: 'Nasional',
    description: 'Program persiapan tembus PTN impian (UI, ITB, UGM, Unair, dll.) dan Fakultas Kedokteran secara 1-on-1.',
    sessionsPerMonth: '12 - 20 Sesi/Bulan',
    duration: '90 Menit/Sesi',
    highlights: [
      'TPS, Literasi B. Indonesia & Inggris, Penalaran Matematika',
      'Trik cepat eliminasi opsi & manajemen waktu',
      'Try Out CBT berkala dengan analisis IRT (Item Response Theory)',
      'Konseling strategi pemilihan prodi & peluang lolos',
      'Garansi pendampingan sampai H-1 UTBK',
    ],
    recommended: true,
  },
  {
    id: 'utbk-grp',
    name: 'Privat Grup UTBK-SNBT Pejuang PTN',
    type: 'grup',
    level: 'UTBK',
    curriculum: 'Nasional',
    description: 'Kelas pejuang UTBK beranggotakan 4-6 siswa dengan semangat tinggi dan drill soal ribuan variasi.',
    sessionsPerMonth: '12 Sesi/Bulan',
    duration: '90 Menit/Sesi',
    highlights: [
      'Komunitas belajar suportif & kompetitif positif',
      'Drill soal TPS & Literasi komprehensif',
      'Akses platform Try Out online',
      'Sesi motivasi & bedah strategi kampus impian',
    ],
  },
  {
    id: 'utbk-inter-ind',
    name: 'Privat Individu International University Prep (SAT / IUP)',
    type: 'individu',
    level: 'UTBK',
    curriculum: 'Internasional',
    description: 'Bimbingan khusus tes International Undergraduate Program (IUP PTN) seperti SIMAK KKI UI, IUP ITB/UGM, dan tes SAT.',
    sessionsPerMonth: '10 - 16 Sesi/Bulan',
    duration: '90 Menit/Sesi',
    highlights: [
      'Persiapan IUP PTN terkemuka & SAT Digital',
      'Simulasi tes wawancara (Interview Prep) & Motivation Letter',
      'Tutor berpengalaman mahasiswa/alumni program KKI/IUP',
      'Bank latihan soal eksklusif IUP & SAT',
    ],
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'testi-1',
    studentName: 'Lorem Ipsum A.',
    schoolOrPTN: 'Alumni Program UTBK-SNBT',
    level: 'UTBK',
    curriculum: 'Nasional',
    program: 'Privat Individu UTBK Intensif',
    quote:
      'Awalnya skor tryout UTBK saya masih di bawah target. Berkat bimbingan intensif 1-on-1 di Studygram, pola pikir penalaran saya dibenahi tuntas hingga berhasil lolos ke program studi impian.',
    achievement: 'Skor UTBK 740+ & Lolos Seleksi PTN',
    rating: 5,
  },
  {
    id: 'testi-2',
    studentName: 'Lorem Ipsum B.',
    schoolOrPTN: 'Siswa Kurikulum Internasional',
    level: 'SMA',
    curriculum: 'Internasional',
    program: 'Privat Individu Cambridge A-Level',
    quote:
      'Materi fisika dan matematika tingkat lanjut disampaikan dengan sangat terstruktur. Latihan soal past papers membantu saya meraih hasil optimal pada ujian semester.',
    achievement: 'Peringkat Terbaik Ujian Cambridge',
    rating: 5,
  },
  {
    id: 'testi-3',
    studentName: 'Lorem Ipsum C. (Wali Murid)',
    schoolOrPTN: 'Orang Tua Siswa Kelas 8 SMP',
    level: 'SMP',
    curriculum: 'Nasional',
    program: 'Privat Grup SMP Nasional',
    quote:
      'Suasana kelas grup kecilnya sangat kondusif dan interaktif. Anak saya yang sebelumnya pasif kini jadi lebih antusias berdiskusi dan nilai rapornya meningkat drastis.',
    achievement: 'Peningkatan Nilai Rapor Signifikan',
    rating: 5,
  },
  {
    id: 'testi-4',
    studentName: 'Lorem Ipsum D.',
    schoolOrPTN: 'Siswa Kelas 12 Persiapan Masuk PTN',
    level: 'UTBK',
    curriculum: 'Nasional',
    program: 'Privat Individu UTBK & Fisika SMA',
    quote:
      'Belajar online di Studygram sangat efisien dan fleksibel. Rekaman kelas dan modul rangkuman membantu saya mereview materi kapan pun dibutuhkan.',
    achievement: 'Lolos Fakultas Teknik PTN Favorit',
    rating: 5,
  },
  {
    id: 'testi-5',
    studentName: 'Lorem Ipsum E.',
    schoolOrPTN: 'Siswa Program Cambridge Primary',
    level: 'SD',
    curriculum: 'Internasional',
    program: 'Privat Individu Cambridge Primary',
    quote:
      'Penyampaian materi science dan math sangat komunikatif dan mudah dipahami, membuat persiapan ujian checkpoint terasa ringan dan menyenangkan.',
    achievement: 'Skor Memuaskan Cambridge Checkpoint',
    rating: 5,
  },
];

export const FAQS_DATA: FAQItem[] = [
  {
    question: 'Bagaimana sistem pelaksanaan kelas online di Studygram?',
    answer:
      'Kelas dilaksanakan secara tatap muka virtual interaktif via Zoom Pro atau Google Meet dengan papan tulis digital (*digital interactive whiteboard*). Setiap sesi direkam (video HD) dan dapat ditonton ulang kapan saja oleh siswa.',
    category: 'Teknis Kelas',
  },
  {
    question: 'Apa perbedaan mendasar antara Paket Privat Individu dan Privat Grup?',
    answer:
      'Privat Individu berformat 1 Siswa 1 Tutor, di mana materi dan kecepatan belajar 100% dipersonalisasi sesuai kebutuhan siswa. Sementara Privat Grup beranggotakan 3-5 siswa se-level dengan kurikulum seragam, suasana diskusi lebih kolaboratif, dan biaya yang lebih ekonomis.',
    category: 'Paket Belajar',
  },
  {
    question: 'Apakah kurikulum internasional (Cambridge / IB) diajarkan dalam bahasa Inggris?',
    answer:
      'Ya. Untuk program Kurikulum Internasional (Cambridge Primary, Checkpoint, IGCSE, AS/A-Level, dan IB), materi dan pengantar tutor disampaikan secara Bilingual (English-Indonesia) atau Full English sesuai preferensi siswa.',
    category: 'Kurikulum',
  },
  {
    question: 'Apakah jadwal belajar fleksibel dan bisa disesuaikan?',
    answer:
      'Untuk paket Privat Individu, jadwal sangat fleksibel dan dapat disepakati bersama antara siswa/orang tua dan tutor (pagi, siang, sore, maupun malam). Untuk Privat Grup, jadwal telah ditetapkan berdasarkan kesepakatan bersama anggota kelompok.',
    category: 'Jadwal & Fleksibilitas',
  },
  {
    question: 'Bagaimana jika siswa merasa kurang cocok dengan tutor yang ditugaskan?',
    answer:
      'Studygram memberikan garansi kepuasan belajar. Jika siswa merasa gaya mengajar tutor kurang pas, orang tua dapat mengajukan pergantian tutor tanpa biaya tambahan setelah sesi evaluasi pertama.',
    category: 'Layanan & Garansi',
  },
  {
    question: 'Bagaimana cara mendaftar dan menanyakan informasi harga detail?',
    answer:
      'Bung Fadhil dan calon siswa cukup menekan tombol "Hubungi via WhatsApp" pada website untuk langsung berkonsultasi harga dengan konsultan akademik kami, atau mengisi langsung Google Form Registrasi Siswa Baru yang tersedia di halaman Kontak.',
    category: 'Pendaftaran',
  },
];

