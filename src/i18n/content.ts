import type { Lang, StackGroup, Translation } from "./types";

export const LANGS: Lang[] = ["fr", "en"];

/**
 * Mirrors the CV's stack, with AI first on purpose: it is the lever Antoine
 * uses every day, not a side skill.
 */
export const STACK_GROUPS: StackGroup[] = [
  {
    key: "ai",
    items: [
      { name: "Claude Code", level: "expert" },
      { name: "Agents & Plugins", level: "advanced" },
      { name: "AI Code Review", level: "advanced" },
    ],
  },
  {
    key: "frontend",
    items: [
      { name: "TypeScript", level: "expert" },
      { name: "React / Next.js", level: "expert" },
      { name: "TanStack", level: "advanced" },
      { name: "Design system", level: "advanced" },
    ],
  },
  {
    key: "backend",
    items: [
      { name: "Node.js / NestJS", level: "expert" },
      { name: "PostgreSQL", level: "advanced" },
      { name: "Docker", level: "advanced" },
      { name: "GCP / AWS", level: "solid" },
    ],
  },
  {
    key: "monitoring",
    items: [
      { name: "Datadog", level: "advanced" },
      { name: "Sentry", level: "advanced" },
    ],
  },
];

export const TRANSLATIONS: Record<Lang, Translation> = {
  fr: {
    heroRole: "Lead Développeur Full-Stack",
    heroTag: "CV — 2026",
    heroAvail: "Disponible",
    heroSince: "Bordeaux, FR",
    heroLangs: "Français natif · Anglais B2",
    heroPitch:
      "J'accompagne les équipes de la conception architecturale à la mise en production, en traduisant les besoins métiers en solutions robustes. Mon objectif : construire des produits qui durent, faire grandir les développeurs, et tirer parti de l'IA — agents, plugins, revue automatisée — pour démultiplier notre efficacité.",
    expTitle: "Expériences",
    stackTitle: "Stack & IA",
    contactLabel: "Contact",
    contactTitle: "Un produit à construire ?",
    contactSub:
      "Vous cherchez un Lead qui conçoit, livre et fait grandir l'équipe, avec l'IA comme levier et pas comme slogan ? Disponible pour un poste de Senior, Lead ou Staff Engineer. Écrivez-moi, je réponds vite.",
    contactAvail: "Disponible",
    contactReply: "Réponse sous 24 h",
    cvLabel: "Télécharger le CV",
    copyLabel: "Copier",
    copiedLabel: "Copié ✓",
    localLabel: "Heure locale — Bordeaux",
    footerNote: "Conçu avec 💚 et Claude",
    navContact: "Contact",
    navTop: "Retour en haut",
    stageAria: "Stade de construction du site",
    stageHint: "Faites glisser",
    stageLabels: { idea: "Idée", mock: "Maquette", prod: "Prod" },
    notes: {
      name: "Antoine Gagnepain (en énorme)",
      portrait: "photo",
      pitch: "ce que je fais, en une phrase",
      facts: "infos clés",
      tech: "les technos, en très gros",
      experience: "une fiche par expérience",
      stack: "les outils, rangés par étape",
      contact: "une question + mon email",
      postHero: "Qu'on sache tout de suite qui je suis",
      postHeroBis: "Du mouvement, mais utile",
      postExperiences: "Le plus récent d'abord",
      postStack: "L'IA d'abord, c'est mon levier",
      postContact: "Un seul geste : m'écrire",
    },
    groupLabels: {
      frontend: "Frontend",
      backend: "Backend",
      monitoring: "Monitoring",
      ai: "IA au quotidien",
    },
    levelLabels: {
      expert: "Expert",
      advanced: "Avancé",
      solid: "Solide",
    },
    experiences: [
      {
        index: "01",
        company: "Little Worker",
        role: "Lead Développeur Full-Stack",
        place: "Bordeaux",
        period: "Juil. 2023 — Aujourd’hui",
        summary:
          "Garant de la synergie entre Produit, Design et Tech. J'orchestre la technique de la conception architecturale au pilotage des sprints, en passant par le mentorat quotidien de l'équipe et la supervision du run.",
        points: [
          {
            label: "Conception & Architecture",
            text: "Analyse des besoins produit et des maquettes pour définir les architectures optimales sur les nouveaux projets. Refonte complète de la stack en Domain-Driven Design + Event Pattern, migration sans interruption.",
          },
          {
            label: "Delivery & Stratégie",
            text: "Traduction des décisions techniques en tickets détaillés, estimation des charges, priorisation stratégique et distribution intelligente des tâches aux membres de l'équipe en fonction de leurs forces et des enjeux.",
          },
          {
            label: "IA au quotidien",
            text: "Claude Code en niveau expert, agents et plugins sur mesure, frameworks de développement assisté par IA : l'IA est intégrée à chaque étape, de la conception à la livraison. J'ai construit un agent de pré-review automatisé qui applique nos standards et réduit nettement le temps de code review.",
          },
          {
            label: "Qualité & Mentorat",
            text: "Garant de la conformité et de la qualité logicielle. Validation des PR via un processus combinant automatisation par IA et révision manuelle, mentorat technique continu, monitoring de la production et détection proactive des incidents.",
          },
          {
            label: "Développement Produits",
            text: "Pilotage de bout en bout et contribution hands-on sur les produits clés : plateformes de génération de devis de rénovation complexes, dématérialisation des contrats, suivi des chantiers et refonte complète du tunnel d'acquisition.",
          },
          {
            label: "Design System & algorithmes",
            text: "Création d'un design system transverse pour aligner l'écosystème produit et accélérer le développement des nouvelles fonctionnalités. Conception d'un moteur algorithmique basé sur le N° DPE pour fournir des scénarios de rénovation énergétique, et plateformes de matching immobilier automatisé entre particuliers et artisans.",
          },
        ],
        tags: [
          "Next.js",
          "NestJS",
          "React",
          "TanStack",
          "Zustand",
          "TailwindCSS",
          "PostgreSQL",
          "Storybook",
          "Playwright",
          "Jest",
          "Docker",
          "GCP",
        ],
      },
      {
        index: "02",
        company: "Consoneo",
        role: "Développeur Full-Stack",
        place: "Lormont",
        period: "Sept. 2021 — Juil. 2023",
        summary:
          "Développement produit et infra sur plusieurs applications BtoB et outils internes, web et mobile.",
        points: [
          {
            label: "Produits",
            text: "Contributions sur plusieurs produits clés de l'écosystème, dont le pilotage de la refonte complète du site vitrine consoneo.com.",
          },
          {
            label: "Outils internes",
            text: "form-builder : application interne de génération de formulaires dynamiques pour les équipes métier.",
          },
          {
            label: "API",
            text: "Conception et implémentation d'APIs (Symfony / ApiPlatform) consommées par les front-ends web et mobile.",
          },
        ],
        tags: ["Symfony", "ApiPlatform", "Next.js", "Nuxt", "MySQL", "PHPUnit", "Docker", "AWS"],
      },
      {
        index: "03",
        company: "Bordeaux Métropole Énergies",
        role: "Développeur Full-Stack",
        place: "Bordeaux",
        period: "2019 — Sept. 2021",
        summary:
          "Migration et modernisation d'applications métier pour un acteur public de l'énergie.",
        points: [
          {
            label: "Modernisation",
            text: "Migration et modernisation d'applications métier existantes, du backend Symfony / Zend Framework aux interfaces Vue.js, sur base Oracle.",
          },
        ],
        tags: ["Symfony", "Zend Framework", "Vue.js", "Oracle", "PHPUnit"],
      },
    ],
  },
  en: {
    heroRole: "Lead Full-Stack Developer",
    heroTag: "Resume — 2026",
    heroAvail: "Available",
    heroSince: "Bordeaux, FR",
    heroLangs: "Native French · English B2",
    heroPitch:
      "I support teams from architectural design to production, turning business needs into robust solutions. My goal: build products that last, grow the developers behind them, and use AI — agents, plugins, automated review — to multiply our effectiveness.",
    expTitle: "Experience",
    stackTitle: "Stack & AI",
    contactLabel: "Contact",
    contactTitle: "A product to build?",
    contactSub:
      "Looking for a Lead who designs, ships and grows the team, with AI as a lever rather than a slogan? Available for a Senior, Lead or Staff Engineer role. Write to me, I reply fast.",
    contactAvail: "Available",
    contactReply: "Replies within 24h",
    cvLabel: "Download CV",
    copyLabel: "Copy",
    copiedLabel: "Copied ✓",
    localLabel: "Local time — Bordeaux",
    footerNote: "Built with 💚 and Claude",
    navContact: "Contact",
    navTop: "Back to top",
    stageAria: "Build stage of this site",
    stageHint: "Drag me",
    stageLabels: { idea: "Idea", mock: "Mockup", prod: "Prod" },
    notes: {
      name: "Antoine Gagnepain (huge)",
      portrait: "photo",
      pitch: "what I do, in one sentence",
      facts: "key facts",
      tech: "the tech, very big",
      experience: "one sheet per job",
      stack: "the tools, sorted by step",
      contact: "one question + my email",
      postHero: "Who I am, at first glance",
      postHeroBis: "Motion, but useful",
      postExperiences: "Most recent first",
      postStack: "AI first, it is my lever",
      postContact: "One move: write to me",
    },
    groupLabels: {
      frontend: "Frontend",
      backend: "Backend",
      monitoring: "Monitoring",
      ai: "AI, every day",
    },
    levelLabels: {
      expert: "Expert",
      advanced: "Advanced",
      solid: "Solid",
    },
    experiences: [
      {
        index: "01",
        company: "Little Worker",
        role: "Lead Full-Stack Developer",
        place: "Bordeaux",
        period: "Jul. 2023 — Present",
        summary:
          "Steward of the synergy between Product, Design and Tech. I orchestrate the technical side from architectural design to sprint steering, through daily team mentorship and run supervision.",
        points: [
          {
            label: "Design & Architecture",
            text: "Analysing product needs and mockups to define the optimal architectures for new projects. Full stack rebuild with Domain-Driven Design + Event Pattern, zero-downtime migration.",
          },
          {
            label: "Delivery & Strategy",
            text: "Turning technical decisions into detailed tickets, estimating workloads, strategic prioritisation and smart distribution of tasks across the team based on their strengths and the stakes.",
          },
          {
            label: "AI, every day",
            text: "Expert-level Claude Code, custom agents and plugins, AI-assisted development frameworks: AI is built into every step, from design to delivery. I built an automated pre-review agent that enforces our standards and significantly cuts code-review time.",
          },
          {
            label: "Quality & Mentorship",
            text: "Steward of compliance and software quality. PR validation through a process combining AI automation and manual review, continuous technical mentorship, production monitoring and proactive incident detection.",
          },
          {
            label: "Product Development",
            text: "End-to-end ownership and hands-on contribution on key products: platforms for generating complex renovation quotes, contract dematerialisation, worksite tracking and a full rebuild of the acquisition funnel.",
          },
          {
            label: "Design System & algorithms",
            text: "Created a cross-cutting design system to align the product ecosystem and speed up new feature development. Designed an algorithmic engine based on the French DPE energy rating to provide renovation scenarios, plus automated property-matching platforms between individuals and tradespeople.",
          },
        ],
        tags: [
          "Next.js",
          "NestJS",
          "React",
          "TanStack",
          "Zustand",
          "TailwindCSS",
          "PostgreSQL",
          "Storybook",
          "Playwright",
          "Jest",
          "Docker",
          "GCP",
        ],
      },
      {
        index: "02",
        company: "Consoneo",
        role: "Full-Stack Developer",
        place: "Lormont",
        period: "Sep. 2021 — Jul. 2023",
        summary:
          "Product and infrastructure development across several B2B applications and internal tools, web and mobile.",
        points: [
          {
            label: "Products",
            text: "Contributions to several key products in the ecosystem, including leading the full rebuild of the consoneo.com showcase site.",
          },
          {
            label: "Internal tools",
            text: "form-builder: internal app for generating dynamic forms for business teams.",
          },
          {
            label: "API",
            text: "API design and implementation (Symfony / ApiPlatform) consumed by web and mobile front-ends.",
          },
        ],
        tags: ["Symfony", "ApiPlatform", "Next.js", "Nuxt", "MySQL", "PHPUnit", "Docker", "AWS"],
      },
      {
        index: "03",
        company: "Bordeaux Métropole Énergies",
        role: "Full-Stack Developer",
        place: "Bordeaux",
        period: "2019 — Sep. 2021",
        summary:
          "Migration and modernization of business applications for a public-sector energy operator.",
        points: [
          {
            label: "Modernization",
            text: "Migration and modernization of existing business applications, from Symfony / Zend Framework backends to Vue.js interfaces, on an Oracle database.",
          },
        ],
        tags: ["Symfony", "Zend Framework", "Vue.js", "Oracle", "PHPUnit"],
      },
    ],
  },
};
