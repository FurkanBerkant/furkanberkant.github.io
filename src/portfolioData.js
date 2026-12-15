export const profile = {
  name: "Berkant Kubat",
  handle: "@FurkanBerkant",
  location: "Samsun, Türkiye",
  email: "berkantkubat.dev@gmail.com",
  github: "https://github.com/FurkanBerkant",
  linkedin: "https://www.linkedin.com/in/berkantkubat/",
  resume: "/Berkant_KUBAT.pdf"
};

export const engineeringFocus = [
  {
    value: "API",
    label: "Backend engineering",
    detail: "Java, Spring Boot, microservices and concurrent systems"
  },
  {
    value: "DATA",
    label: "Event-driven systems",
    detail: "Kafka, gRPC, PostgreSQL, Cassandra and Redis"
  },
  {
    value: "OPS",
    label: "Cloud-native delivery",
    detail: "Docker, Kubernetes, Helm, Argo CD and observability"
  }
];

export const technologies = {
  java: {
    name: "Java",
    icon: "/icons/tech/java.svg"
  },
  spring: {
    name: "Spring Boot",
    icon: "/icons/tech/spring.svg"
  },
  python: {
    name: "Python",
    icon: "/icons/tech/python.svg"
  },
  grpc: {
    name: "gRPC",
    icon: "/icons/tech/grpc.svg"
  },
  kafka: {
    name: "Apache Kafka",
    icon: "/icons/tech/kafka.svg"
  },
  postgresql: {
    name: "PostgreSQL",
    icon: "/icons/tech/postgresql.svg"
  },
  cassandra: {
    name: "Cassandra",
    icon: "/icons/tech/cassandra.svg"
  },
  redis: {
    name: "Redis",
    icon: "/icons/tech/redis.svg"
  },
  liquibase: {
    name: "Liquibase",
    icon: "/icons/tech/liquibase.svg"
  },
  docker: {
    name: "Docker",
    icon: "/icons/tech/docker.svg"
  },
  kubernetes: {
    name: "Kubernetes",
    icon: "/icons/tech/kubernetes.svg"
  },
  helm: {
    name: "Helm",
    icon: "/icons/tech/helm.svg"
  },
  argocd: {
    name: "Argo CD",
    icon: "/icons/tech/argocd.svg"
  },
  githubactions: {
    name: "GitHub Actions",
    icon: "/icons/tech/githubactions.svg"
  },
  prometheus: {
    name: "Prometheus",
    icon: "/icons/tech/prometheus.svg"
  },
  grafana: {
    name: "Grafana",
    icon: "/icons/tech/grafana.svg"
  }
};

export const technologyEvidence = {
  java: "I built vehicle tracking services at Comodif. I used Java 17 for ReelShelf and Java 21 for Fund Search.",
  spring:
    "I built REST APIs with Spring Boot at Comodif and used JPA and Hibernate for data access and transaction management.",
  python:
    "At Otoparcasan, I automated XML transfers for products and orders and replaced manual Excel reporting with Python scripts.",
  grpc: "I used gRPC and Protobuf for communication between Java and Spring services.",
  kafka:
    "I built producers and consumers for Comodif’s existing vehicle telemetry pipeline.",
  postgresql:
    "I optimized queries for a REST endpoint at Comodif. In ReelShelf, I stored film and book collections in PostgreSQL.",
  cassandra:
    "I wrote custom handlers to store vehicle data from Kafka in Cassandra.",
  redis:
    "I cached frequently requested data with Redis and Caffeine to avoid repeated database reads in a REST endpoint.",
  liquibase: "I used Liquibase to version database schema changes.",
  docker:
    "I wrote Dockerfiles to package Comodif’s microservices as container images.",
  kubernetes:
    "I deployed services to Kubernetes at Comodif using Helm and Argo CD.",
  helm: "I used Helm to deploy services to Kubernetes.",
  argocd: "I rolled out services using the team’s existing Argo CD workflows.",
  githubactions:
    "I improved the team’s existing CI/CD workflows in GitHub Actions.",
  prometheus:
    "I set up Prometheus to monitor service health and Kafka consumer lag.",
  grafana:
    "I built Grafana dashboards for service health and Kafka consumer lag and configured Slack alerts for the team."
};

export const experiences = [
  {
    company: "Comodif",
    role: "Software Engineer (Java Backend)",
    period: "Oct 2023 — Feb 2026",
    type: "Full-time",
    workplace: "Remote · İstanbul office",
    summary:
      "I built vehicle tracking services for AracımCepte with Java and Spring Boot.",
    context:
      "Over 60,000 devices were registered on Comodif’s platform. I wrote Kafka producers and consumers for the existing telemetry pipeline and stored vehicle data in Cassandra.",
    collaboration:
      "I built features for Mobiqu’s cold chain tracker, contributed to the order demo and handled the technical side of partner meetings on my own.",
    caseStudy: {
      title: "API performance",
      body: "I loaded independent data in parallel, tuned PostgreSQL queries and cached frequent reads with Redis and Caffeine. I repeated the same request and confirmed shorter response times in the logs and Prometheus metrics in Grafana."
    },
    products: [
      {
        id: "acep",
        name: "AracımCepte",
        focus: "Primary product",
        description:
          "I worked on the backend services that support vehicle tracking.",
        url: "https://play.google.com/store/apps/details?id=com.comodif.mobihubnative&hl=en_US",
        primary: true,
        owner: "Product by Comodif",
        source: "Official Google Play media",
        icon: "/images/work/acep-icon.webp",
        images: [
          {
            src: "/images/work/acep-hero.webp",
            alt: "ACEP mobile app vehicle overview"
          },
          {
            src: "/images/work/acep-live.webp",
            alt: "ACEP mobile app live vehicle tracking"
          }
        ]
      },
      {
        id: "fiat",
        name: "Fiat Yol Arkadaşım",
        focus: "Backend support",
        description:
          "I supported backend services for Fiat’s connected vehicle app.",
        url: "https://play.google.com/store/apps/details?id=com.luteg.fiatconnectivity&hl=en_US",
        owner: "Product by Tofaş · Comodif contribution",
        source: "Official Google Play media",
        icon: "/images/work/fiat-icon.webp",
        images: [
          {
            src: "/images/work/fiat-control.webp",
            alt: "Fiat Yol Arkadaşım remote vehicle lock control"
          },
          {
            src: "/images/work/fiat-live.webp",
            alt: "Fiat Yol Arkadaşım live vehicle notification"
          }
        ]
      }
    ]
  },
  {
    company: "Otoparcasan",
    role: "Python Developer",
    period: "Jan 2021 — May 2021",
    summary:
      "I built Python scripts to exchange product and order data via XML with N11, GittiGidiyor and Hepsiburada, and automated inventory and sales reports."
  }
];

export const visualProjects = [
  {
    id: "reelshelf",
    number: "01",
    title: "ReelShelf",
    kicker: "Film & book archive",
    year: "2026",
    image: "/images/projects/reelshelf-landing.jpg",
    video: "/images/projects/reelshelf-motion.mp4",
    imageAlt:
      "ReelShelf cinematic landing page transitioning into animated poster collections",
    gallery: [
      {
        src: "/images/projects/reelshelf-cinema.jpg",
        alt: "ReelShelf private cinema collection interface"
      },
      {
        src: "/images/projects/reelshelf-library.jpg",
        alt: "ReelShelf grand library book collection interface"
      }
    ],
    description:
      "I built ReelShelf to keep track of the films I watch and the books I read.",
    proof:
      "The API looks up a film in the signed-in user’s library and returns 404 for entries owned by someone else.",
    tags: ["Java 17", "Spring Boot", "PostgreSQL"],
    links: [
      {
        label: "Ownership check",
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
    short: "A Spring Boot API for private film and book collections."
  },
  {
    id: "newdrive",
    number: "04",
    title: "NewDrive",
    kicker: "File manager",
    year: "2026",
    image: "/images/projects/newdrive-login.jpg",
    imageAlt:
      "NewDrive secure personal file workspace login screen in a clean teal interface",
    description:
      "A personal drive for organising, previewing and restoring files.",
    proof:
      "I keep the SQLite record until storage confirms deletion so a failed attempt can be retried.",
    tags: ["TypeScript", "Express", "SQLite"],
    links: [
      {
        label: "Deletion and error handling",
        url: "https://github.com/FurkanBerkant/newdrive/blob/71cf3dfdce42671ca13876b27955d416043197e7/src/storage/file-purge-worker.ts#L40-L64"
      },
      {
        label: "GitHub",
        url: "https://github.com/FurkanBerkant/newdrive"
      }
    ],
    short: "Personal storage with quotas and retryable file cleanup."
  },
  {
    id: "tugrul",
    number: "05",
    title: "Tuğrul Hukuk",
    kicker: "Law firm website",
    year: "2026",
    image: "/images/projects/tugrul-hukuk.jpg",
    imageAlt: "Tuğrul Hukuk and Consultancy website hero in navy and gold",
    description:
      "I built a website for a law firm in Samsun to introduce its practice areas.",
    proof:
      "I added the firm’s contact information as JSON-LD for local search.",
    tags: ["Next.js", "TypeScript", "Framer Motion"],
    links: [
      {
        label: "Live site",
        url: "https://tugrulhukuk.av.tr/"
      },
      {
        label: "GitHub",
        url: "https://github.com/FurkanBerkant/tugrul-hukuk"
      }
    ],
    short: "A responsive Next.js website for a law firm in Samsun."
  }
];

export const systemProjects = [
  {
    id: "fund-search",
    number: "02",
    title: "Fund Search",
    type: "Fund search API",
    year: "2025",
    description:
      "I built an API to find investment funds by code or name. I imported Excel records into PostgreSQL and indexed them in Elasticsearch in the background.",
    proof:
      "If you know the fund code, you want an exact match. If you only remember its name, a typo is easy to make. I gave exact code matches more weight and enabled fuzzy matching on names.",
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
        label: "Search query",
        url: "https://github.com/FurkanBerkant/fund-search-service/blob/b59373cce40a1b76204d1c0d44a5bc62e956ec91/src/main/java/com/oneriver/service/FundSearchService.java#L34-L63"
      },
      {
        label: "Repository",
        url: "https://github.com/FurkanBerkant/fund-search-service"
      }
    ]
  },
  {
    id: "randevio",
    number: "03",
    title: "Randevio",
    type: "Architecture study",
    year: "2026",
    description:
      "An experiment in how appointments and billing can communicate within one application.",
    proof:
      "Billing listens for an appointment approval event, keeping the appointment module independent of the billing service.",
    tags: ["Java 21", "Spring Modulith", "MongoDB"],
    links: [
      {
        label: "Event publisher",
        url: "https://github.com/FurkanBerkant/Modular-SaaS-Enterprise/blob/920562f966095161b0978eba54eaaad92f8820fd/src/main/java/pro/turkninja/saas/appointment/AppointmentService.java#L17-L28"
      },
      {
        label: "Repository",
        url: "https://github.com/FurkanBerkant/Modular-SaaS-Enterprise"
      }
    ]
  }
];

export const capabilities = [
  {
    id: "build",
    verb: "BUILD",
    title: "Services & APIs",
    description: "Services & APIs",
    technologyIds: ["java", "spring", "python", "grpc"],
    practices: ["Vehicle APIs", "ReelShelf", "XML integration"]
  },
  {
    id: "move",
    verb: "MOVE",
    title: "Events & storage",
    description: "Events & storage",
    technologyIds: ["kafka", "postgresql", "cassandra", "redis", "liquibase"],
    practices: ["Vehicle telemetry", "Query tuning", "Caching"]
  },
  {
    id: "ship",
    verb: "SHIP",
    title: "Containers & CI/CD",
    description: "Containers & CI/CD",
    technologyIds: ["docker", "kubernetes", "helm", "argocd", "githubactions"],
    practices: ["Kubernetes releases", "GitOps", "CI/CD workflows"]
  },
  {
    id: "see",
    verb: "SEE",
    title: "Metrics & alerts",
    description: "Metrics & alerts",
    technologyIds: ["prometheus", "grafana"],
    practices: ["Kafka lag alerts", "Service health", "Slack notifications"]
  }
];

export const education = [
  {
    school: "Karadeniz Technical University",
    field: "B.Sc. Statistics and Computer Science",
    period: "Jul 2023"
  }
];
