import { SITE_NAME, SITE_URL } from "../lib/seo";

type Breadcrumb = {
  name: string;
  path: string;
};

type PageType = "WebPage" | "AboutPage" | "CollectionPage" | "ContactPage";

type PageStructuredDataProps = {
  name: string;
  description: string;
  path: string;
  pageType?: PageType;
  breadcrumbs?: Breadcrumb[];
};

function toCanonicalUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export default function PageStructuredData({
  name,
  description,
  path,
  pageType = "WebPage",
  breadcrumbs = [],
}: PageStructuredDataProps) {
  const pageUrl = toCanonicalUrl(path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": pageType,
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name,
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      inLanguage: ["en", "ar"],
    },
  ];

  if (breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((breadcrumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: breadcrumb.name,
        item: toCanonicalUrl(breadcrumb.path),
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}

export function ServicesStructuredData() {
  const services = [
    ["Mobile App Development", "Development of mobile applications for iOS and Android."],
    ["Web Development", "Design and development of business websites and custom web applications."],
    ["UI/UX Design", "User journeys and interfaces for digital products."],
    ["Brand Identity", "Visual identity services including logo, color, and practical brand guidelines."],
    ["Digital Marketing", "Digital channel planning and campaigns shaped around business goals."],
    ["Social Media", "Social media content planning and brand presence across relevant platforms."],
    ["Desktop Applications", "Custom desktop applications for focused workflows and internal business tools."],
    ["Automation and Integrations", "Connecting business tools and automating repetitive workflows."],
  ] as const;

  const serviceNodes = services.map(([name, description], index) => ({
    "@type": "Service",
    "@id": `${SITE_URL}/services#service-${index + 1}`,
    name,
    description,
    serviceType: name,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Worldwide",
    url: `${SITE_URL}/services`,
  }));

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "OfferCatalog",
              "@id": `${SITE_URL}/services#catalog`,
              name: `${SITE_NAME} Digital Services`,
              itemListElement: serviceNodes.map((node, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: { "@id": node["@id"] },
              })),
            },
            ...serviceNodes,
          ],
        }),
      }}
    />
  );
}

export function PortfolioStructuredData() {
  const projects = [
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/our-work#super-drive`,
      name: "Super Drive",
      applicationCategory: "TravelApplication",
      operatingSystem: "iOS, Android, Web",
      description:
        "Ride-hailing mobile application for driver and customer journeys with live location, route calculations, Google Maps, and payment capabilities.",
      url: "https://www.superdrivee.com/",
      sameAs: [
        "https://play.google.com/store/apps/details?id=com.Superdrive.app",
        "https://apps.apple.com/eg/app/super-drive-egypt/id676392",
      ],
      creator: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/our-work#green-car`,
      name: "Green Car",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "iOS, Android, Web",
      description:
        "Web and mobile digital platform for Green Car, an automotive cleaning company in Saudi Arabia.",
      url: "https://greencar.app/",
      sameAs: [
        "https://play.google.com/store/apps/details?id=com.wb.greencar",
        "https://apps.apple.com/us/app/green-car-app/id6740742902",
      ],
      creator: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/our-work#aura-plusify`,
      name: "Aura Plusify",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      description:
        "Digital portal for Aura Plusify students to verify certificates and view academic results.",
      url: "https://www.auraplusify.com/",
      creator: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/our-work#lms`,
      name: "Learning Management System",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      description:
        "Learning management SaaS platform in development by AXIVO Technologies.",
      creator: { "@id": `${SITE_URL}/#organization` },
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ItemList",
              "@id": `${SITE_URL}/our-work#projects`,
              name: `${SITE_NAME} Selected Projects`,
              itemListElement: projects.map((project, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: { "@id": project["@id"] },
              })),
            },
            ...projects,
          ],
        }),
      }}
    />
  );
}

export function PartnerStructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/partners#s-uper`,
              name: "S-uper",
              description:
                "Technology partner collaborating with AXIVO Technologies on network architecture, backend business logic, platform performance, and zero-trust security.",
            },
          ],
        }),
      }}
    />
  );
}
