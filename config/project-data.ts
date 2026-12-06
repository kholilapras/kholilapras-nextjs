export interface ProjectDataBase {
  images: string[]
  technologies: string[]
  platforms?: string[]
  viewCodeUrl?: string
  viewLiveUrl?: string
}

export interface ProjectDataTranslated {
  title: string
  description: string
  category: string
}

export interface ProjectData extends ProjectDataBase, ProjectDataTranslated { }

const projectConfigs: Array<{
  base: {
    images: string[]
    technologies: string[]
    platforms: string[]
    viewCodeUrl?: string
    viewLiveUrl?: string
  }
  translations: {
    en: {
      title: string
      description: string
      category: string
    }
    id: {
      title: string
      description: string
      category: string
    }
  }
}> = [
    // Project 1: FnB Web
    {
      base: {
        images: [
          "/p1/1.png",
          "/p1/2.png",
          "/p1/3.png",
          "/p1/4.png",
          "/p1/5.png",
          "/p1/6.png",
          "/p1/7.png",
          "/p1/8.png",
          "/p1/9.png",
        ],
        technologies: ["HTML", "CSS", "JavaScript", "PHP (Native)", "MySQL"],
        platforms: ["web"],
        viewCodeUrl: "https://github.com/kholilapras/FnB_web",
        viewLiveUrl: "https://github.com/kholilapras/FnB_web",
      },
      translations: {
        en: {
          title: "FnB Web",
          description:
            "FnB Web is a landing page specifically designed to support Micro, Small, and Medium Enterprises (MSMEs) in the food and beverage sector in promoting their products digitally. This website is equipped with a Content Management System (CMS) that allows administrators to easily manage and update the content on the landing page. With a modern design and user-friendly navigation menu, it provides a pleasant experience for visitors and helps increase consumer appeal and reach.",
          category: "Web Development",
        },
        id: {
          title: "FnB Web",
          description:
            "FnB Web adalah landing page yang dirancang khusus untuk mendukung pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) di sektor makanan dan minuman dalam mempromosikan produk mereka secara digital. Website ini dilengkapi dengan Content Management System (CMS) yang memungkinkan pengelola untuk mengatur dan memperbarui konten pada landing page secara mudah.  Dengan tampilan yang modern dan menu navigasi yang mudah, akan memberikan pengalaman yang nyaman bagi pengunjung serta membantu meningkatkan daya tarik dan jangkauan konsumen.",
          category: "Pengembangan Web",
        },
      },
    },

    // Project 2: TasksApp
    {
      base: {
        images: [
          "/p2/1.png",
          "/p2/2.png",
        ],
        technologies: ["Dart", "Flutter", "Supabase", "GetX", "Postman"],
        platforms: ["mobile"],
        viewCodeUrl: "https://github.com/kholilapras/NoteTask",
        viewLiveUrl: "https://drive.google.com/file/d/1hO3rwgRZD-CIptZGQZT2MDiWFHY0YRUH/view?usp=sharing",
      },
      translations: {
        en: {
          title: "NoteTask",
          description:
            "NoteTask is a task and note management application that helps users easily record, organize, and prioritize their daily activities in one place. Featuring automatic Google authentication, task list and detail management, important task marking, and theme options (Dark/Light), NoteTask is designed to enhance productivity with a clean and simple interface.",
          category: "Mobile App",
        },
        id: {
          title: "NoteTask",
          description:
            "NoteTask adalah aplikasi manajemen catatan dan tugas yang memudahkan pengguna mencatat, mengatur, dan memprioritaskan aktivitas harian dalam satu tempat. Dengan fitur autentikasi otomatis Google, manajemen daftar dan detail tugas, penandaan tugas penting, serta pilihan tema (Gelap/Terang), NoteTask dirancang untuk menunjang produktivitas dengan antarmuka yang sederhana.",
          category: "Aplikasi Mobile",
        },
      },
    },

    // Project 3: PlainCashier
    {
      base: {
        images: [
          "/p3/1.png",
          "/p3/2.png",
          "/p3/3.png",
          "/p3/4.png",
          "/p3/5.png",
          "/p3/6.png",
        ],
        technologies: ["Laravel", "TypeScript", "React", "Inertia JS", "Tailwind CSS", "MySQL", "Vite", "Electron"],
        platforms: ["web", "desktop"],
        viewCodeUrl: "https://github.com/kholilapras/PlainCashier",
        viewLiveUrl: "https://github.com/kholilapras/PlainCashier",
      },
      translations: {
        en: {
          title: "PlainCashier",
          description:
            "PlainCashier is a point-of-sale application built using the Laravel framework that can be run on the web or as a desktop application using Electron. This application is designed to simplify sales transactions with features such as a user-friendly cashier interface, product management (name, price, and stock), automatic stock calculation, total purchase summary, and payment processing. In addition, users can add products manually or import them via CSV files.",
          category: "Web & Desktop App",
        },
        id: {
          title: "PlainCashier",
          description:
            "PlainCashier adalah aplikasi kasir menggunakan framework Laravel yang dapat dijalankan melalui web maupun sebagai aplikasi desktop menggunakan Electron. Aplikasi ini dirancang untuk mempermudah proses transaksi penjualan dengan fitur antarmuka kasir yang sederhana, manajemen produk (nama, harga, dan stok), perhitungan otomatis stok, total belanja serta pembayaran. Selain itu, pengguna dapat menambahkan produk secara manual maupun melalui impor file CSV.",
          category: "Web & Desktop App",
        },
      },
    },

    // Project 4: QuotaPick
    {
      base: {
        images: [
          "/p4/2.png",
          "/p4/1.png",
        ],
        technologies: ["JavaScript (Vanilla)", "HTML", "Bootstrap"],
        platforms: ["web"],
        viewCodeUrl: "https://github.com/kholilapras/QuotaPick",
        viewLiveUrl: "https://repakinet.vercel.app/",
      },
      translations: {
        en: {
          title: "QuotaPick",
          description:
            "QuotaPick is a web application that helps users choose the most efficient internet data package using the TOPSIS method (Technique for Order Preference by Similarity to Ideal Solution). Users can input package details such as data quota (GB), price (Rp), validity period (days), and an description.",
          category: "Web Development",
        },
        id: {
          title: "QuotaPick",
          description:
            "QuotaPick adalah aplikasi web yang membantu pengguna memilih paket internet terbaik berdasarkan metode perhitungan TOPSIS (Technique for Order Preference by Similarity to Ideal Solution). Pengguna dapat memasukkan data paket seperti kuota (GB), harga (Rp), masa aktif (hari), dan keterangan.",
          category: "Pengembangan Web",
        },
      },
    },

    // Project 5: Network Speed Live
    {
      base: {
        images: [
          "/p5/1.png",
        ],
        technologies: ["Python"],
        platforms: ["desktop"],
        viewCodeUrl: "https://github.com/kholilapras/NetworkSpeedLive",
        viewLiveUrl: "https://github.com/kholilapras/NetworkSpeedLive/releases",
      },
      translations: {
        en: {
          title: "Network Speed Live",
          description:
            "Network Speed Live is a lightweight desktop application for monitoring internet speed in real time. It displays download and upload speeds through a small, transparent overlay on the screen. The app includes a system tray icon for quick access and can run automatically when the computer starts. Network Speed Live is available as a (.exe) file and is specifically designed as a real-time network speed overlay for Windows 11.",
          category: "Desktop",
        },
        id: {
          title: "Network Speed Live",
          description:
            "Network Speed Live adalah aplikasi desktop ringan untuk memantau kecepatan internet secara langsung. Aplikasi ini menampilkan kecepatan unduh dan unggah melalui tampilan kecil yang transparan di layar. Dilengkapi dengan ikon di system tray untuk akses cepat, serta bisa berjalan otomatis saat komputer dinyalakan. Network Speed Live hadir dalam bentuk file (.exe) dan dirancang khusus sebagai overlay kecepatan jaringan real-time untuk Windows 11.",
          category: "Desktop",
        },
      },
    },

    // Project 6: AutoBellSchedule
    {
      base: {
        images: [
          "/p6/1.png",
        ],
        technologies: ["Python"],
        platforms: ["desktop"],
        viewCodeUrl: "https://github.com/kholilapras/AutoBellSchedule",
        viewLiveUrl: "https://github.com/kholilapras/AutoBellSchedule/releases",
      },
      translations: {
        en: {
          title: "Auto Bell Schedule",
          description:
            "AutoBellSchedule is a desktop application used to automatically manage bell schedules. Users can specify the time, day, activity name, and sound file to be played, ensuring the bell rings on time without manual operation.",
          category: "Desktop",
        },
        id: {
          title: "Auto Bell Schedule",
          description:
            "AutoBellSchedule merupakan aplikasi desktop yang digunakan untuk mengelola jadwal bel secara otomatis. Pengguna dapat menentukan waktu, hari, nama kegiatan, serta file suara yang akan diputar, sehingga proses pembunyian bel dapat berlangsung tepat waktu tanpa pengoperasian manual.",
          category: "Desktop",
        },
      },
    },

    // Project 7: ARSIKA
    {
      base: {
        images: [
          "/p7/1.png",
          "/p7/2.png",
          "/p7/3.png",
        ],
        technologies: ["Laravel 12", "PHP", "Typescript", "React", "Inertia.JS", "Vite", "shadcn/UI", "Tailwind CSS", "MySQL"],
        platforms: ["web"],
        viewCodeUrl: "https://github.com/kholilapras/arsika",
        viewLiveUrl: "https://github.com/kholilapras/arsika",
      },
      translations: {
        en: {
          title: "ARSIKA",
          description:
            "ARSIKA is a website-based document archive management information system developed to assist Telkom University's Quality Assurance, Planning, and Learning Development Unit in centralizing and structured quality document management. The system focuses on Strategic Plan and Management Contract management, from storing, searching, and managing target and achievement data to uploading, downloading, and printing supporting documents.",
          category: "Web Development",
        },
        id: {
          title: "ARSIKA",
          description:
            "ARSIKA merupakan sistem informasi pengelolaan arsip dokumen berbasis website yang dikembangkan untuk membantu Unit Satuan Penjaminan Mutu, Perencanaan, dan Pengembangan Pembelajaran Universitas Telkom dalam mengelola dokumen mutu secara terpusat dan terstruktur. Sistem ini berfokus pada pengelolaan Rencana Strategis dan Kontrak Manajemen, mulai dari penyimpanan, pencarian, pengelolaan data target dan capaian, hingga unggah, unduh, dan pencetakan dokumen pendukung.",
          category: "Pengembangan Web",
        },
      },
    },


    // Project 8: BlockBlastSmart
    {
      base: {
        images: [
          "/p8/1.png",
          "/p8/2.png",
        ],
        technologies: ["Next JS", "React", "Tailwind CSS"],
        platforms: ["web"],
        viewCodeUrl: "https://github.com/kholilapras/BlockBlastSmart",
        viewLiveUrl: "https://block-blast-smart.vercel.app/",
      },
      translations: {
        en: {
          title: "BlockBlastSmart",
          description:
            "Block Blast Smart adalah website yang membantu pengguna menemukan strategi penempatan blok secara optimal dalam permainan Block Blast. Pengguna dapat menggambar pola pada papan utama (Main Board), menentukan tiga bentuk blok (Block Board), kemudian sistem menganalisis dan memberikan rekomendasi posisi penempatan blok secara bertahap untuk menyelesaikan baris atau kolom serta memaksimalkan ruang pada papan permainan.",
          category: "Web Development",
        },
        id: {
          title: "BlockBlastSmart",
          description:
            "Block Blast Smart is a web-based application that helps users find optimal block placement strategies in the Block Blast game. Users can draw patterns on the main board, define three block shapes on the Block Board, and let the system analyze and recommend step-by-step block placements to clear rows or columns and maximize available space on the game board",
          category: "Pengembangan Web",
        },
      },
    },

    // Project 9: 
    {
      base: {
        images: [
          "/p9/1.png",
          "/p9/2.png",
        ],
        technologies: ["Flutter", "Supabase", "GetX", "Postman"],
        platforms: ["mobile"],
        viewCodeUrl: "https://github.com/kholilapras/KenaliPotensi",
        viewLiveUrl: "#",
      },
      translations: {
        en: {
          title: "Kenali Potensi",
          description:
            "Kenali Potensi app is designed to help users discover their potential through interest and aptitude tests. The application provides an interest and aptitude testing feature consisting of a series of questions to identify users' interests and preferences. In addition, it includes daily progress tracking, achievement statistics, a leaderboard, and activity monitoring through a streak system. Test results are presented in the form of statistics and visual charts to provide an overview of users' interest and aptitude profiles. This application is developed to support the process of self-discovery through activities and periodic evaluations.",
          category: "Mobile App",
        },
        id: {
          title: "Kenali Potensi",
          description:
            "Aplikasi Kenali Potensi dirancang untuk membantu pengguna mengenali potensi diri melalui tes minat dan bakat. Aplikasi menyediakan fitur tes minat bakat dengan serangkaian pertanyaan untuk mengidentifikasi kecenderungan minat pengguna. Selain itu, terdapat fitur progress harian, statistik pencapaian, papan peringkat, dan pemantauan aktivitas melalui sistem streak. Hasil tes ditampilkan dalam bentuk statistik dan visualisasi diagram untuk memberikan gambaran mengenai komposisi minat dan bakat pengguna. Aplikasi ini dikembangkan untuk mendukung proses pengenalan potensi diri melalui aktivitas dan evaluasi yang dapat dilakukan secara berkala",
          category: "Aplikasi Mobile",
        },
      },
    },

    // Project 10: 
    {
      base: {
        images: [
          "/p10/1.png",
        ],
        technologies: ["Kotlin", "AndroidSDK", "Gradle", "JUnit", "SQLite"],
        platforms: ["mobile"],
        viewCodeUrl: "https://github.com/kholilapras/TimerTap",
        viewLiveUrl: "#",
      },
      translations: {
        en: {
          title: "TimerTap",
          description:
            "TimerTap is an Android application developed using Kotlin, designed to automatically execute taps at a specific time set by the user. The application allows users to configure target times with millisecond precision, provides quick time-setting options (Quick Set), and displays a countdown before the tapping process begins. With its minimalist interface, TimerTap helps users perform automated and scheduled taps through Android's Accessibility Service.",
          category: "Mobile App",
        },
        id: {
          title: "TimerTap",
          description:
            "TimerTap adalah aplikasi Android berbasis Kotlin yang dirancang untuk menjalankan fitur automatic tap secara otomatis pada waktu yang telah ditentukan pengguna. Aplikasi ini memungkinkan pengguna mengatur target waktu secara presisi hingga milidetik, menyediakan pengaturan waktu cepat (Quick Set), serta menampilkan hitung mundur sebelum proses tap dijalankan. Dengan antarmuka minimalis, aplikasi ini membantu pengguna melakukan tap secara otomatis dan terjadwal melalui fitur Accessibility Service Android.",
          category: "Aplikasi Mobile",
        },
      },
    },

    // Project 11: 
    {
      base: {
        images: [
          "/p11/1.png",
        ],
        technologies: ["Flutter", "Golang", "Gin", "JWT", "Geolocator", "Firebase FCM", "PostgreeSQL"],
        platforms: ["mobile"],
        viewCodeUrl: "#",
        viewLiveUrl: "#",
      },
      translations: {
        en: {
          title: "Kabita Mart Group ESS",
          description:
            "Kabita Mart Group ESS (Employee Self-Service) is an employee self-service application designed to simplify access to employee information and administrative services. The application provides features such as GPS-based attendance with real-time photo capture, work schedule information, payroll and payslip management, as well as reporting important information to supervisors.",
          category: "Mobile App",
        },
        id: {
          title: "Kabita Mart Group ESS",
          description:
            "Kabita Mart Group ESS (Employee Self-Service) adalah aplikasi layanan mandiri karyawan yang dirancang untuk memudahkan akses informasi dan administrasi. Aplikasi ini menyediakan fitur absensi berbasis GPS dan foto langsung, informasi jadwal kerja, manajemen gaji dan slip gaji, serta pelaporan informasi penting kepada supervisor.",
          category: "Aplikasi Mobile",
        },
      },
    },

  ]

// Generate projects from configurations
export const projects: Record<"en" | "id", ProjectData[]> = {
  en: projectConfigs.map((config) => ({
    ...config.base,
    ...config.translations.en,
  })),
  id: projectConfigs.map((config) => ({
    ...config.base,
    ...config.translations.id,
  })),
}

// Helper function to get project by index (useful for direct access)
export function getProject(language: "en" | "id", index: number): ProjectData | undefined {
  return projects[language][index]
}

// Helper function to get all projects for a language
export function getProjects(language: "en" | "id"): ProjectData[] {
  return projects[language]
}

// Helper function to add new project (for future use)
export function createProject(
  baseData: ProjectDataBase,
  translations: Record<"en" | "id", ProjectDataTranslated>,
): Record<"en" | "id", ProjectData> {
  return {
    en: { ...baseData, ...translations.en },
    id: { ...baseData, ...translations.id },
  }
}

// Helper function to add new project using the new structure
export function addProjectConfig(config: {
  base: {
    images: string[]
    technologies: string[]
    platforms: string[]
    viewCodeUrl?: string
    viewLiveUrl?: string
  }
  translations: Record<"en" | "id", ProjectDataTranslated>
}) {
  projectConfigs.push(config)
  // Regenerate projects object
  return {
    en: projectConfigs.map((c) => ({ ...c.base, ...c.translations.en })),
    id: projectConfigs.map((c) => ({ ...c.base, ...c.translations.id })),
  }
}
