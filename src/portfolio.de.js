/* German (Deutsch) version of the portfolio content.
 *
 * Only text is translated here. Images, links, display flags and other
 * settings are reused from portfolio.js, so you only maintain them once.
 * If an entry has no German translation below, the English text is shown.
 */
import emoji from "react-easy-emoji";
import * as en from "./portfolio";

// Re-use non-text settings as they are
const {illustration, socialMediaLinks, splashScreen, openSource, isHireable} =
  en;

// Helper: merge German text into an English list, matched by a key.
// Entries without a translation keep their English text.
const localize = (list, getKey, translations) =>
  list.map(item => ({...item, ...(translations[getKey(item)] || {})}));

const footerLinkNames = {
  "See on GitHub": "Auf GitHub ansehen",
  Certification: "Zertifikat",
  "Course Link": "Zum Kurs"
};
const localizeFooterLinks = links =>
  links
    ? links.map(link => ({
        ...link,
        name: footerLinkNames[link.name] || link.name
      }))
    : links;

const ui = {
  languageName: "Deutsch",
  switchLanguageLabel: "Switch to English",
  nav: {
    skills: "Kenntnisse",
    experience: "Berufserfahrung",
    achievements: "Erfolge",
    contact: "Kontakt"
  },
  buttons: {
    contactMe: "Kontakt aufnehmen",
    resume: "Lebenslauf ansehen",
    moreProjects: "Weitere Projekte",
    goToTop: "Nach oben"
  },
  headings: {
    expertise: "Expertise & Arbeitsweise",
    education: "Bildungsweg",
    experience: "Berufserfahrung",
    openSource: "Open-Source-Projekte",
    reachOut: "Schreiben Sie mir!"
  },
  openForOpportunities: "Offen für neue Möglichkeiten",
  yes: "Ja",
  no: "Nein",
  footer: "Für eine bessere Zukunft ❤️ "
};

// Summary And Greeting Section
const greeting = {
  ...en.greeting,
  title: "Hallo, ich bin Numa",
  subTitle: emoji(
    `Ich bin Full-Stack-Softwareentwickler und vielseitiger Generalist und entwickle moderne Web- und Mobile-Anwendungen.

Ich baue robuste Backend-Systeme mit .NET, entwickle performante mobile Apps mit Flutter und setze dynamische Frontends mit React und Next.js um.

Es macht mir Freude, komplexe Ideen in saubere, effiziente und benutzerfreundliche digitale Produkte zu verwandeln.`
  )
  // To link a German CV, add: resumeLink: "https://..."
};

// Skills Section
const skillsSection = {
  ...en.skillsSection,
  title: "Was ich mache",
  subTitle:
    "Full-Stack-Entwickler für moderne Web-, Mobile- und Backend-Systeme",
  skills: [
    emoji(
      "⚡ Entwicklung moderner, responsiver Webanwendungen mit React, Next.js und TypeScript – mit Fokus auf Performance, SEO und eine hervorragende User Experience."
    ),
    emoji(
      "⚡ Entwicklung performanter Cross-Platform-Apps mit Flutter und Dart – mit Clean Architecture, skalierbarem State Management (Bloc, Riverpod) und pixelgenauer UI."
    ),
    emoji(
      "⚡ Konzeption und Entwicklung sicherer Backend-Systeme mit .NET: RESTful APIs, Echtzeit-Services (SignalR, WebSockets) und skalierbare Anwendungsarchitekturen."
    ),
    emoji(
      "⚡ Integration von Drittanbieter-Diensten und APIs wie Firebase, Authentifizierungssystemen, Push-Benachrichtigungen, Analytics und Echtzeitkommunikation."
    ),
    emoji(
      "⚡ Entwurf und Optimierung von Datenbanken mit PostgreSQL, MongoDB, Redis und SQL – mit Fokus auf Performance und Zuverlässigkeit."
    ),
    emoji(
      "⚡ Moderne Entwicklungspraktiken wie Clean Architecture, modulares Design, API-Sicherheit (JWT/OAuth) und agile Arbeitsweisen."
    )
  ],
  displaySkills: localize(en.skillsSection.displaySkills, s => s.category, {
    "Architecture & Security": {
      category: "Architektur & Sicherheit",
      items: [
        "Clean Architecture",
        "OAuth/JWT/Cookies",
        "Agile/Scrum",
        "Datenverschlüsselung"
      ]
    }
  })
};

// Education Section
const educationInfo = {
  ...en.educationInfo,
  schools: localize(en.educationInfo.schools, s => s.schoolName, {
    "Homs University": {
      schoolName: "Universität Homs",
      subHeader: "Bachelor in Software Engineering",
      duration: "September 2019 – August 2024",
      desc: "Abschluss in Deutschland anerkannt (anabin H+) und einem deutschen Bachelorabschluss gleichwertig."
    }
  })
};

// Expertise & Workflow
const techStack = {
  ...en.techStack,
  services: localize(en.techStack.services, s => s.title, {
    "Mobile-First Development": {
      title: "Mobile-First-Entwicklung",
      description:
        "Entwicklung performanter Cross-Platform-Apps mit Flutter. Spezialisiert auf SDU (Server-Driven UI) und nahtlose native Integrationen.",
      tags: [
        "Flutter",
        "Firebase",
        "Dynamische Widgets",
        "Bloc",
        "Custom Method Channels"
      ]
    },
    "Scalable Backend Systems": {
      title: "Skalierbare Backend-Systeme",
      description:
        "Architektur robuster Unternehmenslösungen mit .NET. Fokus auf Clean Architecture, hochperformante APIs mit hoher Parallelität und Echtzeitdaten."
    },
    "Modern Web Ecosystems": {
      title: "Moderne Web-Ökosysteme",
      description:
        "SEO-optimierte, schnelle Weboberflächen mit Next.js und React – die Brücke zwischen Design und komplexer Logik."
    }
  })
};

// Work experience section (matched by company name)
const workExperiences = {
  ...en.workExperiences,
  experience: localize(en.workExperiences.experience, e => e.company, {
    "Mazadi.app": {
      date: "Okt. 2024 – Aug. 2025",
      desc: "Verantwortlich für Wartung, Modernisierung und Skalierung der Mazadi-Mobile-App sowie für die Verbesserung von Performance und Stabilität.",
      descBullets: [
        "Refactoring und Migration der App auf Flutter 3, inklusive Behebung von Breaking Changes und Verbesserung der Gesamtstabilität.",
        "Optimierung der Rendering-Performance großer dynamischer Datenlisten durch eine neu konzipierte Datenabfrage mit Caching, die unnötige Rebuilds reduziert.",
        "Implementierung von Image-Caching und Lazy Loading, wodurch die Ladezeiten von Medien deutlich verbessert wurden.",
        "Entwicklung einer dynamischen Mehrsprachigkeit (Arabisch/Englisch) mit korrekter RTL-Unterstützung und Lokalisierungsarchitektur.",
        "Integration sicherer Payment-Gateways, u. a. Bank Al Baraka, für eine reibungslose Zahlungsabwicklung.",
        "Entwicklung eines nativen Android-Moduls in Kotlin für SMS-basierte OTP-Verifizierung mit automatischem Auslesen des Codes."
      ]
    },
    "web.mazadi.app": {
      date: "Okt. 2025 – März 2026",
      desc: "Neuentwicklung des Webauftritts mit Fokus auf Performance, SEO und reibungslose Hydration.",
      descBullets: [
        "Neuarchitektur des Frontends mit dem Next.js App Router; Halbierung der initialen Ladezeit durch optimierte SSR-Grenzen.",
        "SEO-Optimierung mit der Metadata API, dynamischen Meta-Tags, Open Graph und automatisierten Sitemaps.",
        "Umsetzung von SSR/CSR-Hydration-Strategien zur Beseitigung von Performance-Engpässen und für eine bessere User Experience.",
        "Deutliche Verbesserung der Core Web Vitals (CLS, LCP) und hohe Lighthouse-Scores in allen Modulen."
      ]
    },
    "Ethiq.us": {
      role: "React Developer (KI & Web3)",
      date: "Sep. 2025 – Dez. 2025",
      desc: "Verbindung von KI-gestützter Kommunikation mit dezentraler Blockchain-Infrastruktur.",
      descBullets: [
        "Integration KI-gestützter Agents in eine React-Chatbot-Oberfläche für intelligente, kontextbezogene Interaktionen.",
        "Entwicklung sicherer Frontend-Logik für die Interaktion mit Smart Contracts und dezentralen Web3-Diensten.",
        "Gestaltung von Conversational-UI-Komponenten und Verwaltung komplexer asynchroner Zustände für Blockchain-Events.",
        "Entwicklung wallet-basierter Authentifizierung und Tracking von On-Chain-Vorgängen."
      ]
    },
    "ASBN (Australian Syrian Business Network)": {
      date: "Juni 2025 – Aug. 2025",
      desc: "Leitung des gesamten Mobile-Entwicklungszyklus – von den ersten Wireframes bis zur Veröffentlichung im App Store und bei Google Play.",
      descBullets: [
        "Umsetzung komplexer Geschäftsanforderungen in eine voll funktionsfähige Cross-Platform-App für iOS und Android.",
        "Architektur der App mit Clean Architecture und BLoC-Pattern für maximale Skalierbarkeit.",
        "Implementierung dynamischer, inhaltsgesteuerter Seiten und Integration von WebView-Modulen für CMS-Inhalte.",
        "Erfolgreiche Produktivsetzung und Release-Management in beiden großen App Stores."
      ]
    },
    "RK Tender": {
      date: "Okt. 2024 – März 2025",
      desc: "Wartung und Weiterentwicklung von Legacy-Unternehmenssystemen der Kabalan Group mit Fokus auf Backend-Performance, Sicherheit und Wartbarkeit.",
      descBullets: [
        "Wartung der mit C# und ASP.NET Core entwickelten Unternehmenssysteme; Verbesserung von Performance und Wartbarkeit.",
        "Implementierung einer eigenen Attribute-Based Access Control (ABAC) für feingranulare Berechtigungen und eine stärkere Autorisierung.",
        "Analyse der Legacy-Architektur, Identifikation technischer Schulden und Vorschläge für strukturelle Verbesserungen.",
        "Erstellung detaillierter technischer Dokumentation zu Systemarchitektur, Workflows und API-Verhalten für die Weiterentwicklung.",
        "Zusammenarbeit mit internen Teams bei der Analyse von Produktionsproblemen und der Optimierung von Backend-Services."
      ]
    }
  })
};

// Projects (matched by the English project name)
const projectTranslations = {
  "USSD Advanced Flutter": {
    projectDesc:
      "Ein Flutter-Plugin für erweiterte USSD-Interaktionen auf Android-Geräten. Entwickler können USSD-Anfragen senden, mehrstufige USSD-Sitzungen verarbeiten und Antworten programmatisch auslesen – ideal zur Automatisierung von Telekommunikationsdiensten."
  },
  "Roomy – Voice Chat Rooms": {
    projectName: "Roomy – Voice-Chat-Räume",
    projectDesc:
      "Echtzeit-Voice-Chat-App mit Flutter, WebRTC und WebSockets. Inklusive KI-Sprachassistent, umgesetzt mit Clean Architecture und Riverpod für skalierbares State Management.",
    techStack: ["Flutter", "WebRTC", "WebSockets", "Riverpod", "KI"]
  },
  "Homey – Real Estate Backend": {
    projectName: "Homey – Immobilien-Backend",
    projectDesc:
      "ASP.NET Core Web API für eine Immobilienplattform mit Benutzerauthentifizierung, Immobilienanzeigen, Kommentaren und Echtzeit-Chat über SignalR."
  },
  "Homey – Real Estate Mobile App": {
    projectName: "Homey – Immobilien-App",
    projectDesc:
      "Flutter-App für die Suche nach Mietobjekten mit erweiterten Filtern, Direktnachrichten an Vermieter und einer intuitiven Oberfläche zum komfortablen Stöbern."
  },
  "E-Commerce Shop App": {
    projectName: "E-Commerce-Shop-App",
    projectDesc:
      "Mobile E-Commerce-App mit Flutter: Produktübersicht, Warenkorbverwaltung und Firebase-Backend."
  },
  "Recipe Meals App": {
    projectName: "Rezept-App",
    projectDesc:
      "Flutter-App zum Entdecken von Rezepten, Filtern nach Ernährungsvorlieben und Anzeigen detaillierter Kochanleitungen."
  },
  "Public Services Locator": {
    projectName: "Standortsuche für öffentliche Dienste",
    projectDesc:
      "Webanwendung mit Kartenintegration, die Nutzern hilft, nahegelegene Gesundheitseinrichtungen und öffentliche Dienste anhand von Filtern und Entfernung zu finden."
  }
};

const bigProjects = {
  ...en.bigProjects,
  title: "Projekte",
  subtitle: "AUSGEWÄHLTE PROJEKTE, DIE ICH ENTWICKELT ODER MITGESTALTET HABE",
  projects: localize(
    en.bigProjects.projects,
    p => p.projectName,
    projectTranslations
  ).map(p => ({...p, footerLink: localizeFooterLinks(p.footerLink)}))
};

// Achievement Section (matched by the English title)
const achievementSection = {
  ...en.achievementSection,
  title: emoji("Erfolge und Zertifikate 🏆 "),
  subtitle:
    "Erfolge, Zertifikate, Auszeichnungen und weitere spannende Dinge, die ich gemacht habe!",
  achievementsCards: localize(
    en.achievementSection.achievementsCards,
    c => c.title,
    {
      "Mathimatics Olympiad": {
        title: "Mathematik-Olympiade",
        subtitle:
          "Teilnahme an der dritten universitären Mathematik-Olympiade mit dem 5. Platz."
      },
      "FULL STACK IBM CERTIFICATE": {
        title: "IBM FULL-STACK-ZERTIFIKAT",
        subtitle: "Abschluss des IBM-Full-Stack-Kurses auf Coursera."
      },
      "SCPC CONTESTANT": {
        title: "SCPC-TEILNEHMER",
        subtitle: "Zweimalige Teilnahme am SCPC als Wettbewerber."
      },
      "SCPC Volunteer": {
        title: "SCPC-Ehrenamt",
        subtitle: "Ehrenamtliche Mitarbeit beim SCPC im technischen Team."
      }
    }
  ).map(c => ({...c, footerLink: localizeFooterLinks(c.footerLink)}))
};

const contactInfo = {
  ...en.contactInfo,
  title: emoji("Kontakt ☎️"),
  subtitle:
    "Sie möchten über ein Projekt sprechen oder einfach Hallo sagen? Mein Postfach steht Ihnen jederzeit offen."
};

export {
  ui,
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  contactInfo,
  isHireable
};
