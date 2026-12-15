import {isLocalPreview} from "./previewMode";
export const LANGUAGE_STORAGE_KEY = "berkant-portfolio-language";

export const uiCopy = {
  en: {
    meta: {
      routes: {
        "/": {
          title: "Berkant Kubat — Java Backend Developer",
          description:
            "Berkant Kubat, Java backend developer. Spring Boot services for connected vehicles, REST API performance and personal projects."
        },
        "/technologies": {
          title: "Technologies — Berkant Kubat",
          description:
            "An interactive index of the technologies Berkant Kubat uses."
        },
        "/projects": {
          title: "Projects — Berkant Kubat",
          description:
            "Java projects by Berkant Kubat, including ReelShelf, Fund Search and Randevio, with design decisions and source code."
        },
        "/experience": {
          title: "Experience — Berkant Kubat",
          description:
            "Berkant Kubat’s professional software engineering experience at Comodif and Otoparcasan."
        },
        "/about": {
          title: "About — Berkant Kubat",
          description:
            "Background and education of software engineer Berkant Kubat."
        },
        "/contact": {
          title: "Contact — Berkant Kubat",
          description:
            "Email, GitHub, LinkedIn and résumé links for Berkant Kubat."
        }
      },
      notFound: {
        title: "Page not found — Berkant Kubat",
        description: "The requested page could not be found."
      }
    },
    language: {
      label: "Language",
      english: "Switch to English",
      turkish: "Türkçeye geç"
    },
    theme: {
      label: "Theme",
      warmDark: "Dark",
      warmDarkAria: "Use dark theme",
      paperLight: "Light",
      paperLightAria: "Use light theme"
    },
    skipLink: "Skip to content",
    primaryNavigationLabel: "Primary navigation",
    routeLabel: "Current route",
    navigation: {
      home: "Home",
      technologies: "Technologies",
      projects: "Projects",
      experience: "Experience",
      about: "About",
      contact: "Contact"
    },
    resume: "Résumé",
    home: {
      profileLinksLabel: "Public profiles",
      status: "Open to work",
      role: "Java Backend Developer",
      workLink: "Work history",
      intro:
        "I build APIs with Java and Spring Boot. At Comodif, I worked on vehicle tracking services for AracımCepte.",
      cta: "View projects",
      stackTitle: "Explore the layers",
      stackList: "Core technologies",
      layers: [
        {
          label: "Services",
          title: "Java & Spring Boot",
          body: "I built REST endpoints for connected vehicles. To speed up one endpoint, I loaded independent data in parallel and cached repeated reads."
        },
        {
          label: "Events",
          title: "Processing vehicle data",
          body: "I worked on an existing telemetry service. I wrote handlers to persist vehicle data and set up alerts for delays in processing."
        },
        {
          label: "Storage",
          title: "Cassandra & PostgreSQL",
          body: "I wrote handlers to store vehicle telemetry in Cassandra and tuned PostgreSQL queries for a REST API."
        }
      ],
      more: "View all projects",
      notes: "Selected projects",
      work: "Work experience",
      history: "View experience",
      contact: "Get in touch",
      download: "Download résumé (PDF)",
      copy: "Copy email address",
      copied: "Email copied",
      select: "Select the address to copy it",
      layerPrev: "Previous layer",
      layerNext: "Next layer"
    },
    technologies: {
      route: "/technologies",
      kicker: "03   /   Toolkit",
      title: "Technologies",
      intro: "Spin the dial or pick a tool below to see where I used it.",
      toolkit: "Additional tools",
      explorerLabel: "Interactive technology explorer"
    },
    projects: {
      route: "/projects",
      kicker: "02   /   Work",
      title: "Selected Projects",
      intro: "Java services, personal tools and web projects.",
      archiveLabel: "Project index",
      mediaLabel: "Project media",
      detailsLabel: "Overview",
      technologyLabel: "Technologies used",
      sourceLabel: "Sources",
      proofLabel: "Design decision",
      architectureLabel: "Architecture flow",
      pauseMotion: "Pause ReelShelf motion preview",
      playMotion: "Play ReelShelf motion preview",
      pauseLabel: "Pause",
      playLabel: "Play",
      allProjects: "More on GitHub",
      openPreview: "Enlarge image"
    },
    experience: {
      route: "/experience",
      kicker: "01   /   Work history",
      title: "Experience",
      intro:
        "My work spans connected vehicles at Comodif and e-commerce integrations at Otoparcasan.",
      timelineLabel: "Professional timeline",
      contributionLabel: "My work",
      technologyLabel: "Technologies",
      productsLabel: "Products I supported",
      externalProduct: "Google Play"
    },
    about: {
      route: "/about",
      kicker: "04   /   Profile",
      title: "About",

      intro: "I’m Berkant. I build backend services with Java and Spring Boot.",
      storyLabel: "My story",
      signatureLabel: "Handwritten Berkant signature",
      locationLabel: "Location",
      educationLabel: "Education",
      story: [
        "I spent two years and four months building vehicle tracking services at Comodif. I wrote code to read vehicle data from Kafka and store it in Cassandra.",
        "I wanted to put the films I watched and the books I read on the same shelf. That’s how I started",
        "."
      ],
      skyLabel: "Samsun coast",
      skyModes: ["Day", "Local time", "Night"],
      now: "Currently exploring",
      interests: ["System design", "AWS", "Interface design"],
      courses: "Selected courses"
    },
    contact: {
      route: "/contact",
      kicker: "05   /   Contact",
      title: "Contact",
      intro: "I’m open to Java backend roles in Türkiye.",
      directoryLabel: "Contact directory",
      emailLabel: "Email",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      resumeLabel: "Résumé",
      locationLabel: "Location",
      preferred: "Email works best"
    },
    notFound: {
      code: "404 / route.not_found",
      title: "This route does not exist.",
      copy: "The address may have changed, or the page may no longer be available.",
      action: "Return to index"
    },
    footer: {
      note: "Samsun, Türkiye",
      backToTop: "Back to top ↑"
    },
    aria: {
      home: "Berkant Kubat home",
      googlePlaySuffix: " on Google Play",
      technologyIcon: " technology icon",
      projectArchitecture: " architecture flow",
      dockSymbol: "Route symbol"
    },
    menu: "Menu",
    close: "Close"
  },
  tr: {
    meta: {
      routes: {
        "/": {
          title: "Berkant Kubat — Java Backend Developer",
          description:
            "Berkant Kubat’ın Java ve Spring Boot ile geliştirdiği araç takip servisleri, REST API çalışmaları ve kişisel projeleri."
        },
        "/technologies": {
          title: "Teknolojiler — Berkant Kubat",
          description:
            "Berkant Kubat'ın kullandığı teknolojilerin etkileşimli dizini."
        },
        "/projects": {
          title: "Projeler — Berkant Kubat",
          description:
            "ReelShelf, Fund Search ve Randevio başta olmak üzere projelerim, teknik kararlarım ve kaynak kodları."
        },
        "/experience": {
          title: "Deneyim — Berkant Kubat",
          description:
            "Comodif’te araç telemetrisi ve Otoparcasan’da e-ticaret entegrasyonu üzerine yaptığım çalışmalar."
        },
        "/about": {
          title: "Hakkımda — Berkant Kubat",
          description: "Yazılım mühendisi Berkant Kubat'ın geçmişi ve eğitimi."
        },
        "/contact": {
          title: "İletişim — Berkant Kubat",
          description:
            "Berkant Kubat'ın e-posta, GitHub, LinkedIn ve CV bağlantıları."
        }
      },
      notFound: {
        title: "Sayfa bulunamadı — Berkant Kubat",
        description: "İstenen sayfa bulunamadı."
      }
    },
    language: {
      label: "Dil",
      english: "İngilizceye geç",
      turkish: "Türkçeye geç"
    },
    theme: {
      label: "Tema",
      warmDark: "Koyu",
      warmDarkAria: "Koyu temayı kullan",
      paperLight: "Açık",
      paperLightAria: "Açık temayı kullan"
    },
    skipLink: "İçeriğe geç",
    primaryNavigationLabel: "Ana navigasyon",
    routeLabel: "Geçerli rota",
    navigation: {
      home: "Ana sayfa",
      technologies: "Teknolojiler",
      projects: "Projeler",
      experience: "Deneyim",
      about: "Hakkımda",
      contact: "İletişim"
    },
    resume: "Özgeçmiş",
    home: {
      profileLinksLabel: "Herkese açık profiller",
      status: "İş görüşmelerine açığım",
      role: "Java Backend Developer",
      workLink: "İş geçmişi",
      intro:
        "Java ve Spring Boot ile API geliştiriyorum. Comodif’te AracımCepte’nin araç takip servisleri üzerinde çalıştım.",
      cta: "Projeleri gör",
      stackTitle: "Katmanları incele",
      stackList: "Kullandığım teknolojiler",
      layers: [
        {
          label: "Servisler",
          title: "Java & Spring Boot",
          body: "Bağlantılı araçlar için REST servisleri geliştirdim. Bir uç noktayı hızlandırmak için bağımsız verileri paralel yükledim ve sık okunan verileri önbelleğe aldım."
        },
        {
          label: "Olaylar",
          title: "Araç verilerinin işlenmesi",
          body: "Mevcut telemetri servisinde araç verilerini kaydeden bileşenler geliştirdim. Veriler geç işlendiğinde ekibe haber veren uyarılar kurdum."
        },
        {
          label: "Depolama",
          title: "Cassandra & PostgreSQL",
          body: "Araç verilerini Cassandra’ya kaydeden işleyiciler yazdım. REST API’nin kullandığı PostgreSQL sorgularını iyileştirdim."
        }
      ],
      more: "Tüm projeler",
      notes: "Seçili projeler",
      work: "İş deneyimi",
      history: "Deneyimi incele",
      contact: "İletişime geç",
      download: "Özgeçmişi indir (PDF)",
      copy: "E-posta adresini kopyala",
      copied: "E-posta kopyalandı",
      select: "Kopyalamak için adresi seç",
      layerPrev: "Önceki katman",
      layerNext: "Sonraki katman"
    },
    technologies: {
      route: "/technologies",
      kicker: "03   /   Araçlar",
      title: "Teknolojiler",
      intro:
        "Kadranı çevir veya listeden bir araç seç. Nerede kullandığımı gör.",
      toolkit: "Diğer araçlar",
      explorerLabel: "Teknoloji kategorileri"
    },
    projects: {
      route: "/projects",
      kicker: "02   /   Portföy",
      title: "Seçili projeler",
      intro: "Java servisleri, kişisel araçlar ve web projeleri.",
      archiveLabel: "Proje dizini",
      mediaLabel: "Proje medyası",
      detailsLabel: "Genel bakış",
      technologyLabel: "Kullanılan teknolojiler",
      sourceLabel: "Kaynaklar",
      proofLabel: "Teknik karar",
      architectureLabel: "Mimari akış",
      pauseMotion: "ReelShelf hareketli önizlemesini durdur",
      playMotion: "ReelShelf hareketli önizlemesini oynat",
      pauseLabel: "Durdur",
      playLabel: "Oynat",
      allProjects: "GitHub’daki diğer projeler",
      openPreview: "Görseli büyüt"
    },
    experience: {
      route: "/experience",
      kicker: "01   /   İş geçmişi",
      title: "Deneyim",
      intro:
        "Comodif’te bağlantılı araç servisleri, Otoparcasan’da e-ticaret entegrasyonları geliştirdim.",
      timelineLabel: "Profesyonel zaman çizelgesi",
      contributionLabel: "Yaptığım çalışmalar",
      technologyLabel: "Teknolojiler",
      productsLabel: "Destek verdiğim ürünler",
      externalProduct: "Google Play"
    },
    about: {
      route: "/about",
      kicker: "04   /   Profil",
      title: "Hakkımda",

      intro:
        "Ben Berkant. Java ve Spring Boot ile backend servisleri geliştiriyorum.",
      storyLabel: "Hikâyem",
      signatureLabel: "El yazısıyla Berkant imzası",
      locationLabel: "Konum",
      educationLabel: "Eğitim",
      story: [
        "Comodif’te iki yıl dört ay araç takip servisleri geliştirdim. Kafka’dan gelen araç verilerini Cassandra’ya kaydeden bileşenler yazdım.",
        "İzlediğim filmlerle okuduğum kitapları aynı rafta görmek istedim.",
        " böyle başladı."
      ],
      skyLabel: "Samsun kıyısı",
      skyModes: ["Gündüz", "Şimdi", "Gece"],
      now: "Şu sıralar",
      interests: ["Sistem tasarımı", "AWS", "Arayüz tasarımı"],
      courses: "Seçili eğitimler"
    },
    contact: {
      route: "/contact",
      kicker: "05   /   Bağlantılar",
      title: "İletişim",
      intro: "Türkiye’de Java backend pozisyonlarına açığım.",
      directoryLabel: "İletişim dizini",
      emailLabel: "E-posta",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      resumeLabel: "CV",
      locationLabel: "Konum",
      preferred: "Bana e-posta ile ulaşabilirsiniz"
    },
    notFound: {
      code: "404 / rota.bulunamadi",
      title: "Bu sayfa bulunamadı.",
      copy: "Adres değişmiş veya sayfa artık kullanılamıyor olabilir.",
      action: "Ana sayfaya dön"
    },
    footer: {
      note: "Samsun, Türkiye",
      backToTop: "Yukarı dön ↑"
    },
    aria: {
      home: "Berkant Kubat ana sayfa",
      googlePlaySuffix: " Google Play sayfası",
      technologyIcon: " teknoloji ikonu",
      projectArchitecture: " mimari akışı",
      dockSymbol: "Rota sembolü"
    },
    menu: "Menü",
    close: "Kapat"
  }
};

export const resolveInitialLanguage = (savedLanguage, deviceLanguage) => {
  if (savedLanguage === "en" || savedLanguage === "tr") {
    return savedLanguage;
  }

  return deviceLanguage?.toLowerCase().startsWith("tr") ? "tr" : "en";
};

export const getInitialLanguage = () => {
  if (typeof window === "undefined") {
    return "en";
  }

  let savedLanguage;

  try {
    savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    // Storage may be unavailable in privacy-focused browser contexts.
  }

  const deviceLanguage = isLocalPreview
    ? "tr"
    : window.navigator?.languages?.[0] || window.navigator?.language;

  return resolveInitialLanguage(savedLanguage, deviceLanguage);
};
