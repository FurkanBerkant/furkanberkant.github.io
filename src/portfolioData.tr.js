export const profileTr = {
  location: "Samsun, Türkiye"
};

export const engineeringFocusTr = [
  {
    value: "API",
    label: "Backend mühendisliği",
    detail: "Java, Spring Boot, mikroservisler ve eşzamanlı çalışan sistemler"
  },
  {
    value: "VERİ",
    label: "Olay güdümlü sistemler",
    detail: "Kafka, gRPC, PostgreSQL, Cassandra ve Redis"
  },
  {
    value: "OPS",
    label: "Dağıtım ve izleme",
    detail: "Docker, Kubernetes, Helm, Argo CD ve gözlemlenebilirlik"
  }
];

export const technologyEvidenceTr = {
  java: "Comodif’te araç takip servisleri geliştirdim. ReelShelf’te Java 17, Fund Search’te Java 21 kullandım.",
  spring:
    "Comodif’te Spring Boot ile REST API’leri geliştirdim. Veriye erişmek ve işlemleri yönetmek için JPA ve Hibernate kullandım.",
  python:
    "Otoparcasan’da XML üzerinden ürün ve sipariş verilerini aktardım. Excel’de elle hazırlanan stok ve satış raporlarını otomatikleştirdim.",
  grpc: "Java ve Spring tabanlı servislerin birbiriyle iletişiminde gRPC ve Protobuf kullandım.",
  kafka:
    "Comodif’in mevcut telemetri akışında araç verilerini Kafka’ya gönderen ve bu verileri okuyan bileşenler geliştirdim.",
  postgresql:
    "Comodif’te bir REST servisinin sorgularını hızlandırdım. ReelShelf’te film ve kitap koleksiyonlarını PostgreSQL’de sakladım.",
  cassandra:
    "Kafka’dan okunan araç verilerini Cassandra’ya kaydeden özel işleyiciler geliştirdim.",
  redis:
    "Aynı verileri tekrar tekrar sorgulamamak için bir REST servisinde Redis ve Caffeine kullandım.",
  liquibase: "Veritabanı şemasındaki değişiklikleri Liquibase ile sürümledim.",
  docker:
    "Comodif’te mikroservisleri konteyner olarak çalıştırmak için Dockerfile dosyaları yazdım.",
  kubernetes:
    "Comodif’te servisleri Helm ve Argo CD ile Kubernetes’e dağıttım.",
  helm: "Servislerin Kubernetes dağıtımlarında Helm kullandım.",
  argocd: "Servisleri ekibin mevcut Argo CD akışlarıyla yayına aldım.",
  githubactions:
    "Ekibin GitHub Actions ile çalışan mevcut CI/CD süreçlerini iyileştirdim.",
  prometheus:
    "Servislerin durumunu ve Kafka tüketicilerinin ne kadar geride kaldığını izlemek için Prometheus kurdum.",
  grafana:
    "Grafana’da servis sağlığını ve Kafka tüketicilerinin gecikmesini gösteren panolar hazırladım. Gecikme arttığında Slack’e bildirim gönderen uyarılar kurdum."
};

export const experiencesTr = [
  {
    company: "Comodif",
    role: "Software Engineer (Java Backend)",
    period: "Eki 2023 — Şub 2026",
    type: "Tam zamanlı",
    workplace: "Uzaktan · İstanbul ofisi",
    summary:
      "AracımCepte için Java ve Spring Boot ile araç takip servisleri geliştirdim.",
    context:
      "Comodif platformuna 60 binden fazla cihaz kayıtlıydı. Araç verilerini Kafka’ya gönderen ve Kafka’dan okuyup Cassandra’ya kaydeden bileşenler yazdım.",
    collaboration:
      "Mobiqu’da soğuk zincir takibi ve sipariş demosu üzerinde çalıştım. İş ortaklarıyla teknik görüşmeleri tek başıma yürüttüm.",
    caseStudy: {
      title: "API performansı",
      body: "PostgreSQL sorgularını iyileştirdim, bağımsız verileri paralel yükledim ve sık okunanları önbelleğe aldım. Aynı isteği tekrarlayıp yanıt süresinin kısaldığını loglardan ve Grafana’daki Prometheus metriklerinden doğruladım."
    },
    products: [
      {
        id: "acep",
        name: "AracımCepte",
        focus: "Ana ürün",
        description:
          "Araç takibini destekleyen servislerin geliştirilmesinde görev aldım.",
        url: "https://play.google.com/store/apps/details?id=com.comodif.mobihubnative&hl=en_US",
        primary: true,
        owner: "Comodif ürünü",
        source: "Resmî Google Play görselleri",
        icon: "/images/work/acep-icon.webp",
        images: [
          {
            src: "/images/work/acep-hero.webp",
            alt: "ACEP mobil uygulamasındaki araç genel görünümü"
          },
          {
            src: "/images/work/acep-live.webp",
            alt: "ACEP mobil uygulamasında canlı araç takibi"
          }
        ]
      },
      {
        id: "fiat",
        name: "Fiat Yol Arkadaşım",
        focus: "Backend desteği",
        description:
          "Fiat’ın bağlantılı araç uygulamasına backend desteği verdim.",
        url: "https://play.google.com/store/apps/details?id=com.luteg.fiatconnectivity&hl=en_US",
        owner: "Tofaş ürünü · Comodif katkısı",
        source: "Resmî Google Play görselleri",
        icon: "/images/work/fiat-icon.webp",
        images: [
          {
            src: "/images/work/fiat-control.webp",
            alt: "Fiat Yol Arkadaşım uygulamasında uzaktan araç kilitleme kontrolü"
          },
          {
            src: "/images/work/fiat-live.webp",
            alt: "Fiat Yol Arkadaşım uygulamasında canlı araç bildirimi"
          }
        ]
      }
    ]
  },
  {
    company: "Otoparcasan",
    role: "Python Developer",
    period: "Oca 2021 — May 2021",
    summary:
      "N11, GittiGidiyor ve Hepsiburada için ürün ve sipariş verilerini XML üzerinden aktardım. Stok ve satış raporlarını Python ile otomatikleştirdim."
  }
];

export const visualProjectsTr = [
  {
    id: "reelshelf",
    number: "01",
    title: "ReelShelf",
    kicker: "Film ve kitap arşivi",
    year: "2026",
    image: "/images/projects/reelshelf-landing.jpg",
    video: "/images/projects/reelshelf-motion.mp4",
    imageAlt:
      "ReelShelf'in hareketli poster koleksiyonlarına geçiş yapan sinematik açılış sayfası",
    gallery: [
      {
        src: "/images/projects/reelshelf-cinema.jpg",
        alt: "ReelShelf özel sinema koleksiyonu arayüzü"
      },
      {
        src: "/images/projects/reelshelf-library.jpg",
        alt: "ReelShelf geniş kitap koleksiyonu arayüzü"
      }
    ],
    description:
      "İzlediğim filmleri ve okuduğum kitapları tek yerde takip etmek için geliştirdim.",
    proof:
      "API, güncellenecek filmi oturumdaki kullanıcının arşivinde arıyor. Başkasına ait bir kayıt için 404 dönüyor.",
    tags: ["Java 17", "Spring Boot", "PostgreSQL"],
    links: [
      {
        label: "Kayıt sahibi kontrolü",
        url: "https://github.com/FurkanBerkant/reelShelf/blob/2c6022849ccbcd1a931e914531cdd54a9083c754/src/main/java/com/berkant/reelshelf/service/MovieService.java#L111-L125"
      },
      {
        label: "Backend",
        url: "https://github.com/FurkanBerkant/reelShelf"
      },
      {
        label: "Frontend",
        url: "https://github.com/FurkanBerkant/reelshelf-frontend"
      }
    ],
    short: "Kişisel film ve kitap arşivi için Spring Boot API."
  },
  {
    id: "newdrive",
    number: "04",
    title: "NewDrive",
    kicker: "Dosya yöneticisi",
    year: "2026",
    image: "/images/projects/newdrive-login.jpg",
    imageAlt:
      "NewDrive güvenli kişisel dosya çalışma alanının sade turkuaz arayüzlü giriş ekranı",
    description:
      "Dosyaları düzenlemek, önizlemek ve silinenleri geri almak için kişisel bir depolama alanı.",
    proof:
      "Dosya depodan silinene kadar kaydını SQLite’ta tutuyorum. Böylece başarısız işlemleri tekrar deneyebiliyorum.",
    tags: ["TypeScript", "Express", "SQLite"],
    links: [
      {
        label: "Silme ve hata yönetimi",
        url: "https://github.com/FurkanBerkant/newdrive/blob/71cf3dfdce42671ca13876b27955d416043197e7/src/storage/file-purge-worker.ts#L40-L64"
      },
      {
        label: "GitHub",
        url: "https://github.com/FurkanBerkant/newdrive"
      }
    ],
    short: "Kota ve yeniden deneme destekli kişisel dosya alanı."
  },
  {
    id: "tugrul",
    number: "05",
    title: "Tuğrul Hukuk",
    kicker: "Hukuk bürosu sitesi",
    year: "2026",
    image: "/images/projects/tugrul-hukuk.jpg",
    imageAlt:
      "Tuğrul Hukuk ve Danışmanlık sitesinin lacivert ve altın tonlarındaki açılış bölümü",
    description:
      "Samsun’daki Tuğrul Hukuk için büronun çalışma alanlarını tanıtan bir site hazırladım.",
    proof:
      "Yerel aramalar için büronun iletişim bilgilerini JSON-LD ile işaretledim.",
    tags: ["Next.js", "TypeScript", "Framer Motion"],
    links: [
      {
        label: "Canlı site",
        url: "https://tugrulhukuk.av.tr/"
      },
      {
        label: "GitHub",
        url: "https://github.com/FurkanBerkant/tugrul-hukuk"
      }
    ],
    short: "Samsun’da bir hukuk bürosu için Next.js ile geliştirilen site."
  }
];

export const systemProjectsTr = [
  {
    id: "fund-search",
    number: "02",
    title: "Fund Search",
    type: "Fon arama servisi",
    year: "2025",
    description:
      "Yatırım fonlarını kodla veya adla aramak için bir servis yazdım. Excel kayıtlarını PostgreSQL’e aktarıp arka planda Elasticsearch’te indeksledim.",
    proof:
      "Fon kodunu bilen biri tam eşleşme bekler. İsmi hatırlamaya çalışan biri ise yazım hatası yapabilir. Bu yüzden kod eşleşmesine daha yüksek ağırlık verdim ve ad alanında yaklaşık eşleşme kullandım.",
    tags: [
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "Elasticsearch",
      "Apache POI",
      "MapStruct"
    ],
    links: [
      {
        label: "Sorgu kodu",
        url: "https://github.com/FurkanBerkant/fund-search-service/blob/b59373cce40a1b76204d1c0d44a5bc62e956ec91/src/main/java/com/oneriver/service/FundSearchService.java#L34-L63"
      },
      {
        label: "Proje deposu",
        url: "https://github.com/FurkanBerkant/fund-search-service"
      }
    ]
  },
  {
    id: "randevio",
    number: "03",
    title: "Randevio",
    type: "Mimari deneme",
    year: "2026",
    description:
      "Randevu ve faturalama modüllerinin birbiriyle nasıl haberleştiğini gösteren bir deneme.",
    proof:
      "Faturalama modülü randevu onayı olayını dinliyor. Böylece randevu kodu faturalama servisine bağımlı kalmıyor.",
    tags: ["Java 21", "Spring Modulith", "MongoDB"],
    links: [
      {
        label: "Olayın yayımlandığı kod",
        url: "https://github.com/FurkanBerkant/Modular-SaaS-Enterprise/blob/920562f966095161b0978eba54eaaad92f8820fd/src/main/java/pro/turkninja/saas/appointment/AppointmentService.java#L17-L28"
      },
      {
        label: "Proje deposu",
        url: "https://github.com/FurkanBerkant/Modular-SaaS-Enterprise"
      }
    ]
  }
];

export const capabilitiesTr = [
  {
    id: "build",
    verb: "KUR",
    title: "Servisler ve API’ler",
    description: "Servisler ve API’ler",
    technologyIds: ["java", "spring", "python", "grpc"],
    practices: ["Araç servisleri", "ReelShelf", "XML entegrasyonu"]
  },
  {
    id: "move",
    verb: "AKTAR",
    title: "Olaylar ve depolama",
    description: "Olaylar ve depolama",
    technologyIds: ["kafka", "postgresql", "cassandra", "redis", "liquibase"],
    practices: ["Araç telemetrisi", "Sorgu iyileştirme", "Önbellekleme"]
  },
  {
    id: "ship",
    verb: "YAYINLA",
    title: "Konteynerler ve CI/CD",
    description: "Konteynerler ve CI/CD",
    technologyIds: ["docker", "kubernetes", "helm", "argocd", "githubactions"],
    practices: ["Kubernetes dağıtımları", "GitOps", "CI/CD akışları"]
  },
  {
    id: "see",
    verb: "GÖZLE",
    title: "Metrikler ve uyarılar",
    description: "Metrikler ve uyarılar",
    technologyIds: ["prometheus", "grafana"],
    practices: ["Kafka gecikmesi", "Servis sağlığı", "Slack bildirimleri"]
  }
];

export const educationTr = [
  {
    school: "Karadeniz Teknik Üniversitesi",
    field: "İstatistik ve Bilgisayar Bilimleri, Lisans",
    period: "Tem 2023"
  }
];
