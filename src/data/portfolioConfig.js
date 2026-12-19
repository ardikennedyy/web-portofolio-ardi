export const portfolioConfig = {
  personal: {
    name: "Mochamad Ardiansyah",
    firstName: "Mochamad",
    lastName: "Ardiansyah",
    role: "UI/UX Designer & Frontend Developer",
    typedRoles: [
      "UI/UX Designer",
      "Frontend Developer",
      "Mobile App Explorer",
      "Tech Enthusiast"
    ],
    bio: "Dimulai dari rasa penasaran yang mendalam terhadap teknologi, berkembang menjadi passion sejati dalam dunia desain dan pengembangan produk digital. Sebagai mahasiswa Teknik Informatika Universitas Esa Unggul, saya mendedikasikan diri untuk merancang dan membangun pengalaman digital yang tidak hanya tampil estetis dan elegan, tetapi juga intuitif, fungsional, dan memberikan dampak nyata bagi kenyamanan setiap penggunanya.",
    aboutDetailed: "Sebagai mahasiswa Teknik Informatika / Pemrograman Mobile di Universitas Esa Unggul, Aku berfokus pada pengembangan teknologi yang tidak hanya fungsional, tetapi juga menghadirkan pengalaman digital yang menarik dan berdampak.",
    avatar: "/images/profile-jas.jpg",
    location: "Indonesia",
    status: "Terbuka untuk kolaborasi",
    resumeLink: "#"
  },

  socials: {
    github: "https://github.com/ardikennedyy",
    linkedin: "https://www.linkedin.com/in/mochamad-ardiansyah-62820344b/",
    instagram: "https://www.instagram.com/ardikennedy_/",
    whatsapp: "https://wa.me/6285771558893",
    email: "ardiijpg7@gmail.com"
  },

  spotify: {
    playlistName: "Daily Rotation",
    description: "A curated collection of tracks that keep me in the zone and inspired while coding.",
    tracks: [
      {
        id: 1,
        number: "01",
        title: "Starboy (Synthwave Mix)",
        artist: "The Weeknd, Daft Punk",
        duration: "03:50",
        previewUrl: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf756.mp3?filename=synthwave-80s-110044.mp3"
      },
      {
        id: 2,
        number: "02",
        title: "Midnight City",
        artist: "M83",
        duration: "04:03",
        previewUrl: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c3a2a952.mp3?filename=cyberpunk-2099-10701.mp3"
      },
      {
        id: 3,
        number: "03",
        title: "Space Song",
        artist: "Beach House",
        duration: "05:20",
        previewUrl: "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=space-chillout-14027.mp3"
      }
    ]
  },

  education: [
    {
      id: 1,
      institution: "Universitas Esa Unggul",
      degree: "Teknik Informatika / Pemrograman Mobile",
      year: "2024 - Present",
      icon: "🎓"
    },
    {
      id: 2,
      institution: "SMAN 76 Jakarta",
      degree: "SMA / MIPA",
      year: "2021 - 2024",
      icon: "🏫"
    },
    {
      id: 3,
      institution: "MTs Al-Hamid",
      degree: "Madrasah Tsanawiyah",
      year: "2018 - 2020",
      icon: "📘"
    },
    {
      id: 4,
      institution: "SDN Cakung Barat 08 Pg.",
      degree: "Sekolah Dasar",
      year: "2012 - 2017",
      icon: "🎒"
    }
  ],

  experience: [
    {
      id: 1,
      institution: "Eksplorasi UI/UX Mandiri",
      role: "UI/UX Designer & Prototyper",
      year: "2024 - Sekarang",
      icon: "🎨"
    },
    {
      id: 2,
      institution: "Frontend & Mobile Projects",
      role: "React & Flutter Developer",
      year: "Sedang Berlangsung",
      icon: "💻"
    },
    {
      id: 3,
      institution: "Proyek Kolaborasi Tim FinPay",
      role: "Frontend Developer (Halaman Keuangan)",
      year: "2024",
      icon: "🚀"
    }
  ],

  stats: [
    {
      id: 1,
      count: 5,
      label: "PROJECTS",
      description: "Innovative solutions crafted",
      icon: "code"
    },
    {
      id: 2,
      count: 10,
      label: "CERTIFICATES",
      description: "Skills validated",
      icon: "certificate"
    }
  ],

  projects: [
    {
      id: 1,
      title: "Becek - Coffee Directory",
      description: "Direktori kedai kopi lokal Bekasi untuk menjelajah rekomendasi, melihat fasilitas, dan membuka rute via Google Maps.",
      image: "/images/becek-landing.png",
      tags: ["React", "UI/UX", "Google Maps", "Coffee Directory"],
      demoUrl: "https://becek-official.my.id",
      githubUrl: "https://github.com/ardikennedyy",
      featured: true
    },
    {
      id: 2,
      title: "FinPay - Financial Management",
      description: "Aplikasi keuangan seluler dengan ringkasan saldo, transfer instan, QRIS payment, dan wawasan pengeluaran bulanan.",
      image: "/images/finpay.png",
      tags: ["Flutter", "Fintech", "Mobile App", "UI/UX"],
      demoUrl: "https://github.com/liawaan/finpay",
      githubUrl: "https://github.com/liawaan/finpay",
      featured: true
    },
    {
      id: 3,
      title: "KilatStudio - Web Photobooth",
      description: "Studio photobooth web modern dengan 24+ frame estetik & Canva, auto-capture webcam live, editor stiker & coretan, musik booth, serta ekspor PNG HD dan IG Story 9:16.",
      image: "/images/kilatstudio-photobooth.png",
      tags: ["React", "TypeScript", "Tailwind CSS", "Photobooth"],
      demoUrl: "https://kilatstudio-booth.vercel.app",
      githubUrl: "https://github.com/ardikennedyy/PROJECT-ARDI",
      featured: true
    },
    {
      id: 4,
      title: "Warung Masakan Betawi ARKA",
      description: "Website kuliner Betawi otentik dengan pemesanan keranjang multi-item via WhatsApp, kalkulator catering, ulasan pelanggan real-time, dark mode, ekspor menu PDF, dan dashboard admin Supabase.",
      image: "/images/warung-betawi-arka.png",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      demoUrl: "https://warung-betawi-arka.vercel.app",
      githubUrl: "https://github.com/ardikennedyy/project-mandiri-2",
      featured: true
    },
    {
      id: 5,
      title: "Sona - Music Streaming App",
      description: "Aplikasi web streaming musik mobile-first dengan pemutaran lagu penuh YouTube Music & Audius, lirik berjalan real-time, 5-Band EQ, penyimpanan offline IndexedDB, dan Supabase Cloud Sync.",
      image: "/images/sona-music.png",
      tags: ["React", "TypeScript", "Supabase", "Music Streaming"],
      demoUrl: "https://sona-music-flax.vercel.app",
      githubUrl: "https://github.com/ardikennedyy/PROJECT-SONA-MUSIC",
      featured: true
    }
  ],

  certificates: [
    {
      id: 1,
      title: "GDG On Campus UEU: Unlock the Future with GDG",
      issuer: "Google Developer Groups On Campus - Universitas Esa Unggul",
      year: "2024",
      image: "/images/cert-gdg.jpg"
    },
    {
      id: 2,
      title: "Sertifikat Apresiasi Coding Class - Coding Fest 2025",
      issuer: "Fakultas Ilmu Komputer Universitas Esa Unggul Kampus Bekasi",
      year: "2025",
      image: "/images/cert-codingfest.jpg"
    },
    {
      id: 3,
      title: "Sertifikat Company Visit HIMASTIKA UEU",
      issuer: "HIMASTIKA (Himpunan Mahasiswa Teknik Informatika UEU)",
      year: "2025",
      image: "/images/cert-himastika.jpg"
    },
    {
      id: 4,
      title: "Seminar Nasional BEM UEU - Pemuda Peduli HAM",
      issuer: "BEM Universitas Esa Unggul Wilayah Bekasi",
      year: "2025",
      image: "/images/cert-bem-ham.jpg"
    },
    {
      id: 5,
      title: "Webinar Software Engineering: Fondasi Utama AI & Cyber Security",
      issuer: "Program 100% Online Universitas Esa Unggul",
      year: "2026",
      image: "/images/cert-software-engineering.jpg"
    },
    {
      id: 6,
      title: "Workshop Nasional Gemini Academy: Higher Education - University Student",
      issuer: "Google for Education & Websis for Edu",
      year: "2026",
      image: "/images/cert-gemini-academy.png"
    },
    {
      id: 7,
      title: "Siswa Tersertifikasi Gemini (Universitas)",
      issuer: "Google for Education",
      year: "2026",
      image: "/images/cert-gemini-certified.png"
    },
    {
      id: 8,
      title: "Memulai Pemrograman Dengan Java",
      issuer: "Dicoding Indonesia",
      year: "2026",
      image: "/images/cert-dicoding-java.png"
    },
    {
      id: 9,
      title: "Belajar Prinsip Pemrograman SOLID",
      issuer: "Dicoding Indonesia",
      year: "2026",
      image: "/images/cert-dicoding-solid.png"
    },
    {
      id: 10,
      title: "Belajar Dasar Manajemen Proyek",
      issuer: "Dicoding Indonesia",
      year: "2026",
      image: "/images/cert-dicoding-manajemen-proyek.png"
    }
  ],

  awards: [],

  techStack: [
    { name: "React", category: "Frontend", icon: "atom" },
    { name: "Tailwind CSS", category: "Styling", icon: "palette" },
    { name: "Flutter", category: "Mobile", icon: "smartphone" },
    { name: "Figma", category: "Design", icon: "figma" },
    { name: "JavaScript", category: "Language", icon: "code" },
    { name: "Node JS", category: "Backend", icon: "server" },
    { name: "Supabase", category: "Database", icon: "database" },
    { name: "MySQL", category: "Database", icon: "database" },
    { name: "Bootstrap", category: "Styling", icon: "layout" },
    { name: "Vercel", category: "Deployment", icon: "cloud" }
  ],

  supabaseConfig: {
    url: import.meta.env?.VITE_SUPABASE_URL || "",
    anonKey: import.meta.env?.VITE_SUPABASE_ANON_KEY || ""
  }
};
