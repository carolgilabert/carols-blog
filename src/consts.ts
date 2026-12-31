export const AUTHOR = "Daniel Prol";
export const EMAIL = "dprol@uh.edu";

export type Lang = "en" | "es";

export const UI = {
  en: {
    home: "/",
    locale: "en-GB",
    ogLocale: "en_GB",
    siteTitle: "Danny's Blog",
    description: "Posts about programming, education and more.",
    contact: "Questions, corrections or ideas? Email",
    skip: "Skip to content",
    nav: "Main navigation",
    otherLang: "Español",
    allPosts: "All posts",
    toc: "In this post",
    read: "read",
    by: "By",
    tags: "Tags",
    translation: "Leer en español",
    more: "More posts",
  },
  es: {
    home: "/es/",
    locale: "es-ES",
    ogLocale: "es_ES",
    siteTitle: "El blog de Danny",
    description: "Posts sobre programación, educación y más.",
    contact: "¿Preguntas, correcciones o ideas? Escríbeme a",
    skip: "Saltar al contenido",
    nav: "Navegación principal",
    otherLang: "English",
    allPosts: "Todos los posts",
    toc: "En este post",
    read: "de lectura",
    by: "Por",
    tags: "Etiquetas",
    translation: "Read in English",
    more: "Más posts",
  },
} as const;
