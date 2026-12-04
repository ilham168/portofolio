/* ==========================================================================
   Site content — single source of truth.
   Edit this file to update projects, experience, expertise and UI copy.

   Bilingual fields use { en: "...", id: "..." }.

   ── Demo videos ──────────────────────────────────────────────────────────
   Local .mp4 files in `demoVideoUrl` play inline (muted, looping) when the
   project scrolls into view; `demoVideoMobileUrl` is a lighter file for
   phones. YouTube/Vimeo links show a "Watch demo" button instead. Leave it as "" to keep the button hidden.
   Supported: YouTube (incl. unlisted / youtu.be / shorts), Vimeo,
   or a direct .mp4 / .webm file (e.g. "assets/video/arunika.mp4").

   ── Thumbnails ───────────────────────────────────────────────────────────
   Optional `thumbnail` (e.g. "assets/img/projects/arunika.webp", 16:10).
   Without it the project shows a typographic cover.

   ── Experience dates ─────────────────────────────────────────────────────
   `period` is left empty on purpose (no verified dates yet). Fill it in,
   e.g. { en: "Jul – Sep 2025", id: "Jul – Sep 2025" }, and it will appear.
   ========================================================================== */
(function () {
  'use strict';

  var projects = [
    {
      id: 'bpbd-early-warning-system',
      tagline: { en: 'Eight river points, one early warning view.', id: 'Delapan titik sungai, satu tampilan peringatan dini.' },
      featured: true,
      title: 'Early Warning System',
      category: { en: 'Web Application · BPBD', id: 'Aplikasi Web · BPBD' },
      status: 'DEMO ONLY',
      description: {
        en: 'An early warning web application that presents the condition of eight river monitoring points across the Yogyakarta region in one structured interface.',
        id: 'Aplikasi web peringatan dini yang menyajikan kondisi delapan titik pemantauan sungai di wilayah Yogyakarta dalam satu antarmuka yang terstruktur.'
      },
      problem: {
        en: 'Residents and operators need to see at a glance whether a river is safe or approaching a dangerous level.',
        id: 'Warga dan petugas perlu melihat sekilas apakah sebuah sungai masih aman atau mendekati level berbahaya.'
      },
      solution: {
        en: 'A card for each river, grouped by river system, showing water level, last update and colour-coded alert thresholds (Waspada, Siaga, Awas), alongside emergency contacts and radio frequencies.',
        id: 'Kartu untuk setiap sungai, dikelompokkan per aliran, berisi ketinggian air, waktu pembaruan terakhir, dan batas status berwarna (Waspada, Siaga, Awas), dilengkapi kontak darurat dan frekuensi radio.'
      },
      role: {
        en: 'Contributed to the development of the web application during my internship at BPBD, with a focus on the interface, dashboard structure and user experience.',
        id: 'Berkontribusi dalam pengembangan aplikasi web selama magang di BPBD, dengan fokus pada antarmuka, struktur dashboard, dan pengalaman pengguna.'
      },
      technologies: [], // add the stack you want to show, e.g. ['Laravel', 'MySQL']
      demoVideoUrl: 'assets/video/ews-bpbd-hd.mp4',
      demoVideoMobileUrl: 'assets/video/ews-bpbd-sd.mp4',
      repositoryUrl: '', // keep empty: no public repository to share
      thumbnail: 'assets/img/projects/ews-bpbd.webp',
      thumbnailSmall: 'assets/img/projects/ews-bpbd-1200.webp'
    },
    {
      id: 'gaming-garage-utdi',
      tagline: { en: 'One portal for a whole gaming community.', id: 'Satu portal untuk seluruh komunitas gaming.' },
      title: 'Gaming Garage UTDI',
      category: { en: 'Web Platform · Community', id: 'Platform Web · Komunitas' },
      status: 'DEMO ONLY',
      description: {
        en: 'Landing page and member portal for Gaming Garage Laboratory at Universitas Teknologi Digital Indonesia, a collaboration between the Faculty of IT and HP Inc.',
        id: 'Landing page dan portal anggota Gaming Garage Laboratory di Universitas Teknologi Digital Indonesia, hasil kolaborasi Fakultas Teknologi Informasi dengan HP Inc.'
      },
      problem: {
        en: 'An active gaming community needs one place to manage members, events, attendance and lab equipment.',
        id: 'Komunitas gaming yang aktif membutuhkan satu tempat untuk mengelola anggota, kegiatan, presensi, dan peralatan lab.'
      },
      solution: {
        en: 'A role-based portal for management, athletes, members and lecturers: QR attendance, schedules with clash detection, performance tracking, equipment loans and exportable reports.',
        id: 'Portal berbasis peran untuk manajemen, atlet, anggota, dan dosen: presensi QR, jadwal dengan deteksi bentrok, pencatatan performa, peminjaman peralatan, dan laporan yang dapat diekspor.'
      },
      role: {
        en: 'One of the contributors to the platform, building features alongside my role in managing Gaming Garage UTDI.',
        id: 'Salah satu kontributor pengembangan platform, membangun fitur sambil menjalankan peran dalam pengelolaan Gaming Garage UTDI.'
      },
      technologies: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'PostgreSQL', 'Row Level Security'],
      demoVideoUrl: 'assets/video/gaming-garage-utdi-hd.mp4',
      demoVideoMobileUrl: 'assets/video/gaming-garage-utdi-sd.mp4',
      repositoryUrl: '',
      thumbnail: 'assets/img/projects/gaming-garage-utdi.webp',
      thumbnailSmall: 'assets/img/projects/gaming-garage-utdi-1200.webp'
    },
    {
      id: 'crowdfunding-web3',
      tagline: { en: 'Every donation, verifiable on-chain.', id: 'Setiap donasi dapat diverifikasi on-chain.' },
      title: 'Decentralized Crowdfunding',
      category: { en: 'Web3 · Blockchain', id: 'Web3 · Blockchain' },
      status: 'DEMO ONLY',
      description: {
        en: 'A transparent crowdfunding app on Solana where donations go straight from wallet to wallet and every transaction can be checked on Solana Explorer.',
        id: 'Aplikasi crowdfunding transparan di Solana: donasi dikirim langsung dari dompet ke dompet dan setiap transaksi dapat diperiksa di Solana Explorer.'
      },
      problem: {
        en: 'Donors to online fundraisers usually cannot verify where their money actually goes.',
        id: 'Donatur penggalangan dana online umumnya tidak dapat memverifikasi ke mana dana mereka benar-benar mengalir.'
      },
      solution: {
        en: 'Non-custodial SOL donations, passwordless sign-in with a Phantom wallet signature, server-side on-chain verification before a donation is recorded, and a public ledger of every donation.',
        id: 'Donasi SOL non-custodial, login tanpa password lewat tanda tangan wallet Phantom, verifikasi transaksi on-chain di server sebelum donasi dicatat, serta buku kas publik untuk setiap donasi.'
      },
      role: {
        en: 'Developed the application: the single-page front end, Supabase Edge Functions for signature and transaction checks, and the test suite.',
        id: 'Mengembangkan aplikasi: front end single-page, Supabase Edge Functions untuk verifikasi tanda tangan dan transaksi, serta rangkaian pengujian.'
      },
      note: {
        en: 'Runs on Solana Devnet with test tokens only. Not audited and not deployed to mainnet.',
        id: 'Berjalan di Solana Devnet dengan token uji. Belum diaudit dan tidak dideploy ke mainnet.'
      },
      technologies: ['JavaScript', 'Vite', 'Solana web3.js', 'Phantom Wallet', 'Supabase Edge Functions', 'PostgreSQL', 'Vitest'],
      demoVideoUrl: 'assets/video/crowdfunding-web3-hd.mp4',
      demoVideoMobileUrl: 'assets/video/crowdfunding-web3-sd.mp4',
      repositoryUrl: 'https://github.com/ilham168/crowdfunding-web3',
      thumbnail: 'assets/img/projects/crowdfunding-web3.webp',
      thumbnailSmall: 'assets/img/projects/crowdfunding-web3-1200.webp'
    },
    {
      id: 'arunika',
      tagline: { en: 'Wedding invitations, from template to RSVP.', id: 'Undangan pernikahan, dari template hingga RSVP.' },
      title: 'Arunika',
      category: { en: 'SaaS · Wedding Invitations', id: 'SaaS · Undangan Pernikahan' },
      status: 'DEMO ONLY',
      description: {
        en: 'A multi-tenant SaaS platform for creating and managing digital wedding invitations, built for the Indonesian market.',
        id: 'Platform SaaS multi-tenant untuk membuat dan mengelola undangan pernikahan digital, dirancang untuk pasar Indonesia.'
      },
      problem: {
        en: 'Couples need an invitation that is easy to personalise, plus a single place to handle guests, RSVPs and wedding preparation.',
        id: 'Pasangan membutuhkan undangan yang mudah dipersonalisasi, sekaligus satu tempat untuk mengelola tamu, RSVP, dan persiapan pernikahan.'
      },
      solution: {
        en: 'A dashboard with an invitation builder and a library of more than 100 templates, guest lists, RSVP, QR check-in, gallery and a budget planner — each wedding isolated in its own tenant.',
        id: 'Dashboard dengan invitation builder dan pustaka lebih dari 100 template, daftar tamu, RSVP, check-in QR, galeri, dan budget planner — setiap pernikahan terisolasi dalam tenant masing-masing.'
      },
      role: {
        en: 'Designed and developed the platform: multi-tenant architecture, owner dashboard, invitation builder and templates.',
        id: 'Merancang dan mengembangkan platform: arsitektur multi-tenant, dashboard pemilik, invitation builder, dan template.'
      },
      technologies: ['Laravel', 'Livewire', 'Alpine.js', 'Blade', 'MySQL / PostgreSQL'],
      demoVideoUrl: 'assets/video/arunika-hd.mp4',
      demoVideoMobileUrl: 'assets/video/arunika-sd.mp4',
      repositoryUrl: '',
      thumbnail: 'assets/img/projects/arunika.webp',
      thumbnailSmall: 'assets/img/projects/arunika-1200.webp'
    },
    {
      id: 'kartukita',
      tagline: { en: 'Loyalty cards, kept on the customer’s phone.', id: 'Kartu loyalitas yang tersimpan di ponsel.' },
      title: 'KartuKita',
      category: { en: 'SaaS · Loyalty Cards', id: 'SaaS · Kartu Loyalitas' },
      status: 'DEMO ONLY',
      description: {
        en: 'A multi-tenant digital loyalty platform that lets businesses run stamp, points and voucher programs across their branches.',
        id: 'Platform loyalitas digital multi-tenant yang membantu bisnis menjalankan program stamp, poin, dan voucher di seluruh cabangnya.'
      },
      problem: {
        en: 'Paper stamp cards get lost easily and tell a business nothing about its returning customers.',
        id: 'Kartu stamp kertas mudah hilang dan tidak memberi bisnis gambaran tentang pelanggan yang kembali.'
      },
      solution: {
        en: 'A merchant dashboard for programs, rewards, card design and branches; a QR scanner for staff to add stamps and validate rewards; and a mobile-first app where customers keep their cards.',
        id: 'Dashboard merchant untuk program, reward, tampilan kartu, dan cabang; pemindai QR bagi staf untuk menambah stamp dan memvalidasi reward; serta aplikasi mobile-first tempat pelanggan menyimpan kartunya.'
      },
      role: {
        en: 'Developed the product end to end: the Next.js front end and the Laravel API.',
        id: 'Mengembangkan produk secara menyeluruh: front end Next.js dan API Laravel.'
      },
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Laravel', 'PostgreSQL'],
      demoVideoUrl: 'assets/video/kartukita-hd.mp4',
      demoVideoMobileUrl: 'assets/video/kartukita-sd.mp4',
      repositoryUrl: '',
      thumbnail: 'assets/img/projects/kartukita.webp',
      thumbnailSmall: 'assets/img/projects/kartukita-1200.webp'
    }
  ];

  var experience = [
    {
      id: 'bpbd',
      role: { en: 'Web Development Intern', id: 'Magang Pengembangan Web' },
      org: 'BPBD',
      period: null,
      points: [
        { en: 'Contributed to an early warning web application covering eight river monitoring points in the Yogyakarta region.', id: 'Berkontribusi pada aplikasi web peringatan dini untuk delapan titik pemantauan sungai di wilayah Yogyakarta.' },
        { en: 'Worked on the dashboard structure and how river information is presented in the interface.', id: 'Mengerjakan struktur dashboard dan cara informasi sungai disajikan di antarmuka.' },
        { en: 'Focused on a clear, consistent experience for the people using the application.', id: 'Berfokus pada pengalaman yang jelas dan konsisten bagi pengguna aplikasi.' }
      ]
    },
    {
      id: 'vinix',
      role: { en: 'Python Machine Learning Intern', id: 'Magang Python Machine Learning' },
      org: 'PT Vinix Seven Aurum',
      period: null,
      points: [
        { en: 'Prepared and cleaned data from JSON and CSV sources for analysis and modelling.', id: 'Menyiapkan dan membersihkan data dari sumber JSON dan CSV untuk analisis dan pemodelan.' },
        { en: 'Built machine learning workflows with Scikit-Learn Pipeline and ColumnTransformer.', id: 'Membangun workflow machine learning dengan Scikit-Learn Pipeline dan ColumnTransformer.' },
        { en: 'Ran clustering experiments with PCA and K-Means, and association-rule mining with Apriori.', id: 'Melakukan eksperimen clustering dengan PCA dan K-Means, serta association rule dengan Apriori.' },
        { en: 'Grouped stock status using a classification approach.', id: 'Mengelompokkan status stok menggunakan pendekatan klasifikasi.' }
      ]
    },
    {
      id: 'teaching-assistant',
      role: { en: 'Teaching Assistant', id: 'Asisten Dosen' },
      org: { en: 'Distributed and Decentralized Systems', id: 'Sistem Terdistribusi dan Terdesentralisasi' },
      period: null,
      points: [
        { en: 'Supported the lecturer in running learning activities for the course.', id: 'Membantu dosen dalam menjalankan kegiatan pembelajaran mata kuliah.' },
        { en: 'Assisted students with questions about course material and assignments.', id: 'Mendampingi mahasiswa terkait pertanyaan materi dan tugas.' },
        { en: 'Provided technical support during class activities.', id: 'Memberikan dukungan teknis selama kegiatan perkuliahan.' }
      ]
    },
    {
      id: 'gaming-garage-management',
      role: { en: 'Management', id: 'Manajemen' },
      org: 'Gaming Garage UTDI',
      period: null,
      points: [
        { en: 'Part of the management team for Gaming Garage UTDI, the university’s gaming laboratory and community.', id: 'Bagian dari tim manajemen Gaming Garage UTDI, laboratorium dan komunitas gaming kampus.' },
        { en: 'Helped coordinate the community’s activities and day-to-day operations.', id: 'Membantu mengoordinasikan kegiatan dan operasional komunitas.' },
        { en: 'Brought operational needs into the development of the community platform.', id: 'Membawa kebutuhan operasional ke dalam pengembangan platform komunitas.' }
      ]
    }
  ];

  var skills = [
    {
      title: { en: 'AI & Machine Learning', id: 'AI & Machine Learning' },
      desc: { en: 'Preparing data and building classical ML workflows.', id: 'Menyiapkan data dan membangun workflow ML klasik.' },
      items: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'OpenCV', 'TensorFlow', 'PCA · K-Means', 'Apriori', 'Data Preprocessing', 'Data Analysis']
    },
    {
      title: { en: 'Generative AI', id: 'Generative AI' },
      desc: { en: 'Connecting language models to documents and applications.', id: 'Menghubungkan language model dengan dokumen dan aplikasi.' },
      items: ['LangChain', 'Retrieval-Augmented Generation', 'ChromaDB', 'Llama 3', 'FastAPI']
    },
    {
      title: { en: 'Frontend Development', id: 'Frontend Development' },
      desc: { en: 'Responsive, accessible interfaces for web products.', id: 'Antarmuka web yang responsif dan aksesibel.' },
      items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Alpine.js', 'Livewire', 'Vite']
    },
    {
      title: { en: 'Backend & Databases', id: 'Backend & Database' },
      desc: { en: 'APIs, multi-tenant data and access control.', id: 'API, data multi-tenant, dan kontrol akses.' },
      items: ['Laravel', 'PHP', 'Supabase', 'PostgreSQL', 'MySQL', 'Row Level Security', 'REST APIs', 'Flask']
    },
    {
      title: { en: 'Blockchain & Web3', id: 'Blockchain & Web3' },
      desc: { en: 'Wallet-based apps on Solana Devnet.', id: 'Aplikasi berbasis wallet di Solana Devnet.' },
      items: ['Solana', 'Solana web3.js', 'Phantom Wallet', 'Ed25519 Signatures', 'On-chain Verification']
    },
    {
      title: { en: 'Tools & Workflow', id: 'Tools & Workflow' },
      desc: { en: 'Versioning, testing and shipping.', id: 'Versioning, pengujian, dan rilis.' },
      items: ['Git', 'GitHub', 'Vercel', 'Vitest', 'Playwright', 'ESLint', 'Claude Code']
    }
  ];

  var strings = {
    en: {
      'meta.title': 'Ilham Risanjaya — AI Engineer & Software Developer',
      'meta.description': 'Ilham Risanjaya is an AI Engineer and Software Developer in Yogyakarta, building web applications and applying machine learning to practical problems.',
      'skip': 'Skip to content',
      'nav.home': 'Home', 'nav.about': 'About', 'nav.projects': 'Projects', 'nav.experience': 'Experience', 'nav.expertise': 'Expertise', 'nav.contact': 'Contact',
      'nav.menuOpen': 'Open menu', 'nav.menuClose': 'Close menu', 'nav.lang': 'Language', 'nav.toLight': 'Switch to light theme', 'nav.toDark': 'Switch to dark theme',
      'role': 'AI Engineer & Software Developer',
      'hero.title1': 'Building Intelligent Systems.',
      'hero.title2': 'Creating Practical Software.',
      'hero.lead': 'I focus on software development and on applying Artificial Intelligence and Machine Learning to build practical digital solutions. I care about systems that do more than work technically — they should be genuinely useful and valuable to the people who use them.',
      'hero.ctaWork': 'Explore My Work', 'hero.ctaContact': 'Get In Touch',
      'hero.focusLabel': 'Focus', 'hero.focus': 'AI / ML · Web applications',
      'hero.basedLabel': 'Based in', 'hero.based': 'Yogyakarta, Indonesia',
      'hero.statusLabel': 'Status', 'hero.status': 'Open to opportunities',
      'hero.photoAlt': 'Portrait of Ilham Risanjaya standing against a gallery wall',
      'hero.caption': 'Yogyakarta',
      'about.eyebrow': 'About',
      'about.statement': 'A software developer working where AI, data and product meet.',
      'about.p1': 'I’m a software developer with a strong interest in Artificial Intelligence, Machine Learning and digital product development. My work brings together technical understanding, problem solving and a clear view of what users actually need.',
      'about.p2': 'Across internships and projects I’ve worked on data processing, web application development and applying technology to practical problems — from machine learning workflows to multi-tenant SaaS platforms.',
      'about.eduLabel': 'Education', 'about.edu': 'Universitas Teknologi Digital Indonesia',
      'about.locLabel': 'Location', 'about.loc': 'Bantul, Yogyakarta, Indonesia',
      'about.focusLabel': 'Focus', 'about.focus': 'Machine learning, web applications, SaaS products',
      'projects.eyebrow': 'Selected Work',
      'projects.title': 'Five projects, built end to end or contributed to.',
      'projects.intro': 'Each project is shown as a demo. Walk-through videos are the main proof of the work; source code is linked where it can be shared.',
      'projects.problem': 'Problem', 'projects.solution': 'Solution', 'projects.role': 'My role', 'projects.stack': 'Stack',
      'projects.thumbAlt': 'Screenshot of {title}', 'projects.previewAria': '{title} demo preview, muted and looping', 'projects.fullscreen': 'Full screen', 'projects.pause': 'Pause preview', 'projects.play': 'Play preview', 'projects.more': 'Problem, solution & role', 'projects.watch': 'Watch demo', 'projects.repo': 'Repository', 'projects.status': 'Demo only',
      'projects.watchAria': 'Watch the {title} demo video', 'projects.repoAria': 'Open the {title} repository on GitHub (opens in a new tab)',
      'experience.eyebrow': 'Experience',
      'experience.title': 'Where I’ve contributed.',
      'experience.intro': 'Internships, teaching and community work that shaped how I build software.',
      'expertise.eyebrow': 'Expertise',
      'expertise.title': 'Tools I’ve used in real projects.',
      'expertise.intro': 'Grouped by area. Only technologies I have actually used in my own projects and internships.',
      'contact.eyebrow': 'Contact',
      'contact.title1': 'Have a project or',
      'contact.title2': 'opportunity in mind?',
      'contact.lead': 'Let’s connect. I’m open to roles and collaborations in AI, machine learning and software development.',
      'contact.email': 'Email', 'contact.linkedin': 'LinkedIn', 'contact.github': 'GitHub',
      'footer.nav': 'Navigate', 'footer.elsewhere': 'Elsewhere', 'footer.rights': 'All rights reserved.', 'footer.top': 'Back to top',
      'modal.close': 'Close video', 'modal.label': 'Demo video'
    },
    id: {
      'meta.title': 'Ilham Risanjaya — AI Engineer & Software Developer',
      'meta.description': 'Ilham Risanjaya adalah AI Engineer dan Software Developer di Yogyakarta yang membangun aplikasi web dan menerapkan machine learning untuk masalah praktis.',
      'skip': 'Langsung ke konten',
      'nav.home': 'Beranda', 'nav.about': 'Tentang', 'nav.projects': 'Proyek', 'nav.experience': 'Pengalaman', 'nav.expertise': 'Keahlian', 'nav.contact': 'Kontak',
      'nav.menuOpen': 'Buka menu', 'nav.menuClose': 'Tutup menu', 'nav.lang': 'Bahasa', 'nav.toLight': 'Ganti ke tema terang', 'nav.toDark': 'Ganti ke tema gelap',
      'role': 'AI Engineer & Software Developer',
      'hero.title1': 'Building Intelligent Systems.',
      'hero.title2': 'Creating Practical Software.',
      'hero.lead': 'Saya berfokus pada pengembangan software dan penerapan Artificial Intelligence serta Machine Learning untuk membangun solusi digital yang praktis. Saya tertarik mengembangkan sistem yang bukan hanya bekerja secara teknis, tetapi juga memiliki kegunaan dan nilai nyata bagi penggunanya.',
      'hero.ctaWork': 'Lihat Karya Saya', 'hero.ctaContact': 'Hubungi Saya',
      'hero.focusLabel': 'Fokus', 'hero.focus': 'AI / ML · Aplikasi web',
      'hero.basedLabel': 'Domisili', 'hero.based': 'Yogyakarta, Indonesia',
      'hero.statusLabel': 'Status', 'hero.status': 'Terbuka untuk peluang',
      'hero.photoAlt': 'Potret Ilham Risanjaya berdiri di depan dinding galeri',
      'hero.caption': 'Yogyakarta',
      'about.eyebrow': 'Tentang',
      'about.statement': 'Software developer yang bekerja di pertemuan AI, data, dan produk.',
      'about.p1': 'Saya adalah software developer dengan ketertarikan kuat pada Artificial Intelligence, Machine Learning, dan pengembangan produk digital. Saya menggabungkan pemahaman teknis, pemecahan masalah, dan kebutuhan nyata pengguna dalam setiap solusi yang saya bangun.',
      'about.p2': 'Melalui magang dan berbagai proyek, saya mengerjakan pengolahan data, pengembangan aplikasi web, serta penerapan teknologi untuk menyelesaikan permasalahan praktis — dari workflow machine learning hingga platform SaaS multi-tenant.',
      'about.eduLabel': 'Pendidikan', 'about.edu': 'Universitas Teknologi Digital Indonesia',
      'about.locLabel': 'Lokasi', 'about.loc': 'Bantul, Yogyakarta, Indonesia',
      'about.focusLabel': 'Fokus', 'about.focus': 'Machine learning, aplikasi web, produk SaaS',
      'projects.eyebrow': 'Karya Pilihan',
      'projects.title': 'Lima proyek yang saya bangun atau kontribusikan.',
      'projects.intro': 'Setiap proyek ditampilkan sebagai demo. Video walkthrough menjadi bukti utama; source code ditautkan bila memang dapat dibagikan.',
      'projects.problem': 'Masalah', 'projects.solution': 'Solusi', 'projects.role': 'Peran saya', 'projects.stack': 'Teknologi',
      'projects.thumbAlt': 'Tangkapan layar {title}', 'projects.previewAria': 'Pratinjau demo {title}, tanpa suara dan berulang', 'projects.fullscreen': 'Layar penuh', 'projects.pause': 'Jeda pratinjau', 'projects.play': 'Putar pratinjau', 'projects.more': 'Masalah, solusi & peran', 'projects.watch': 'Tonton demo', 'projects.repo': 'Repository', 'projects.status': 'Demo only',
      'projects.watchAria': 'Tonton video demo {title}', 'projects.repoAria': 'Buka repository {title} di GitHub (tab baru)',
      'experience.eyebrow': 'Pengalaman',
      'experience.title': 'Tempat saya berkontribusi.',
      'experience.intro': 'Magang, kegiatan mengajar, dan kerja komunitas yang membentuk cara saya membangun software.',
      'expertise.eyebrow': 'Keahlian',
      'expertise.title': 'Teknologi yang saya gunakan di proyek nyata.',
      'expertise.intro': 'Dikelompokkan per bidang. Hanya teknologi yang benar-benar pernah saya gunakan dalam proyek dan magang.',
      'contact.eyebrow': 'Kontak',
      'contact.title1': 'Punya proyek atau',
      'contact.title2': 'peluang kerja sama?',
      'contact.lead': 'Mari terhubung. Saya terbuka untuk posisi dan kolaborasi di bidang AI, machine learning, dan pengembangan software.',
      'contact.email': 'Email', 'contact.linkedin': 'LinkedIn', 'contact.github': 'GitHub',
      'footer.nav': 'Navigasi', 'footer.elsewhere': 'Tautan', 'footer.rights': 'Hak cipta dilindungi.', 'footer.top': 'Kembali ke atas',
      'modal.close': 'Tutup video', 'modal.label': 'Video demo'
    }
  };

  window.SITE = { projects: projects, experience: experience, skills: skills, strings: strings };
})();
