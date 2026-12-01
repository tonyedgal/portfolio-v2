import { allSkills, profile } from "@/lib/profile";
import { siteUrl, socialCards, type SocialCard } from "@/lib/site-metadata";

export type PageKey = keyof typeof socialCards;

const absolute = (path: string) => new URL(path, siteUrl).href;

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;
const person = { "@id": personId };

// routes with their own opengraph-image file; any other page shares the nearest parent's image
const imageRoutes = [
  "/blog/clean-react-code-use-imperative-handle",
  "/blog/closures-in-javascript",
  "/blog/diagonal-background-pattern-with-tailwindcss",
  "/blog",
  "/projects/ui-theme",
  "/projects",
  "/story",
];

function imageFor(path: string) {
  const route = imageRoutes.find((r) => path === r || path.startsWith(`${r}/`));
  return absolute(`${route ?? ""}/opengraph-image`);
}

const isoDate = (date: string) => new Date(`${date} UTC`).toISOString().slice(0, 10);

const organization = (name: string, location?: string) => ({
  "@type": "Organization",
  name,
  ...(location ? { address: { "@type": "PostalAddress", addressLocality: location } } : {}),
});

// the full description of Tony, on every page, so any page a search engine lands on says who he is
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: profile.alternateNames,
        givenName: profile.givenName,
        familyName: profile.familyName,
        url: siteUrl,
        image: absolute(profile.avatar),
        email: `mailto:${profile.email}`,
        jobTitle: profile.roles,
        description: profile.description,
        sameAs: [profile.social.github, profile.social.linkedin, profile.social.x],
        worksFor: organization(profile.current.organization, profile.current.location),
        hasOccupation: {
          "@type": "Occupation",
          name: profile.current.title,
          occupationLocation: { "@type": "City", name: profile.current.location },
          skills: allSkills.join(", "),
        },
        // schema.org counts former employers as alumniOf, next to the university
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: profile.education.school,
            address: { "@type": "PostalAddress", addressLocality: profile.education.location },
          },
          ...profile.experience
            .filter((role) => role.organization !== profile.current.organization)
            .map((role) => organization(role.organization, role.location)),
        ],
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: profile.education.degree,
          recognizedBy: { "@type": "CollegeOrUniversity", name: profile.education.school },
        },
        knowsAbout: allSkills,
        subjectOf: { "@type": "DigitalDocument", name: "Résumé", url: absolute(profile.resume), encodingFormat: "application/pdf" },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: profile.name,
        alternateName: `${profile.name} · ${profile.roles[0]}`,
        url: siteUrl,
        description: profile.description,
        inLanguage: "en",
        author: person,
        publisher: person,
        about: person,
      },
    ],
  };
}

function breadcrumb(card: SocialCard, trail: SocialCard[]) {
  const url = absolute(card.path);
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [socialCards.home, ...trail].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.path === "/" ? profile.name : crumb.title,
      item: absolute(crumb.path),
    })),
  };
}

function webPage(card: SocialCard, type: string, trail: SocialCard[], extra: object = {}) {
  const url = absolute(card.path);
  return [
    {
      "@type": type,
      "@id": `${url}#page`,
      url,
      name: card.path === "/" ? `${profile.name} · ${profile.headline}` : `${card.title} · ${profile.name}`,
      description: card.description,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      about: person,
      primaryImageOfPage: { "@type": "ImageObject", url: imageFor(card.path) },
      ...(trail.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
      ...extra,
    },
    ...(trail.length ? [breadcrumb(card, trail)] : []),
  ];
}

const articles = (["diagonalPattern", "imperativeHandle", "closures"] as const).map((key) => socialCards[key]);

function blogPosting(card: SocialCard) {
  const url = absolute(card.path);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: card.title,
    description: card.description,
    url,
    mainEntityOfPage: { "@id": `${url}#page` },
    image: imageFor(card.path),
    ...(card.date ? { datePublished: isoDate(card.date) } : {}),
    inLanguage: "en",
    author: person,
    publisher: person,
    isPartOf: { "@id": `${absolute("/blog")}#blog` },
  };
}

function talkEvent(talk: (typeof profile.talks)[number]) {
  const url = `${absolute("/keynotes")}#${talk.id}`;
  return {
    "@type": "Event",
    "@id": url,
    name: talk.title,
    description: talk.description,
    url,
    startDate: talk.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    performer: person,
    superEvent: { "@type": "Event", name: talk.event },
    ...("venue" in talk ? { location: { "@type": "Place", name: talk.venue } } : {}),
    ...("organizer" in talk ? { organizer: { "@type": "Organization", name: talk.organizer } } : {}),
  };
}

function project(item: (typeof profile.projects)[number]) {
  const card = socialCards[item.key];
  return {
    "@type": "SoftwareSourceCode",
    "@id": `${absolute(card.path)}#project`,
    name: item.name,
    description: item.description,
    url: absolute(card.path),
    sameAs: [item.website],
    codeRepository: item.repository,
    author: person,
    creator: person,
  };
}

// the page-specific nodes, which point back to the person and the site by @id
export function pageGraph(key: PageKey) {
  const card = socialCards[key];
  let graph: object[];

  switch (key) {
    case "home":
      graph = webPage(card, "ProfilePage", [], { mainEntity: person });
      break;
    case "experience":
      graph = webPage(card, "ProfilePage", [card], { mainEntity: person });
      break;
    case "keynotes":
      graph = [
        ...webPage(card, "CollectionPage", [card], { mainEntity: { "@id": `${absolute(card.path)}#talks` } }),
        {
          "@type": "ItemList",
          "@id": `${absolute(card.path)}#talks`,
          itemListElement: profile.talks.map((talk, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: talkEvent(talk),
          })),
        },
      ];
      break;
    case "blog":
      graph = [
        ...webPage(card, "CollectionPage", [card], { mainEntity: { "@id": `${absolute(card.path)}#blog` } }),
        {
          "@type": "Blog",
          "@id": `${absolute(card.path)}#blog`,
          name: `${profile.name}: ${card.title}`,
          description: card.description,
          url: absolute(card.path),
          author: person,
          publisher: person,
          blogPost: articles.map((article) => ({ "@id": `${absolute(article.path)}#article` })),
        },
        ...articles.map(blogPosting),
      ];
      break;
    case "projects":
      graph = [
        ...webPage(card, "CollectionPage", [card], { mainEntity: { "@id": `${absolute(card.path)}#projects` } }),
        {
          "@type": "ItemList",
          "@id": `${absolute(card.path)}#projects`,
          itemListElement: profile.projects.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: project(item),
          })),
        },
      ];
      break;
    case "uiTheme":
    case "spacemanTheme":
    case "spacemanSkills": {
      const item = profile.projects.find((p) => p.key === key)!;
      graph = [
        ...webPage(card, "WebPage", [socialCards.projects, card], { mainEntity: { "@id": `${absolute(card.path)}#project` } }),
        project(item),
      ];
      break;
    }
    case "diagonalPattern":
    case "imperativeHandle":
    case "closures":
      graph = [
        ...webPage(card, "WebPage", [socialCards.blog, card], { mainEntity: { "@id": `${absolute(card.path)}#article` } }),
        blogPosting(card),
      ];
      break;
    case "story":
      graph = webPage(card, "AboutPage", [card], { mainEntity: person });
      break;
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
