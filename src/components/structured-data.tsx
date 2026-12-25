import { PRODUCTION_APPS, SITE_URL, SOCIAL_LINKS } from "@/lib/data";

export function StructuredData() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Amirmahdi Nourkazemi",
    alternateName: [
      "AmirMahdi Nourkazemi",
      "امیرمهدی نورکاظمی",
      "امیر مهدی نورکاظمی",
    ],
    jobTitle: "Mobile Software Engineer | Android & Flutter Developer",
    description:
      "Amirmahdi Nourkazemi (امیرمهدی نورکاظمی) — Mobile Software Engineer, Android Developer, and Flutter Developer with 4+ years of experience and 11+ shipped apps & games reaching 500K+ users.",
    url: SITE_URL,
    image: `${SITE_URL}/images/profile.jpg`,
    email: `mailto:${SOCIAL_LINKS.email}`,
    knowsLanguage: ["en", "fa"],
    sameAs: [
      SOCIAL_LINKS.github,
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.instagram,
      SOCIAL_LINKS.telegram,
      SOCIAL_LINKS.pubDevNumeric,
      SOCIAL_LINKS.pubDevNav,
    ],
    knowsAbout: [
      "Android Development",
      "Flutter",
      "Kotlin",
      "Dart",
      "Jetpack Compose",
      "Android Telecom",
      "Flutter Flame",
      "Clean Architecture",
      "BLoC",
      "MVVM",
      "CI/CD",
      "Firebase",
      "توسعه اندروید",
      "توسعه فلاتر",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Amirmahdi Nourkazemi — Android & Flutter Developer",
    alternateName: "امیرمهدی نورکاظمی — توسعه‌دهنده اندروید و فلاتر",
    url: SITE_URL,
    inLanguage: ["en", "fa"],
    author: {
      "@type": "Person",
      name: "Amirmahdi Nourkazemi",
    },
  };

  const appsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Selected Mobile Applications by Amirmahdi Nourkazemi",
    itemListElement: PRODUCTION_APPS.map((app, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "MobileApplication",
        name: app.name.en,
        alternateName: app.name.fa,
        operatingSystem: "ANDROID",
        applicationCategory:
          app.id === "hakem-game" ? "GameApplication" : "UtilitiesApplication",
        description: app.description.en,
        url:
          app.playStoreUrl ||
          app.websiteUrl ||
          app.myketUrl ||
          app.bazaarUrl ||
          SITE_URL,
        image: `${SITE_URL}${app.image}`,
        author: {
          "@type": "Person",
          name: "Amirmahdi Nourkazemi",
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appsSchema) }}
      />
    </>
  );
}
