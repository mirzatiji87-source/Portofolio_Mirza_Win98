import { Language, Project, SkillCategory, CareerExperience, Education, Certification, DesktopShortcut, ClippyKnowledgeItem } from '../types/portfolio';

export interface TranslationData {
  languageName: string;
  langCode: Language;
  flag: string;
  personal: {
    name: string;
    handle: string;
    title: string;
    email: string;
    location: string;
    status: string;
    bio: string;
    github: string;
    linkedin: string;
    systemSpecs: {
      os: string;
      cpu: string;
      memory: string;
      graphics: string;
      systemType: string;
    };
  };
  ui: {
    start: string;
    shutDown: string;
    programs: string;
    documents: string;
    settings: string;
    help: string;
    run: string;
    ok: string;
    cancel: string;
    apply: string;
    ready: string;
    address: string;
    search: string;
    properties: string;
    viewSource: string;
    launchDemo: string;
    printResume: string;
    copyEmail: string;
    copied: string;
    soundEnabled: string;
    soundDisabled: string;
    switchLanguage: string;
    crtFilter: string;
    recruiterFastPass: string;
    featured: string;
    highlights: string;
    fullStackArch: string;
    objectsFound: string;
    sendTransmission: string;
    yourName: string;
    yourEmail: string;
    subject: string;
    message: string;
    sendMessage: string;
    messageSent: string;
    composeAnother: string;
    sendEmailPrompt: string;
    directContact: string;
    responseTime: string;
    clippyTitle: string;
    clippySubtitle: string;
    clippyWelcome: string;
    clippyThinking: string;
    askClippyPlaceholder: string;
    quickPrompts: { label: string; query: string }[];
    shutdownTitle: string;
    shutdownPrompt: string;
    shutdownOption1: string;
    shutdownOption2: string;
    shutdownOption3: string;
    safeToTurnOff: string;
    rebootSystem: string;
  };
  desktopShortcuts: DesktopShortcut[];
  projects: Project[];
  projectCategories: { id: string; label: string }[];
  skillCategories: SkillCategory[];
  skillsTabs: {
    general: string;
    devices: string;
    performance: string;
    environment: string;
  };
  career: CareerExperience[];
  education: Education[];
  certifications: Certification[];
  aboutContent: string;
  terminal: {
    bootText: string;
    prompt: string;
    helpText: string;
    whoamiText: string;
    contactText: string;
    commandNotFound: string;
  };
  clippyKnowledge: ClippyKnowledgeItem[];
}

const base: Record<'id' | 'en', TranslationData> = {
  // ===================== BAHASA INDONESIA =====================
  id: {
    languageName: "Bahasa Indonesia",
    langCode: "id",
    flag: "🇮🇩",
    personal: {
      name: "Mirza Maulana",
      handle: "@mirza_maulana",
      title: "Web Developer, menuju AI Engineer",
      email: "mirzamaulanaa6@gmail.com",
      location: "Wonosobo, Jawa Tengah",
      status: "Mencari kerja dan proyek freelance",
      bio: "Halo! Saya Mirza Maulana, siswa Rekayasa Perangkat Lunak (RPL) yang tertarik pada Web Development dan Artificial Intelligence.",
      github: "https://github.com/mirzatiji87-source",
      linkedin: "https://www.linkedin.com/in/mirza-maulana-506717391/",
      systemSpecs: {
        os: "Microsoft Windows 98 Second Edition v4.10.2222 A",
        cpu: "Intel Core i7 / AMD Ryzen (Workstation Mode)",
        memory: "32.0 GB RAM",
        graphics: "Integrated High-Resolution Display Adapter",
        systemType: "Sistem Komputer Arsitektur 64-bit",
      }
    },
    ui: {
      start: "Mulai",
      shutDown: "Matikan Komputer...",
      programs: "Program",
      documents: "Dokumen",
      settings: "Pengaturan",
      help: "Bantuan",
      run: "Jalankan...",
      ok: "OK",
      cancel: "Batal",
      apply: "Terapkan",
      ready: "Siap",
      address: "Alamat:",
      search: "Cari proyek atau teknologi...",
      properties: "Properti Proyek",
      viewSource: "Kode Sumber",
      launchDemo: "Buka Demo",
      printResume: "Cetak / Simpan PDF",
      copyEmail: "Salin Email",
      copied: "Email Disalin!",
      soundEnabled: "Suara: Aktif",
      soundDisabled: "Suara: Senyap",
      switchLanguage: "Pilih Bahasa",
      crtFilter: "Efek Layar CRT",
      recruiterFastPass: "⚡ RINGKASAN REKRUTER (1 HALAMAN)",
      featured: "Unggulan",
      highlights: "Sorotan Teknis Utama:",
      fullStackArch: "Arsitektur & Tumpukan Teknologi:",
      objectsFound: "Objek ditemukan",
      sendTransmission: "Kirim Pesan",
      yourName: "Nama Anda:",
      yourEmail: "Email Anda:",
      subject: "Subjek Pesan:",
      message: "Isi Pesan:",
      sendMessage: "Kirim Pesan",
      messageSent: "Pesan Berhasil Terkirim!",
      composeAnother: "Tulis Pesan Baru",
      sendEmailPrompt: "Aplikasi email Anda telah disiapkan dengan format pesan. Anda juga dapat mengirim email langsung ke:",
      directContact: "Kontak Langsung:",
      responseTime: "Respon dalam 24 Jam",
      clippyTitle: "Asisten Office 98 (Clippy)",
      clippySubtitle: "Asisten Portofolio Mirza Maulana",
      clippyWelcome: "Halo! Kelihatannya Anda sedang melihat portofolio Mirza Maulana. Ada yang bisa saya bantu? Misalnya membuka CV 1 halaman, melihat proyek unggulan, atau melihat keahlian teknis?",
      clippyThinking: "Clippy sedang memproses...",
      askClippyPlaceholder: "Tanyakan sesuatu tentang Mirza...",
      quickPrompts: [
        { label: "⚡ Buka CV Cepat", query: "Bisa lihat ringkasan CV Mirza?" },
        { label: "💼 Proyek Unggulan", query: "Apa saja proyek unggulan yang pernah dibuat?" },
        { label: "⚙️ Keahlian Teknis", query: "Apa teknologi dan keahlian utama Mirza?" },
        { label: "✉️ Hubungi Mirza", query: "Bagaimana cara menghubungi atau merekrut Mirza?" },
      ],
      shutdownTitle: "Matikan Windows 98",
      shutdownPrompt: "Apa yang ingin Anda lakukan pada komputer ini?",
      shutdownOption1: "Matikan komputer (Tampilkan layar daya aman)",
      shutdownOption2: "Mulai ulang (Restart sistem Windows 98)",
      shutdownOption3: "Mulai ulang dalam mode MS-DOS",
      safeToTurnOff: "Sekarang aman untuk mematikan komputer Anda.",
      rebootSystem: "Mulai Ulang Windows 98",
    },
    desktopShortcuts: [
      {
        id: 'fast-cv',
        title: 'CV_Ringkas.pdf',
        icon: 'file-text',
        badge: '1-HALAMAN',
        badgeColor: 'blue',
        position: { x: 20, y: 20 },
        description: 'Ringkasan resume 1 halaman padat untuk rekruter & tim engineering'
      },
      {
        id: 'projects',
        title: 'Explorer_Proyek',
        icon: 'folder-git2',
        badge: '6 Proyek',
        badgeColor: 'green',
        position: { x: 20, y: 125 },
        description: 'Jelajahi aplikasi full-stack, sistem terdistribusi & open source'
      },
      {
        id: 'skills',
        title: 'Device_Manager.sys',
        icon: 'cpu',
        badge: 'Sistem OK',
        badgeColor: 'yellow',
        position: { x: 20, y: 230 },
        description: 'Status keahlian teknis, benchmark & tumpukan teknologi'
      },
      {
        id: 'terminal',
        title: 'Prompt_MS-DOS.bat',
        icon: 'terminal',
        position: { x: 20, y: 335 },
        description: 'Shell command line interaktif dengan perintah praktis'
      },
      {
        id: 'about',
        title: 'BACA_TentangSaya.txt',
        icon: 'file-code',
        position: { x: 125, y: 20 },
        description: 'Latar belakang karier, filosofi rekayasa & prinsip kerja'
      },
      {
        id: 'contact',
        title: 'Kirim_Email.exe',
        icon: 'mail',
        badge: 'Online',
        badgeColor: 'blue',
        position: { x: 125, y: 125 },
        description: 'Hubungi Mirza untuk peluang kerja, konsultasi atau kolaborasi'
      },
      {
        id: 'media-player',
        title: 'Media_Player.exe',
        icon: 'disc',
        badge: 'Audio',
        badgeColor: 'green',
        position: { x: 125, y: 230 },
        description: 'Pemutar audio klasik dengan visualizer spektrum gelombang'
      }
    ],
    projectCategories: [{"id": "all", "label": "Semua Proyek"}, {"id": "fullstack", "label": "Web"}, {"id": "frontend", "label": "Frontend"}],
    projects: [{"id": "ayom", "title": "Ayom", "tagline": "Lingkungan keluarga digital: lansia dilindungi dari penipuan, orang tua mengawasi, remaja belajar soal uang.", "description": "Lingkungan keluarga digital: lansia dilindungi dari penipuan, orang tua mengawasi, remaja belajar soal uang.", "category": "fullstack", "tags": ["Laravel 12", "React", "Inertia", "Tailwind", "MySQL", "Midtrans"], "metrics": "Grand Finalist, Top 20 nasional (peringkat 17)", "featured": true, "version": "", "lastUpdated": "2026", "highlights": ["Grand Finalist, Top 20 nasional (peringkat 17)"], "githubUrl": "https://github.com/mirzatiji87-source/Ayom"}, {"id": "ipos", "title": "iPOS Web V2", "tagline": "Proyek PKL: mengubah aplikasi kasir iPos desktop menjadi web.", "description": "Proyek PKL: mengubah aplikasi kasir iPos desktop menjadi web.", "category": "fullstack", "tags": ["Laravel", "React", "TypeScript"], "metrics": "202 test otomatis lulus", "featured": true, "version": "", "lastUpdated": "2026", "highlights": ["202 test otomatis lulus"], "githubUrl": "https://github.com/mirzatiji87-source/IPOS_WEB_V2"}, {"id": "ngapak", "title": "NGAPAK CODE AI", "tagline": "Asisten AI \"Mas Koding\" yang menjelaskan error dalam Bahasa Indonesia atau dialek Ngapak, dengan kuis coding.", "description": "Asisten AI \"Mas Koding\" yang menjelaskan error dalam Bahasa Indonesia atau dialek Ngapak, dengan kuis coding.", "category": "fullstack", "tags": ["Python Flask", "Gemini API", "React"], "metrics": "Top 100 #JuaraVibeCoding", "featured": true, "version": "", "lastUpdated": "2026", "highlights": ["Top 100 #JuaraVibeCoding"]}, {"id": "pelet", "title": "Pelet Bento", "tagline": "Pemesanan open trip pendakian dengan unggah bukti transfer dan dasbor admin.", "description": "Pemesanan open trip pendakian dengan unggah bukti transfer dan dasbor admin.", "category": "fullstack", "tags": ["Laravel 12", "Blade", "MySQL"], "metrics": "Laravel 12", "featured": true, "version": "", "lastUpdated": "2026", "highlights": ["Laravel 12"], "githubUrl": "https://github.com/mirzatiji87-source/pelet-bento"}, {"id": "win98", "title": "Portofolio Windows 98", "tagline": "Portofolio bergaya desktop Windows 98.", "description": "Portofolio bergaya desktop Windows 98.", "category": "frontend", "tags": ["React", "TypeScript"], "metrics": "Desktop interaktif", "featured": true, "version": "", "lastUpdated": "2026", "highlights": ["Desktop interaktif"], "githubUrl": "https://github.com/mirzatiji87-source/example_tmplate_window98"}],
    skillsTabs: {
      general: "Umum",
      devices: "Device Manager (Keahlian)",
      performance: "Tolok Ukur Performa",
      environment: "Variabel Lingkungan"
    },
    skillCategories: [{"id": "frontend", "name": "Frontend", "icon": "monitor", "driverVersion": "", "status": "Berfungsi Normal", "skills": [{"name": "React + TypeScript", "level": 0, "experience": "Dipakai di proyek", "details": "Ayom, iPOS"}, {"name": "Tailwind CSS", "level": 0, "experience": "Dipakai di proyek", "details": "Hampir semua proyek web"}]}, {"id": "backend", "name": "Backend", "icon": "monitor", "driverVersion": "", "status": "Berfungsi Normal", "skills": [{"name": "Laravel", "level": 0, "experience": "Dipakai di proyek", "details": "Ayom, iPOS, Pelet Bento"}, {"name": "MySQL", "level": 0, "experience": "Dipakai di proyek", "details": "Ayom, Pelet Bento"}, {"name": "Git & GitHub", "level": 0, "experience": "Dipakai di proyek", "details": "Version control proyek"}]}, {"id": "learning", "name": "Sedang Belajar", "icon": "monitor", "driverVersion": "", "status": "Berfungsi Normal", "skills": [{"name": "Python", "level": 0, "experience": "Sedang belajar", "details": "Fondasi menuju machine learning"}, {"name": "Generative AI", "level": 0, "experience": "Sedang belajar", "details": "Gemini API (NGAPAK CODE AI)"}]}],
    career: [{"period": "8 Des 2026 - 31 Mar 2027", "role": "Peserta PKL, Web Developer", "company": "PT Dieng Cyber", "location": "", "type": "Magang (PKL)", "achievements": ["Mengonversi aplikasi iPos dari desktop ke web (sedang berjalan)"], "technologies": ["Laravel", "React", "TypeScript"]}],
    education: [{"degree": "Rekayasa Perangkat Lunak (RPL)", "institution": "SMK Negeri 1 Wonosobo", "period": "2024 - 2027", "details": ""}],
    certifications: [{"name": "Top 100 #JuaraVibeCoding (NGAPAK CODE AI)", "issuer": "Google Developer Groups", "year": "2026", "badgeId": "JVC2605-F323-K4BH"}, {"name": "Grand Finalist, Business Plan Competition (Ayom)", "issuer": "Jagoan Hosting Innovation Competition", "year": "2026", "badgeId": "Top 20 nasional"}],
    aboutContent: "Halo! Saya Mirza Maulana, siswa Rekayasa Perangkat Lunak (RPL) yang tertarik pada Web Development dan Artificial Intelligence.\n\nBagi saya, membangun aplikasi bukan sekadar menulis kode, tetapi juga memahami masalah, merancang solusi, dan menciptakan sesuatu yang bermanfaat.\n\nSaat ini saya mengembangkan kemampuan web dan Generative AI, lewat proyek seperti Ayom dan Ngapak Code AI.\n\nCurrently learning, building, and exploring the possibilities of technology.",
    terminal: {
      bootText: `Microsoft(R) Windows 98 Second Edition
(C)Copyright Microsoft Corp 1981-1998. Portofolio Mirza Maulana.

Ketik 'help' untuk daftar perintah yang tersedia.
Ketik 'fastcv' untuk membuka ringkasan CV rekruter.
Ketik 'projects' untuk melihat daftar proyek.`,
      prompt: "C:\\MIRZA_MAULANA>",
      helpText: `PERINTAH YANG TERSEDIA:
-----------------------------------------------------------
  help         - Menampilkan bantuan dan daftar perintah
  fastcv       - Membuka jendela CV Ringkas 1 Halaman
  projects     - Membuka Windows Explorer Proyek
  skills       - Membuka Device Manager (Keahlian)
  whoami       - Menampilkan ringkasan profil pengembang
  contact      - Menampilkan informasi kontak dan tautan
  clear / cls  - Membersihkan layar terminal
  date         - Menampilkan waktu sistem saat ini
  cat <file>   - Membaca file (contoh: 'cat resume.txt')
  shutdown     - Membuka dialog matikan komputer
-----------------------------------------------------------`,
      whoamiText: "Mirza Maulana\nWeb Developer, menuju AI Engineer\nWonosobo, Jawa Tengah\nMencari kerja dan proyek freelance",
      contactText: "Email: mirzamaulanaa6@gmail.com\nInstagram: _mirzaaaa_\nLinkedIn: linkedin.com/in/mirza-maulana-506717391\nGitHub: github.com/mirzatiji87-source",
      commandNotFound: "Perintah tidak dikenali: '{cmd}'. Ketik 'help' untuk daftar perintah."
    },
    clippyKnowledge: [{"keywords": ["rekrut", "hire", "gaji", "kerja", "job", "freelance", "work"], "response": "Mencari kerja dan proyek freelance.\nEmail: mirzamaulanaa6@gmail.com\nInstagram: _mirzaaaa_\nLinkedIn: linkedin.com/in/mirza-maulana-506717391\nGitHub: github.com/mirzatiji87-source"}, {"keywords": ["proyek", "project", "karya", "ayom", "ipos", "ngapak"], "response": "Ayom, iPOS Web V2, NGAPAK CODE AI, Pelet Bento, Portofolio Windows 98."}, {"keywords": ["skill", "keahlian", "stack", "react", "laravel", "python"], "response": "Laravel, React + TypeScript, Tailwind, MySQL, Git. Sedang belajar Python dan AI."}, {"keywords": ["kontak", "contact", "email", "hubungi", "instagram"], "response": "Email: mirzamaulanaa6@gmail.com\nInstagram: _mirzaaaa_\nLinkedIn: linkedin.com/in/mirza-maulana-506717391\nGitHub: github.com/mirzatiji87-source"}, {"keywords": ["sertifikat", "certificate", "lomba", "award", "prestasi"], "response": "Top 100 #JuaraVibeCoding (2026); Grand Finalist JHIC 2026, Top 20 nasional."}]
  },
  en: {
    languageName: "English",
    langCode: "en",
    flag: "🇺🇸",
    personal: {
      name: "Mirza Maulana",
      handle: "@mirza_maulana",
      title: "Web Developer, working towards AI Engineer",
      email: "mirzamaulanaa6@gmail.com",
      location: "Wonosobo, Jawa Tengah",
      status: "Looking for jobs and freelance work",
      bio: "Hello! I'm Mirza Maulana, a Software Engineering student interested in Web Development and Artificial Intelligence.",
      github: "https://github.com/mirzatiji87-source",
      linkedin: "https://www.linkedin.com/in/mirza-maulana-506717391/",
      systemSpecs: {
        os: "Microsoft Windows 98 Second Edition v4.10.2222 A",
        cpu: "Intel Core i7 / AMD Ryzen (Workstation Mode)",
        memory: "32.0 GB RAM",
        graphics: "Integrated High-Resolution Display Adapter",
        systemType: "64-bit Architecture Computer System",
      }
    },
    ui: {
      start: "Start",
      shutDown: "Shut Down...",
      programs: "Programs",
      documents: "Documents",
      settings: "Settings",
      help: "Help",
      run: "Run...",
      ok: "OK",
      cancel: "Cancel",
      apply: "Apply",
      ready: "Ready",
      address: "Address:",
      search: "Search projects or tags...",
      properties: "Project Properties",
      viewSource: "Source Code",
      launchDemo: "Launch Demo",
      printResume: "Print / Save PDF",
      copyEmail: "Copy Email",
      copied: "Copied Email!",
      soundEnabled: "Sound: On",
      soundDisabled: "Sound: Muted",
      switchLanguage: "Select Language",
      crtFilter: "CRT Screen Effect",
      recruiterFastPass: "⚡ RECRUITER 1-PAGE SUMMARY",
      featured: "Featured",
      highlights: "Key Technical Highlights:",
      fullStackArch: "Full-Stack Architecture:",
      objectsFound: "Object(s) found",
      sendTransmission: "Send Message",
      yourName: "Your Name:",
      yourEmail: "Your Email:",
      subject: "Subject:",
      message: "Message Body:",
      sendMessage: "Send Message",
      messageSent: "Transmission Ready!",
      composeAnother: "Compose Another",
      sendEmailPrompt: "Your default email client has been prepared with this message. You can also reach out directly to:",
      directContact: "Direct Inbox:",
      responseTime: "24h Turnaround",
      clippyTitle: "Office 98 Assistant (Clippy)",
      clippySubtitle: "Mirza Maulana's Portfolio Helper",
      clippyWelcome: "Hi there! It looks like you're browsing Mirza Maulana's portfolio. Can I help you find his 1-page resume, explore featured projects, or check his technical skills?",
      clippyThinking: "Clippy is thinking...",
      askClippyPlaceholder: "Ask Clippy anything about Mirza...",
      quickPrompts: [
        { label: "⚡ Fast Resume", query: "Can I see Mirza's 1-page resume?" },
        { label: "💼 Top Projects", query: "Show me his top featured projects" },
        { label: "⚙️ Core Skills", query: "What are his core technical skills?" },
        { label: "✉️ Hire / Contact", query: "How do I contact or hire Mirza?" },
      ],
      shutdownTitle: "Shut Down Windows 98",
      shutdownPrompt: "What would you like the computer to do?",
      shutdownOption1: "Shut down (Safe power off screen)",
      shutdownOption2: "Restart (Reboot Windows 98 session)",
      shutdownOption3: "Restart in MS-DOS mode",
      safeToTurnOff: "It is now safe to turn off your computer.",
      rebootSystem: "Reboot Windows 98",
    },
    desktopShortcuts: [
      {
        id: 'fast-cv',
        title: 'Fast_CV.pdf',
        icon: 'file-text',
        badge: '1-PAGE',
        badgeColor: 'blue',
        position: { x: 20, y: 20 },
        description: 'Direct 1-page resume optimized for recruiters & engineering leads'
      },
      {
        id: 'projects',
        title: 'Projects_Explorer',
        icon: 'folder-git2',
        badge: '6 Repos',
        badgeColor: 'green',
        position: { x: 20, y: 125 },
        description: 'Explore full-stack web applications, tools & open source'
      },
      {
        id: 'skills',
        title: 'Device_Manager.sys',
        icon: 'cpu',
        badge: 'System OK',
        badgeColor: 'yellow',
        position: { x: 20, y: 230 },
        description: 'View technical stacks, benchmarks & hardware device status'
      },
      {
        id: 'terminal',
        title: 'MS-DOS_Prompt.bat',
        icon: 'terminal',
        position: { x: 20, y: 335 },
        description: 'Interactive command line shell with practical developer utilities'
      },
      {
        id: 'about',
        title: 'README_AboutMe.txt',
        icon: 'file-code',
        position: { x: 125, y: 20 },
        description: 'Career background, engineering philosophy and principles'
      },
      {
        id: 'contact',
        title: 'Mail_Composer.exe',
        icon: 'mail',
        badge: 'Online',
        badgeColor: 'blue',
        position: { x: 125, y: 125 },
        description: 'Get in touch for engineering roles, consulting, or tech chats'
      },
      {
        id: 'media-player',
        title: 'Media_Player.exe',
        icon: 'disc',
        badge: 'Audio',
        badgeColor: 'green',
        position: { x: 125, y: 230 },
        description: 'Classic audio player with real-time waveform spectrum visualizer'
      }
    ],
    projectCategories: [{"id": "all", "label": "All Projects"}, {"id": "fullstack", "label": "Web"}, {"id": "frontend", "label": "Frontend"}],
    projects: [{"id": "ayom", "title": "Ayom", "tagline": "A digital family space: elders protected from scams, parents keep watch, teens learn about money.", "description": "A digital family space: elders protected from scams, parents keep watch, teens learn about money.", "category": "fullstack", "tags": ["Laravel 12", "React", "Inertia", "Tailwind", "MySQL", "Midtrans"], "metrics": "Grand Finalist, national Top 20 (ranked 17th)", "featured": true, "version": "", "lastUpdated": "2026", "highlights": ["Grand Finalist, national Top 20 (ranked 17th)"], "githubUrl": "https://github.com/mirzatiji87-source/Ayom"}, {"id": "ipos", "title": "iPOS Web V2", "tagline": "Internship project: turning the iPos desktop point of sale into a web app.", "description": "Internship project: turning the iPos desktop point of sale into a web app.", "category": "fullstack", "tags": ["Laravel", "React", "TypeScript"], "metrics": "202 automated tests passing", "featured": true, "version": "", "lastUpdated": "2026", "highlights": ["202 automated tests passing"], "githubUrl": "https://github.com/mirzatiji87-source/IPOS_WEB_V2"}, {"id": "ngapak", "title": "NGAPAK CODE AI", "tagline": "AI assistant \"Mas Koding\" that explains errors in Indonesian or the Ngapak dialect, with coding quizzes.", "description": "AI assistant \"Mas Koding\" that explains errors in Indonesian or the Ngapak dialect, with coding quizzes.", "category": "fullstack", "tags": ["Python Flask", "Gemini API", "React"], "metrics": "Top 100 #JuaraVibeCoding", "featured": true, "version": "", "lastUpdated": "2026", "highlights": ["Top 100 #JuaraVibeCoding"]}, {"id": "pelet", "title": "Pelet Bento", "tagline": "Hiking open trip bookings with transfer proof upload and an admin dashboard.", "description": "Hiking open trip bookings with transfer proof upload and an admin dashboard.", "category": "fullstack", "tags": ["Laravel 12", "Blade", "MySQL"], "metrics": "Laravel 12", "featured": true, "version": "", "lastUpdated": "2026", "highlights": ["Laravel 12"], "githubUrl": "https://github.com/mirzatiji87-source/pelet-bento"}, {"id": "win98", "title": "Portofolio Windows 98", "tagline": "A Windows 98 desktop style portfolio.", "description": "A Windows 98 desktop style portfolio.", "category": "frontend", "tags": ["React", "TypeScript"], "metrics": "Interactive desktop", "featured": true, "version": "", "lastUpdated": "2026", "highlights": ["Interactive desktop"], "githubUrl": "https://github.com/mirzatiji87-source/example_tmplate_window98"}],
    skillsTabs: {
      general: "General",
      devices: "Device Manager (Skills)",
      performance: "Performance Benchmarks",
      environment: "Environment Variables"
    },
    skillCategories: [{"id": "frontend", "name": "Frontend", "icon": "monitor", "driverVersion": "", "status": "Working", "skills": [{"name": "React + TypeScript", "level": 0, "experience": "Used in projects", "details": "Ayom, iPOS"}, {"name": "Tailwind CSS", "level": 0, "experience": "Used in projects", "details": "Almost all web projects"}]}, {"id": "backend", "name": "Backend", "icon": "monitor", "driverVersion": "", "status": "Working", "skills": [{"name": "Laravel", "level": 0, "experience": "Used in projects", "details": "Ayom, iPOS, Pelet Bento"}, {"name": "MySQL", "level": 0, "experience": "Used in projects", "details": "Ayom, Pelet Bento"}, {"name": "Git & GitHub", "level": 0, "experience": "Used in projects", "details": "Project version control"}]}, {"id": "learning", "name": "Learning", "icon": "monitor", "driverVersion": "", "status": "Working", "skills": [{"name": "Python", "level": 0, "experience": "Learning", "details": "Foundations towards machine learning"}, {"name": "Generative AI", "level": 0, "experience": "Learning", "details": "Gemini API (NGAPAK CODE AI)"}]}],
    career: [{"period": "8 Dec 2026 - 31 Mar 2027", "role": "Intern, Web Developer", "company": "PT Dieng Cyber", "location": "", "type": "Internship", "achievements": ["Converting the iPos desktop app to the web (in progress)"], "technologies": ["Laravel", "React", "TypeScript"]}],
    education: [{"degree": "Software Engineering (RPL)", "institution": "SMK Negeri 1 Wonosobo", "period": "2024 - 2027", "details": ""}],
    certifications: [{"name": "Top 100 #JuaraVibeCoding (NGAPAK CODE AI)", "issuer": "Google Developer Groups", "year": "2026", "badgeId": "JVC2605-F323-K4BH"}, {"name": "Grand Finalist, Business Plan Competition (Ayom)", "issuer": "Jagoan Hosting Innovation Competition", "year": "2026", "badgeId": "National Top 20"}],
    aboutContent: "Hello! I'm Mirza Maulana, a Software Engineering student interested in Web Development and Artificial Intelligence.\n\nTo me, building an application is not just writing code, but also understanding the problem, designing a solution and creating something useful.\n\nRight now I'm growing my web and Generative AI skills through projects such as Ayom and Ngapak Code AI.\n\nCurrently learning, building, and exploring the possibilities of technology.",
    terminal: {
      bootText: `Microsoft(R) Windows 98 Second Edition
(C)Copyright Microsoft Corp 1981-1998. Mirza Maulana Portfolio.

Type 'help' to display available commands.
Type 'fastcv' to view recruiter 1-page resume.
Type 'projects' to browse software repositories.`,
      prompt: "C:\\MIRZA_MAULANA>",
      helpText: `AVAILABLE COMMANDS:
-----------------------------------------------------------
  help         - Display this help reference
  fastcv       - Open high-speed 1-page Recruiter Resume
  projects     - Open Projects Explorer window
  skills       - Open Device Manager (Skills & Hardware)
  whoami       - Display developer summary and core philosophy
  contact      - Display email and professional links
  clear / cls  - Clear terminal screen buffer
  date         - Print current system timestamp
  cat <file>   - Read file (e.g. 'cat resume.txt')
  shutdown     - Open system shutdown dialog
-----------------------------------------------------------`,
      whoamiText: "Mirza Maulana\nWeb Developer, working towards AI Engineer\nWonosobo, Jawa Tengah\nLooking for jobs and freelance work",
      contactText: "Email: mirzamaulanaa6@gmail.com\nInstagram: _mirzaaaa_\nLinkedIn: linkedin.com/in/mirza-maulana-506717391\nGitHub: github.com/mirzatiji87-source",
      commandNotFound: "Bad command or file name: '{cmd}'. Type 'help' for command list."
    },
    clippyKnowledge: [{"keywords": ["rekrut", "hire", "gaji", "kerja", "job", "freelance", "work"], "response": "Looking for jobs and freelance work.\nEmail: mirzamaulanaa6@gmail.com\nInstagram: _mirzaaaa_\nLinkedIn: linkedin.com/in/mirza-maulana-506717391\nGitHub: github.com/mirzatiji87-source"}, {"keywords": ["proyek", "project", "karya", "ayom", "ipos", "ngapak"], "response": "Ayom, iPOS Web V2, NGAPAK CODE AI, Pelet Bento, Portofolio Windows 98."}, {"keywords": ["skill", "keahlian", "stack", "react", "laravel", "python"], "response": "Laravel, React + TypeScript, Tailwind, MySQL, Git. Currently learning Python and AI."}, {"keywords": ["kontak", "contact", "email", "hubungi", "instagram"], "response": "Email: mirzamaulanaa6@gmail.com\nInstagram: _mirzaaaa_\nLinkedIn: linkedin.com/in/mirza-maulana-506717391\nGitHub: github.com/mirzatiji87-source"}, {"keywords": ["sertifikat", "certificate", "lomba", "award", "prestasi"], "response": "Top 100 #JuaraVibeCoding (2026); Grand Finalist JHIC 2026, national Top 20."}]
  },
};

export const TRANSLATIONS: Record<Language, TranslationData> = { ...base, es: base.en, ja: base.en };

