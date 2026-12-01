"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const AVAILABLE_PROJECT_FILES = [
  "laptop-plateada-tienda-modaviva-1.png",
  "mockup-movil-tienda-modaviva-2.png",
  "mockup-movil-modaviva-negro-3.png",
  "tablet-modaviva-moda-con-proposito-4.png",
  "modaviva-diseno-web-con-proposito.png",
  "mockup-editorial-pasaporte-terror.png",
  "mision-kenia-instagram.png",
  "maqueta-instagram-mision-kenya-2027.png",
  "tu-momento-tu-piel-tu-cuidado.png",
  "mockup-redes-sociales-medysan-6.png",
  "mockup-aluna-instagram.png",
  "el-signo-de-la-calle-sobre-piedra.png",
  "coco-cafe-ritual.png",
  "suavidad-floral-rutina.png",
  "recepcion-dental-logo-medysan-2.png",
  "papeleria-medysan-mesa-clara-1.png",
  "mockup-smartphone-anuncio-dove.png",
  "manual-identidad-visual-medysan-5.png",
  "la-calma-de-lo-simple.png",
  "kit-bienvenida-dental-medysan-4.png",
  "espectacular-volaris-cdmx.png",
  "catrina-enmarcada-galeria-contemporanea.png",
  "bordado-medysan-uniforme-clinico-3.png",
  "bodegon-calabazas-velas.png",
  "anuncio-rolex-avenida-urbana.png"
];

const FEATURED_GROUPS = [
  {
    id: "medysan",
    title: "MEDYSAN",
    category: "Identidad visual",
    filterCategory: "identidad-visual",
    shortDescription:
      "Identidad visual para una marca dental, aplicada en papelería, espacios, uniformes y comunicación digital.",
    longDescription:
      "Proyecto de identidad visual para MEDYSAN. La galería reúne aplicaciones de la marca en papelería, recepción, uniforme clínico, kit de bienvenida, manual de identidad y redes sociales, para mostrar cómo funciona en distintos formatos.",
    images: [
      { label: "Papelería MEDYSAN sobre mesa clara", hints: ["papeleria medysan sobre mesa clara"] },
      { label: "Recepción dental moderna con logo MEDYSAN", hints: ["recepcion dental moderna con logo medysan"] },
      { label: "Bordado MEDYSAN en uniforme clínico", hints: ["bordado medysan en uniforme clinico"] },
      { label: "Kit de bienvenida dental MEDYSAN", hints: ["kit de bienvenida dental medysan"] },
      { label: "Manual de identidad visual MEDYSAN", hints: ["manual de identidad visual medysan"] },
      { label: "Mockup de redes sociales para Medysan", hints: ["mockup de redes sociales para medysan"] }
    ]
  },
  {
    id: "rolex",
    title: "Rolex",
    category: "Diseño publicitario",
    filterCategory: "publicidad",
    shortDescription:
      "Propuesta de anuncio para Rolex presentada en un soporte publicitario urbano.",
    longDescription:
      "Pieza publicitaria centrada en la presentación del reloj mediante un fondo oscuro y luces doradas. El mockup muestra su aplicación en un anuncio urbano.",
    images: [{ label: "Anuncio Rolex en avenida urbana", hints: ["anuncio rolex en avenida urbana"] }]
  },
  {
    id: "volaris",
    title: "Volaris",
    category: "Diseño publicitario",
    filterCategory: "publicidad",
    shortDescription:
      "Propuesta gráfica para Volaris aplicada en un espectacular urbano.",
    longDescription:
      "Exploración de una pieza publicitaria para gran formato. El mockup permite observar la composición y la jerarquía de la información en un soporte exterior.",
    images: [{ label: "Espectacular de Volaris en CDMX", hints: ["espectacular de volaris en cdmx"] }]
  },
  {
    id: "el-signo-de-la-calle",
    title: "El signo de la calle",
    category: "Diseño editorial",
    filterCategory: "editorial",
    shortDescription:
      "Proyecto editorial presentado mediante un mockup de la publicación.",
    longDescription:
      "Presentación de El signo de la calle en un contexto físico para mostrar la portada y la apariencia de la publicación.",
    images: [{ label: "El signo de la calle sobre piedra", hints: ["el signo de la calle sobre piedra"] }]
  },
  {
    id: "aluna",
    title: "Alúna",
    category: "Diseño para redes sociales",
    filterCategory: null,
    shortDescription:
      "Pieza de comunicación digital para Alúna presentada en Instagram.",
    longDescription:
      "Aplicación de una pieza gráfica de Alúna en una publicación de Instagram. El mockup muestra cómo se presenta el diseño dentro de la interfaz móvil.",
    images: [{ label: "Mockup de Alúna en Instagram", hints: ["mockup de aluna en instagram"] }]
  },
  {
    id: "dove",
    title: "Dove",
    category: "Diseño publicitario",
    filterCategory: "publicidad",
    shortDescription:
      "Propuesta publicitaria para Dove y su adaptación a una publicación móvil.",
    longDescription:
      "El proyecto presenta una pieza publicitaria de Dove y su aplicación en un smartphone, para observar la composición tanto en el anuncio como dentro de un formato digital.",
    images: [
      { label: "Tu momento, tu piel, tu cuidado", hints: ["tu momento tu piel tu cuidado"] },
      { label: "Mockup de smartphone mostrando anuncio Dove", hints: ["mockup de smartphone mostrando anuncio dove"] }
    ]
  },
  {
    id: "coco-y-cafe",
    title: "Coco y café",
    category: "Diseño publicitario",
    filterCategory: "publicidad",
    shortDescription:
      "Anuncio de producto con una composición centrada en coco y café.",
    longDescription:
      "Pieza publicitaria que presenta el producto junto con elementos de coco y café. La composición relaciona el envase con los ingredientes mostrados en el anuncio.",
    images: [{ label: "Coco y café para tu ritual", hints: ["coco y cafe para tu ritual"] }]
  },
  {
    id: "la-calma-de-lo-simple",
    title: "La calma de lo simple",
    category: "Diseño publicitario",
    filterCategory: "publicidad",
    shortDescription:
      "Pieza publicitaria con fotografía y texto en una composición de tonos claros.",
    longDescription:
      "Propuesta gráfica que organiza la fotografía y el mensaje mediante una composición de tonos claros y espacios amplios.",
    images: [{ label: "La calma de lo simple", hints: ["la calma de lo simple"] }]
  },
  {
    id: "suavidad-floral",
    title: "Suavidad floral",
    category: "Diseño publicitario",
    filterCategory: "publicidad",
    shortDescription:
      "Anuncio de producto con elementos florales y una paleta rosa.",
    longDescription:
      "Pieza publicitaria que combina la imagen del producto con flores y tonos rosas. La composición mantiene el envase y el mensaje como elementos principales.",
    images: [{ label: "Suavidad floral para tu rutina", hints: ["suavidad floral para tu rutina"] }]
  },
  {
    id: "bodegon-calabazas-velas",
    title: "Bodegón de calabazas y velas",
    category: "Ilustración",
    filterCategory: "ilustracion",
    shortDescription:
      "Bodegón presentado como una pieza enmarcada en un espacio de exhibición.",
    longDescription:
      "Presentación del bodegón de calabazas y velas mediante un mockup enmarcado, para mostrar la pieza y su relación visual con un espacio de exhibición.",
    images: [{ label: "Bodegón de calabazas y velas", hints: ["bodegon de calabazas y velas"] }]
  },
  {
    id: "catrina",
    title: "Catrina",
    category: "Ilustración",
    filterCategory: "ilustracion",
    shortDescription:
      "Ilustración de una catrina presentada en un espacio de galería.",
    longDescription:
      "Aplicación de la ilustración de una catrina en un mockup enmarcado. La vista permite observar la obra dentro de un espacio de exhibición.",
    images: [{ label: "Catrina enmarcada en galería contemporánea", hints: ["catrina enmarcada en galeria contemporanea"] }]
  }
];

const LEGACY_PROJECTS = [
  {
    id: "pasaporte-terror",
    title: "Pasaporte del terror",
    category: "Diseño editorial",
    filterCategory: "editorial",
    shortDescription:
      "Diseño editorial inspirado en relatos de terror con una dirección visual común.",
    longDescription:
      "Proyecto editorial inspirado en relatos de terror. Reúne portadas, sinopsis y recursos gráficos en una publicación con dirección visual común.",
    palette: ["#493326", "#596447", "#d99a8c"],
    images: [
      {
        label: "Mockup editorial del pasaporte del terror",
        hints: ["mockup editorial del pasaporte del terror"]
      }
    ]
  },
  {
    id: "mision-internacional",
    title: "Misión internacional",
    category: "Comunicación · Motion",
    filterCategory: null,
    shortDescription:
      "Pieza audiovisual con narración, mapas y recursos animados de tono cálido.",
    longDescription:
      "Pieza audiovisual para comunicar una misión internacional mediante narración, mapas, fotografías y recursos animados.",
    palette: ["#c85f3c", "#e5d5c9", "#596447"],
    images: [
      {
        label: "Maqueta de Instagram con Misión Kenya 2027",
        hints: ["maqueta de instagram con mision kenya 2027"]
      },
      {
        label: "Misión en Kenia en Instagram",
        hints: ["mision en kenia en instagram"]
      }
    ]
  },
  {
    id: "moda-viva",
    title: "Moda Viva",
    category: "Diseño web · Prototipo",
    filterCategory: "diseno-web",
    shortDescription:
      "Exploración de tienda digital para moda sustentable con enfoque editorial.",
    longDescription:
      "Exploración de una tienda digital para una marca de moda sustentable, con navegación de productos, tallas y contenido editorial.",
    palette: ["#e83f6f", "#161616", "#e5d5c9"],
    images: [
      {
        label: "Laptop plateada con tienda MODAVIVA",
        hints: ["laptop plateada con tienda modaviva"]
      },
      {
        label: "Mockup móvil de tienda MODAVIVA",
        hints: ["mockup movil de tienda modaviva"]
      },
      {
        label: "Mockup móvil de Modaviva en negro",
        hints: ["mockup movil de modaviva en negro"]
      },
      {
        label: "Tablet MODAVIVA, moda con propósito",
        hints: ["tablet modaviva moda con proposito"]
      },
      {
        label: "MODAVIVA diseño web con propósito",
        hints: ["modaviva diseno web con proposito"]
      }
    ]
  },
  
];

const MODAL_FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

const DESIGNER_PORTRAIT = "/estudio/Erika.png";

const SPECIALTY_ITEMS = [
  {
    id: "ilustracion",
    label: "Ilustración",
    heading: "También diseño desde el dibujo.",
    description:
      "Trabajo con ilustración en acrílico y acuarela, además de explorar cómo integrarla en piezas gráficas."
  },
  {
    id: "fotografia",
    label: "Fotografía",
    heading: "Observar también es parte de diseñar.",
    description:
      "La fotografía es otra de las disciplinas que exploro y que forma parte de mi trabajo visual."
  },
  {
    id: "editorial",
    label: "Editorial",
    heading: "Dar orden a lo que queremos contar.",
    description:
      "Me interesa organizar texto e imagen mediante la composición, la jerarquía y el ritmo de las páginas."
  }
];

const PROCESS_STEPS = [
  {
    id: "conversamos",
    number: "01",
    title: "Conversamos",
    description:
      "Me cuentas qué necesitas, a quién quieres llegar y qué te gustaría comunicar. A partir de eso, definimos el punto de partida."
  },
  {
    id: "exploramos",
    number: "02",
    title: "Exploramos",
    description:
      "Reunimos referencias y probamos ideas para encontrar una dirección visual relacionada con tu proyecto."
  },
  {
    id: "disenamos",
    number: "03",
    title: "Diseñamos",
    description:
      "Desarrollo la propuesta y sus aplicaciones para que puedas ver cómo funciona en los formatos que necesitas."
  },
  {
    id: "afinamos",
    number: "04",
    title: "Afinamos",
    description:
      "Revisamos la propuesta, ajustamos los detalles y preparo los archivos acordados para la entrega."
  }
];

const CONTACT_SERVICES = [
  "Identidad visual",
  "Editorial",
  "Digital",
  "Web",
  "Fotografía"
];

const PROJECT_FILTERS = [
  { id: "all", label: "Todos" },
  { id: "identidad-visual", label: "Identidad visual" },
  { id: "publicidad", label: "Publicidad" },
  { id: "editorial", label: "Editorial" },
  { id: "ilustracion", label: "Ilustración" },
  { id: "fotografia", label: "Fotografía" },
  { id: "diseno-web", label: "Diseño web" }
];

const WHATSAPP_RAW_NUMBER = "55 18 26 94 46";
const CONTACT_EMAIL = "erika.mendoza1203@gmail.com";

const PROJECT_IMAGE_PATHS = {
  medysan: [
    { label: "Papelería MEDYSAN sobre mesa clara", src: "/proyectos/papeleria-medysan-mesa-clara-1.png" },
    { label: "Recepción dental moderna con logo MEDYSAN", src: "/proyectos/recepcion-dental-logo-medysan-2.png" },
    { label: "Bordado MEDYSAN en uniforme clínico", src: "/proyectos/bordado-medysan-uniforme-clinico-3.png" },
    { label: "Kit de bienvenida dental MEDYSAN", src: "/proyectos/kit-bienvenida-dental-medysan-4.png" },
    { label: "Manual de identidad visual MEDYSAN", src: "/proyectos/manual-identidad-visual-medysan-5.png" },
    { label: "Mockup de redes sociales para Medysan", src: "/proyectos/mockup-redes-sociales-medysan-6.png" }
  ],
  rolex: [{ label: "Anuncio Rolex en avenida urbana", src: "/proyectos/anuncio-rolex-avenida-urbana.png" }],
  volaris: [{ label: "Espectacular de Volaris en CDMX", src: "/proyectos/espectacular-volaris-cdmx.png" }],
  "el-signo-de-la-calle": [
    { label: "El signo de la calle sobre piedra", src: "/proyectos/el-signo-de-la-calle-sobre-piedra.png" }
  ],
  aluna: [{ label: "Mockup de Alúna en Instagram", src: "/proyectos/mockup-aluna-instagram.png" }],
  dove: [
    { label: "Tu momento, tu piel, tu cuidado", src: "/proyectos/tu-momento-tu-piel-tu-cuidado.png" },
    { label: "Mockup de smartphone mostrando anuncio Dove", src: "/proyectos/mockup-smartphone-anuncio-dove.png" }
  ],
  "coco-y-cafe": [{ label: "Coco y café para tu ritual", src: "/proyectos/coco-cafe-ritual.png" }],
  "la-calma-de-lo-simple": [{ label: "La calma de lo simple", src: "/proyectos/la-calma-de-lo-simple.png" }],
  "suavidad-floral": [{ label: "Suavidad floral para tu rutina", src: "/proyectos/suavidad-floral-rutina.png" }],
  "bodegon-calabazas-velas": [
    { label: "Bodegón de calabazas y velas", src: "/proyectos/bodegon-calabazas-velas.png" }
  ],
  catrina: [{ label: "Catrina enmarcada en galería contemporánea", src: "/proyectos/catrina-enmarcada-galeria-contemporanea.png" }],
  "pasaporte-terror": [
    { label: "Mockup editorial del pasaporte del terror", src: "/proyectos/mockup-editorial-pasaporte-terror.png" }
  ],
  "mision-internacional": [
    { label: "Maqueta de Instagram con Misión Kenya 2027", src: "/proyectos/maqueta-instagram-mision-kenya-2027.png" },
    { label: "Misión en Kenia en Instagram", src: "/proyectos/mision-kenia-instagram.png" }
  ],
  "moda-viva": [
    { label: "Laptop plateada con tienda MODAVIVA", src: "/proyectos/laptop-plateada-tienda-modaviva-1.png" },
    { label: "Mockup móvil de tienda MODAVIVA", src: "/proyectos/mockup-movil-tienda-modaviva-2.png" },
    { label: "Mockup móvil de Modaviva en negro", src: "/proyectos/mockup-movil-modaviva-negro-3.png" },
    { label: "Tablet MODAVIVA, moda con propósito", src: "/proyectos/tablet-modaviva-moda-con-proposito-4.png" },
    { label: "MODAVIVA diseño web con propósito", src: "/proyectos/modaviva-diseno-web-con-proposito.png" }
  ]
};

function normalizeName(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function createFileResolver(files) {
  const index = files.map((name) => ({ name, normalized: normalizeName(name) }));
  const used = new Set();

  const resolve = (hints) => {
    for (const hint of hints) {
      const normalizedHint = normalizeName(hint);
      const match = index.find((entry) => !used.has(entry.name) && entry.normalized.includes(normalizedHint));
      if (match) {
        used.add(match.name);
        return match.name;
      }
    }
    return null;
  };

  return { resolve };
}

function fileToPublicUrl(fileName) {
  return `/proyectos/${encodeURIComponent(fileName).replace(/%2F/g, "/")}`;
}

function makePlaceholderCanvas(project, width = 900, height = 620) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return canvas;

  const palette = project.palette ?? ["#493326", "#d99a8c", "#c85f3c"];
  const [base, accent, stroke] = palette;

  context.fillStyle = base;
  context.fillRect(0, 0, width, height);
  const gradient = context.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "rgba(255,255,255,.2)");
  gradient.addColorStop(1, "rgba(0,0,0,.16)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  context.strokeStyle = "rgba(244,236,229,.36)";
  context.lineWidth = 2;
  context.strokeRect(28, 28, width - 56, height - 56);

  context.fillStyle = accent;
  context.beginPath();
  context.arc(width * 0.22, height * 0.32, Math.min(width, height) * 0.14, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = stroke;
  context.beginPath();
  context.arc(width * 0.72, height * 0.68, Math.min(width, height) * 0.18, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#f4ece5";
  context.font = "600 22px Poppins, sans-serif";
  context.fillText((project.category || "Portafolio").toUpperCase(), 48, height - 88);
  context.font = "500 44px Poppins, sans-serif";
  context.fillText(project.title, 48, height - 36);

  return canvas;
}

function buildProjects() {
  const orderedProjects = [
    ...FEATURED_GROUPS.map((project) => ({ ...project, isFeatured: true })),
    ...LEGACY_PROJECTS.map((project) => ({ ...project, isFeatured: false }))
  ];

  return orderedProjects.map((project) => {
    const explicitImages = (PROJECT_IMAGE_PATHS[project.id] ?? []).map((image, index) => ({
      id: `${project.id}-img-${index + 1}`,
      label: image.label,
      src: image.src
    }));
    return {
      ...project,
      images: explicitImages,
      coverImage: explicitImages[0] ?? null
    };
  });
}

function ProjectCover({ project }) {
  const canvasRef = useCallback(
    (element) => {
      if (!element || project.coverImage) return;
      const context = element.getContext("2d");
      const art = makePlaceholderCanvas(project, 960, 620);
      element.width = art.width;
      element.height = art.height;
      context?.drawImage(art, 0, 0);
    },
    [project]
  );

  if (project.coverImage) {
    return (
      <img
        src={project.coverImage.src}
        alt={project.coverImage.label}
        loading="lazy"
        decoding="async"
        className="project-cover-image"
      />
    );
  }

  return <canvas ref={canvasRef} className="project-cover-image" aria-hidden="true" />;
}

export default function Home() {
  const projects = useMemo(() => buildProjects(), []);
  const projectById = useMemo(
    () =>
      projects.reduce((acc, project) => {
        acc[project.id] = project;
        return acc;
      }, {}),
    [projects]
  );

  const [activeView, setActiveView] = useState("gallery");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCompactHeader, setIsCompactHeader] = useState(false);
  const [mobileTopMenuOpen, setMobileTopMenuOpen] = useState(false);
  const [activeSpecialty, setActiveSpecialty] = useState(SPECIALTY_ITEMS[0].id);
  const [activeProcessStep, setActiveProcessStep] = useState(PROCESS_STEPS[0].id);
  const [selectedService, setSelectedService] = useState(CONTACT_SERVICES[0]);
  const [activeProjectFilter, setActiveProjectFilter] = useState("all");
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  const selectedProject = selectedProjectId ? projectById[selectedProjectId] : null;
  const selectedSpecialty =
    SPECIALTY_ITEMS.find((item) => item.id === activeSpecialty) ?? SPECIALTY_ITEMS[0];
  const selectedStep =
    PROCESS_STEPS.find((item) => item.id === activeProcessStep) ?? PROCESS_STEPS[0];
  const availableProjectFilters = useMemo(() => {
    const countByFilter = projects.reduce((acc, project) => {
      if (!project.filterCategory) return acc;
      acc[project.filterCategory] = (acc[project.filterCategory] ?? 0) + 1;
      return acc;
    }, {});

    return PROJECT_FILTERS.filter((filter) => {
      if (filter.id === "all") return true;
      return (countByFilter[filter.id] ?? 0) > 0;
    });
  }, [projects]);
  const visibleProjects = useMemo(() => {
    if (activeProjectFilter === "all") return projects;
    return projects.filter((project) => project.filterCategory === activeProjectFilter);
  }, [projects, activeProjectFilter]);
  const activeFilterLabel =
    availableProjectFilters.find((filter) => filter.id === activeProjectFilter)?.label ??
    "Todos";
  const filteredCountText = `${visibleProjects.length} proyecto${
    visibleProjects.length === 1 ? "" : "s"
  }`;
  const hasRealContactDestination = true;
  const whatsappUrl = useMemo(() => {
    const digits = WHATSAPP_RAW_NUMBER.replace(/\D/g, "");
    const phone = digits.length === 10 ? `52${digits}` : digits;
    const message = `Hola, Eri. Vi tu portafolio de ERAZ y me gustaría platicar contigo sobre un proyecto de ${selectedService}.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }, [selectedService]);

  const mailToUrl = useMemo(() => {
    const subject = `Proyecto de ${selectedService} | ERAZ`;
    const body = `Hola, Eri:\n\nVi tu portafolio de ERAZ y me gustaría platicar contigo sobre un proyecto de ${selectedService}.`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [selectedService]);
  const openerRef = useRef(null);
  const detailDialogRef = useRef(null);
  const detailCloseRef = useRef(null);
  const lightboxRef = useRef(null);
  const lightboxCloseRef = useRef(null);
  const previousActiveElementRef = useRef(null);

  const sphereCanvasRef = useRef(null);
  const gallerySectionRef = useRef(null);
  const projectsSectionRef = useRef(null);
  const aboutSectionRef = useRef(null);
  const orbitApiRef = useRef({ start: () => {}, stop: () => {} });
  const openProjectRef = useRef(() => {});
  const activeViewRef = useRef("gallery");

  const openProject = useCallback((projectId, triggerElement) => {
    if (!projectById[projectId]) return;
    openerRef.current = triggerElement ?? null;
    setSelectedProjectId(projectId);
    setLightboxImage(null);
  }, [projectById]);

  const closeProject = useCallback(() => {
    setSelectedProjectId(null);
    setLightboxImage(null);
  }, []);

  openProjectRef.current = openProject;

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (["gallery", "projects", "about"].includes(hash)) {
      setActiveView(hash);
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (["gallery", "projects", "about"].includes(hash)) {
        setActiveView(hash);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (window.location.hash !== `#${activeView}`) {
      window.history.replaceState(null, "", `#${activeView}`);
    }
  }, [activeView]);

  useEffect(() => {
    activeViewRef.current = activeView;
    setMenuOpen(false);
    setMobileTopMenuOpen(false);
    if (activeView === "gallery") orbitApiRef.current.start();
    else orbitApiRef.current.stop();
  }, [activeView]);

  useEffect(() => {
    const sectionMap = {
      gallery: gallerySectionRef.current,
      projects: projectsSectionRef.current,
      about: aboutSectionRef.current
    };
    const activeSection = sectionMap[activeView] ?? null;
    if (!activeSection) {
      setIsCompactHeader(false);
      return undefined;
    }

    const updateCompactState = () => {
      const scrollTop = activeSection.scrollTop ?? 0;
      setIsCompactHeader((previous) => {
        if (!previous && scrollTop > 80) return true;
        if (previous && scrollTop < 30) return false;
        return previous;
      });
    };

    updateCompactState();
    activeSection.addEventListener("scroll", updateCompactState, { passive: true });

    return () => {
      activeSection.removeEventListener("scroll", updateCompactState);
    };
  }, [activeView]);

  useEffect(() => {
    if (isCompactHeader) {
      setMenuOpen(false);
    } else {
      setMobileTopMenuOpen(false);
    }
  }, [isCompactHeader]);

  useEffect(() => {
    if (!mobileTopMenuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMobileTopMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileTopMenuOpen]);

  useEffect(() => {
    if (activeProjectFilter === "all") return;
    const stillAvailable = availableProjectFilters.some(
      (filter) => filter.id === activeProjectFilter
    );
    if (!stillAvailable) setActiveProjectFilter("all");
  }, [activeProjectFilter, availableProjectFilters]);

  useEffect(() => {
    if (!selectedProject) return undefined;

    previousActiveElementRef.current = document.activeElement;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const focusDialog = () => {
      detailCloseRef.current?.focus();
    };
    const frame = requestAnimationFrame(focusDialog);

    const trapFocus = (event) => {
      if (event.key === "Escape") {
        if (lightboxImage) setLightboxImage(null);
        else closeProject();
        return;
      }

      if (event.key !== "Tab" || !detailDialogRef.current) return;
      const focusable = Array.from(detailDialogRef.current.querySelectorAll(MODAL_FOCUSABLE)).filter(
        (element) => !element.hasAttribute("disabled")
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", trapFocus);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", trapFocus);
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      const opener = openerRef.current;
      if (opener && typeof opener.focus === "function") {
        opener.focus();
      } else if (previousActiveElementRef.current?.focus) {
        previousActiveElementRef.current.focus();
      }
    };
  }, [selectedProject, closeProject, lightboxImage]);

  useEffect(() => {
    if (!lightboxImage) return undefined;

    const frame = requestAnimationFrame(() => {
      lightboxCloseRef.current?.focus();
    });

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxImage(null);
        return;
      }
      if (event.key !== "Tab" || !lightboxRef.current) return;
      const focusable = Array.from(lightboxRef.current.querySelectorAll(MODAL_FOCUSABLE)).filter(
        (element) => !element.hasAttribute("disabled")
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxImage]);

  useEffect(() => {
    const canvas = sphereCanvasRef.current;
    if (!canvas) return undefined;

    let active = true;
    let raf = null;
    let renderer = null;
    let scene = null;
    let camera = null;
    let group = null;
    let raycaster = null;
    let mouse = null;
    const meshes = [];
    let velocity = { x: 0, y: 0 };
    let dragging = false;
    let dragDistance = 0;
    let previousPoint = { x: 0, y: 0 };

    const listeners = [];
    const addListener = (element, event, handler, options) => {
      element.addEventListener(event, handler, options);
      listeners.push(() => element.removeEventListener(event, handler, options));
    };

    const run = async () => {
      try {
        const THREE = await import("three");
        if (!active) return;

        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: !window.matchMedia("(pointer: coarse)").matches
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setClearColor(0xe5d5c9, 0);

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 100);
        group = new THREE.Group();
        scene.add(group);
        raycaster = new THREE.Raycaster();
        mouse = new THREE.Vector2();

        const loadImage = (src) =>
          new Promise((resolve, reject) => {
            const image = new Image();
            image.decoding = "async";
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = src;
          });

        const trimNeutralBorder = (image) => {
          const maxProbe = 1400;
          const scale = Math.min(1, maxProbe / Math.max(image.width, image.height));
          const probeWidth = Math.max(1, Math.round(image.width * scale));
          const probeHeight = Math.max(1, Math.round(image.height * scale));
          const probe = document.createElement("canvas");
          probe.width = probeWidth;
          probe.height = probeHeight;
          const probeCtx = probe.getContext("2d");
          if (!probeCtx) {
            return { x: 0, y: 0, width: image.width, height: image.height };
          }

          probeCtx.drawImage(image, 0, 0, probeWidth, probeHeight);
          const pixels = probeCtx.getImageData(0, 0, probeWidth, probeHeight).data;
          const maxTrimX = Math.floor(probeWidth * 0.16);
          const maxTrimY = Math.floor(probeHeight * 0.16);
          const threshold = 0.986;

          const isNeutral = (index) => {
            const alpha = pixels[index + 3];
            if (alpha < 240) return false;
            const red = pixels[index];
            const green = pixels[index + 1];
            const blue = pixels[index + 2];
            const spread = Math.max(red, green, blue) - Math.min(red, green, blue);
            const brightness = (red + green + blue) / 3;
            return brightness > 236 && spread < 20;
          };

          const rowMostlyNeutral = (row) => {
            let neutral = 0;
            for (let x = 0; x < probeWidth; x += 1) {
              const idx = (row * probeWidth + x) * 4;
              if (isNeutral(idx)) neutral += 1;
            }
            return neutral / probeWidth >= threshold;
          };

          const colMostlyNeutral = (col) => {
            let neutral = 0;
            for (let y = 0; y < probeHeight; y += 1) {
              const idx = (y * probeWidth + col) * 4;
              if (isNeutral(idx)) neutral += 1;
            }
            return neutral / probeHeight >= threshold;
          };

          let top = 0;
          while (top < maxTrimY && rowMostlyNeutral(top)) top += 1;
          let bottom = probeHeight - 1;
          while (bottom > probeHeight - 1 - maxTrimY && rowMostlyNeutral(bottom)) bottom -= 1;
          let left = 0;
          while (left < maxTrimX && colMostlyNeutral(left)) left += 1;
          let right = probeWidth - 1;
          while (right > probeWidth - 1 - maxTrimX && colMostlyNeutral(right)) right -= 1;

          const croppedProbeWidth = right - left + 1;
          const croppedProbeHeight = bottom - top + 1;
          if (croppedProbeWidth < probeWidth * 0.7 || croppedProbeHeight < probeHeight * 0.7) {
            return { x: 0, y: 0, width: image.width, height: image.height };
          }

          return {
            x: Math.round(left / scale),
            y: Math.round(top / scale),
            width: Math.round(croppedProbeWidth / scale),
            height: Math.round(croppedProbeHeight / scale)
          };
        };

        const makeCoverTexture = async (project) => {
          if (!project.coverImage) {
            const placeholder = makePlaceholderCanvas(project, 900, 620);
            return {
              source: placeholder,
              width: placeholder.width,
              height: placeholder.height
            };
          }
          try {
            const image = await loadImage(project.coverImage.src);
            const crop = trimNeutralBorder(image);
            const targetMax = 1400;
            const scale = Math.min(1, targetMax / Math.max(crop.width, crop.height));
            const textureCanvas = document.createElement("canvas");
            textureCanvas.width = Math.max(1, Math.round(crop.width * scale));
            textureCanvas.height = Math.max(1, Math.round(crop.height * scale));
            const ctx = textureCanvas.getContext("2d");
            if (!ctx) {
              return {
                source: image,
                width: image.width,
                height: image.height
              };
            }
            ctx.drawImage(
              image,
              crop.x,
              crop.y,
              crop.width,
              crop.height,
              0,
              0,
              textureCanvas.width,
              textureCanvas.height
            );
            return {
              source: textureCanvas,
              width: textureCanvas.width,
              height: textureCanvas.height
            };
          } catch (_error) {
            const placeholder = makePlaceholderCanvas(project, 900, 620);
            return {
              source: placeholder,
              width: placeholder.width,
              height: placeholder.height
            };
          }
        };

        for (const project of projects) {
          const textureData = await makeCoverTexture(project);
          if (!active) return;
          const texture = new THREE.CanvasTexture(textureData.source);
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.minFilter = THREE.LinearMipmapLinearFilter;
          texture.magFilter = THREE.LinearFilter;
          const material = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            side: THREE.DoubleSide
          });
          const aspect = textureData.width / textureData.height;
          const longSide = 1.72;
          let planeWidth = aspect >= 1 ? longSide : longSide * aspect;
          let planeHeight = aspect >= 1 ? longSide / aspect : longSide;
          const minSide = 0.78;
          if (planeWidth < minSide) {
            const boost = minSide / planeWidth;
            planeWidth *= boost;
            planeHeight *= boost;
          }
          if (planeHeight < minSide) {
            const boost = minSide / planeHeight;
            planeWidth *= boost;
            planeHeight *= boost;
          }
          const maxSide = 2.04;
          if (planeWidth > maxSide || planeHeight > maxSide) {
            const shrink = maxSide / Math.max(planeWidth, planeHeight);
            planeWidth *= shrink;
            planeHeight *= shrink;
          }
          const mesh = new THREE.Mesh(new THREE.PlaneGeometry(planeWidth, planeHeight), material);
          mesh.userData.projectId = project.id;
          mesh.userData.planeWidth = planeWidth;
          mesh.userData.planeHeight = planeHeight;
          group.add(mesh);
          meshes.push(mesh);
        }

        const layoutOrbit = () => {
          if (!camera) return;

          const narrow = window.innerWidth < 640;
          const vh = window.innerHeight;
          const hero = document.querySelector(".hero-copy")?.getBoundingClientRect();
          const logo = document.querySelector(".brand")?.getBoundingClientRect();
          const dock = document.querySelector(".dock")?.getBoundingClientRect();
          const hint = document.querySelector(".sphere-hint")?.getBoundingClientRect();
          const maxPlaneHeight = Math.max(...meshes.map((mesh) => mesh.userData.planeHeight || 1.2));
          const maxPlaneWidth = Math.max(...meshes.map((mesh) => mesh.userData.planeWidth || 1.75));

          camera.aspect = window.innerWidth / window.innerHeight;
          const tanV = Math.tan((52 * Math.PI) / 180 / 2);
          const tanH = tanV * camera.aspect;
          let distance = narrow ? 13.5 : 11.6;
          const cardPx = (d) => (maxPlaneHeight * vh) / (2 * d * tanV);
          const verticalGap = Math.max(32, Math.min(96, vh * 0.12));
          const maxCardPixels = verticalGap + 44;
          if (cardPx(distance) > maxCardPixels) {
            distance *= cardPx(distance) / maxCardPixels;
          }
          const cardNdcW = maxPlaneWidth / (distance * tanH);
          if (cardNdcW > (narrow ? 0.33 : 0.41)) {
            distance *= cardNdcW / (narrow ? 0.33 : 0.41);
          }
          camera.position.z = distance;
          camera.updateProjectionMatrix();

          const topBoundary = logo ? logo.bottom + 16 : vh * 0.18;
          const bottomBoundary = hint ? hint.top - 16 : dock ? dock.top - 16 : vh * 0.82;
          const heroTop = hero ? hero.top - 14 : vh * 0.36;
          const heroBottom = hero ? hero.bottom + 14 : vh * 0.6;

          const toNdc = (y) => 1 - (2 * y) / vh;
          const frontDepth = distance - 0.24;
          const yFromNdc = (ndc) => ndc * frontDepth * tanV;

          const upperNdc = (toNdc(topBoundary) + toNdc(heroTop)) / 2;
          const lowerNdc = (toNdc(heroBottom) + toNdc(bottomBoundary)) / 2;
          const yUpper = yFromNdc(upperNdc);
          const yLower = yFromNdc(lowerNdc);

          const radiusX = (narrow ? 0.82 : 0.72) * distance * tanH;
          const radiusZ = narrow ? 0.24 : 0.32;
          const perBand = Math.ceil(meshes.length / 2);

          meshes.forEach((mesh, index) => {
            const isUpperBand = index % 2 === 0;
            const slot = Math.floor(index / 2);
            const angleShift = isUpperBand ? 0.26 : 0.26 + Math.PI / Math.max(perBand, 1);
            const angle = (slot / Math.max(perBand, 1)) * Math.PI * 2 + angleShift;
            mesh.position.set(
              Math.cos(angle) * radiusX,
              isUpperBand ? yUpper : yLower,
              Math.sin(angle) * radiusZ
            );
          });
        };

        const resize = () => {
          if (!renderer || !camera) return;
          layoutOrbit();
          renderer.setSize(window.innerWidth, window.innerHeight);
        };

        const setPointer = (event) => {
          const rect = canvas.getBoundingClientRect();
          mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
          mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        };

        const renderLoop = () => {
          if (!renderer || !camera || !group) return;
          raf = requestAnimationFrame(renderLoop);
          if (activeViewRef.current !== "gallery") return;

          if (!dragging) {
            group.rotation.y += velocity.x;
            group.rotation.x += velocity.y;
            velocity.x *= 0.96;
            velocity.y *= 0.96;
            if (group.rotation.x > 0.05) {
              group.rotation.x = 0.05;
              velocity.y = Math.min(0, velocity.y);
            } else if (group.rotation.x < -0.05) {
              group.rotation.x = -0.05;
              velocity.y = Math.max(0, velocity.y);
            }
            if (Math.abs(velocity.x) + Math.abs(velocity.y) < 0.0004) {
              group.rotation.y += 0.00045;
            }
          }

          const yaw = group.rotation.y;
          meshes.forEach((mesh) => {
            const worldX = mesh.position.x * Math.cos(yaw) + mesh.position.z * Math.sin(yaw);
            mesh.quaternion.copy(group.quaternion).invert();
            mesh.rotateY(Math.max(-0.18, Math.min(0.18, worldX * 0.018)));
          });

          renderer.render(scene, camera);
        };

        orbitApiRef.current.start = () => {
          if (!raf) renderLoop();
        };
        orbitApiRef.current.stop = () => {
          if (raf) {
            cancelAnimationFrame(raf);
            raf = null;
          }
        };

        addListener(canvas, "pointerdown", (event) => {
          dragging = true;
          dragDistance = 0;
          previousPoint = { x: event.clientX, y: event.clientY };
          canvas.setPointerCapture(event.pointerId);
        });

        addListener(canvas, "pointermove", (event) => {
          if (!dragging || !group) return;
          const deltaX = event.clientX - previousPoint.x;
          const deltaY = event.clientY - previousPoint.y;
          dragDistance += Math.abs(deltaX) + Math.abs(deltaY);
          group.rotation.y += deltaX * 0.006;
          group.rotation.x = Math.max(-0.05, Math.min(0.05, group.rotation.x + deltaY * 0.006));
          velocity = { x: deltaX * 0.0007, y: deltaY * 0.0007 };
          previousPoint = { x: event.clientX, y: event.clientY };
        });

        addListener(canvas, "pointerup", (event) => {
          if (!camera || !raycaster || !mouse) return;
          dragging = false;
          if (dragDistance > 7) return;
          setPointer(event);
          raycaster.setFromCamera(mouse, camera);
          const hits = raycaster.intersectObjects(meshes);
          if (hits.length > 0) {
            const hitProjectId = hits[0].object.userData.projectId;
            openProjectRef.current(hitProjectId, canvas);
          }
        });

        addListener(
          canvas,
          "wheel",
          (event) => {
            if (!group) return;
            group.rotation.y += event.deltaY * 0.0005;
          },
          { passive: true }
        );

        addListener(window, "resize", resize);
        resize();
        orbitApiRef.current.start();
      } catch (_error) {
        canvas.style.display = "none";
      }
    };

    run();

    return () => {
      active = false;
      orbitApiRef.current.stop();
      listeners.forEach((unsubscribe) => unsubscribe());
      if (renderer) renderer.dispose();
    };
  }, [projects]);

  const switchView = (viewName) => {
    setMenuOpen(false);
    setMobileTopMenuOpen(false);
    setActiveView(viewName);
  };

  const handleContactAction = () => {
    if (!hasRealContactDestination) return;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const bottomNavTabIndex = isCompactHeader ? -1 : 0;

  return (
    <div id="app" className={isCompactHeader ? "compact-header" : ""}>
      <div className="grain" />

      <header className={`site-header ${isCompactHeader ? "compact" : ""}`}>
        <a className="brand" href="#gallery" aria-label="ERAZ, inicio" onClick={() => switchView("gallery")}>
          <img src="/eraz-logo.png" alt="ERAZ" />
        </a>
        <div className="top-note">Diseño con intención · México</div>
      </header>

      <div className={`top-compact-bar ${isCompactHeader ? "visible" : ""}`} aria-hidden={!isCompactHeader}>
        <button
          type="button"
          className="top-compact-logo"
          onClick={() => switchView("gallery")}
          tabIndex={isCompactHeader ? 0 : -1}
          aria-label="Ir a Galería"
        >
          <img src="/eraz-logo.png" alt="ERAZ" />
        </button>

        <div className="top-compact-links" role="navigation" aria-label="Navegación superior">
          <button
            type="button"
            className={activeView === "gallery" ? "active" : ""}
            onClick={() => switchView("gallery")}
            tabIndex={isCompactHeader ? 0 : -1}
          >
            Galería
          </button>
          <button
            type="button"
            className={activeView === "projects" ? "active" : ""}
            onClick={() => switchView("projects")}
            tabIndex={isCompactHeader ? 0 : -1}
          >
            Proyectos
          </button>
          <button
            type="button"
            className={activeView === "about" ? "active" : ""}
            onClick={() => switchView("about")}
            tabIndex={isCompactHeader ? 0 : -1}
          >
            Estudio
          </button>
        </div>

        <button
          type="button"
          className="top-compact-menu-toggle"
          aria-label="Abrir menú superior"
          aria-expanded={mobileTopMenuOpen}
          aria-controls="mobileTopCompactMenu"
          tabIndex={isCompactHeader ? 0 : -1}
          onClick={() => setMobileTopMenuOpen((value) => !value)}
        >
          Menú
        </button>
      </div>

      <div
        id="mobileTopCompactMenu"
        className={`top-compact-mobile-panel ${isCompactHeader && mobileTopMenuOpen ? "open" : ""}`}
        aria-hidden={!isCompactHeader || !mobileTopMenuOpen}
      >
        <button type="button" onClick={() => switchView("gallery")} tabIndex={isCompactHeader && mobileTopMenuOpen ? 0 : -1}>
          Galería
        </button>
        <button type="button" onClick={() => switchView("projects")} tabIndex={isCompactHeader && mobileTopMenuOpen ? 0 : -1}>
          Proyectos
        </button>
        <button type="button" onClick={() => switchView("about")} tabIndex={isCompactHeader && mobileTopMenuOpen ? 0 : -1}>
          Estudio
        </button>
      </div>

      <main>
        <section
          id="gallery"
          ref={gallerySectionRef}
          className={`view ${activeView === "gallery" ? "active" : ""}`}
          aria-label="Galería de proyectos"
        >
          <canvas id="sphere" ref={sphereCanvasRef} />
          <div className="hero-copy">
            <div className="eyebrow">Estudio creativo · Comunicación visual</div>
            <h1>
              Diseño que <em>conecta</em>
              <br />y diferencia.
            </h1>
            <p>Ideas, proyectos y exploraciones visuales de ERAZ. Gira la órbita y descubre el trabajo.</p>
          </div>
          <div className="sphere-hint">
            <i /> arrastra para explorar <i />
          </div>
        </section>

        <section
          id="projects"
          ref={projectsSectionRef}
          className={`view ${activeView === "projects" ? "active" : ""}`}
          aria-label="Índice de proyectos"
        >
          <div className="section-head">
            <div>
              <div className="eyebrow">Selección de proyectos</div>
              <h2>
                Hecho con
                <br />
                intención.
              </h2>
            </div>
            <p>
              Una selección de portafolio académico en comunicación visual. Cada proyecto conserva su contexto y su aplicación principal.
            </p>
          </div>

          <div className="project-filters" role="group" aria-label="Filtrar proyectos por categoría">
            {availableProjectFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={activeProjectFilter === filter.id ? "active" : ""}
                aria-pressed={activeProjectFilter === filter.id}
                onClick={() => setActiveProjectFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <p className="project-count" aria-live="polite" aria-atomic="true">
            {filteredCountText} · {activeFilterLabel}
          </p>

          <div className="project-grid" id="projectGrid" key={activeProjectFilter}>
            {visibleProjects.map((project, index) => (
              <article key={project.id} className="project-card-wrap">
                <button
                  type="button"
                  className="project-card"
                  onClick={(event) => openProject(project.id, event.currentTarget)}
                >
                  <span className="project-visual">
                    <span className="project-visual-inner">
                      <ProjectCover project={project} />
                    </span>
                    <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="view-pill">Ver</span>
                  </span>
                </button>
                <div className="card-meta">
                  <h3 className="card-title">{project.title}</h3>
                  <p className="card-category">{project.category}</p>
                </div>
                <p className="project-summary">{project.shortDescription}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="about"
          ref={aboutSectionRef}
          className={`view ${activeView === "about" ? "active" : ""}`}
          aria-label="Acerca de ERAZ"
        >
          <div className="about-wrap">
            <div className="about-intro">
              <div className="eyebrow">ERAZ · Estudio creativo</div>
              <h2>
                Entender primero.
                <br />
                <span>Diseñar con intención.</span>
              </h2>
              <p>
                ERAZ transforma ideas de emprendimientos y marcas en propuestas visuales estratégicas, versátiles y sensibles. El proceso empieza por comprender qué necesita comunicar cada proyecto.
              </p>
            </div>

            <section className="about-panel designer-panel">
              <div className="designer-media">
                <img src={DESIGNER_PORTRAIT} alt="Retrato de Erika" loading="lazy" decoding="async" />
              </div>
              <div className="designer-content">
                <div className="eyebrow">ERAZ · Perfil creativo</div>
                <h3>Conoce a tu diseñadora</h3>
                <h4>Soy Erika, puedes decirme Eri.</h4>
                <p>
                  Estudio Diseño Gráfico en la Universidad Intercontinental y estoy detrás de ERAZ. Me gusta trabajar con identidad visual, diseño editorial, ilustración y fotografía. Para empezar un proyecto, busco entender qué necesitas comunicar y encontrar una dirección visual que tenga sentido para tu marca.
                </p>

                <div className="specialty-selector" role="group" aria-label="Especialidades">
                  {SPECIALTY_ITEMS.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      className={activeSpecialty === item.id ? "active" : ""}
                      aria-pressed={activeSpecialty === item.id}
                      onClick={() => setActiveSpecialty(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="specialty-panel" aria-live="polite">
                  <div key={selectedSpecialty.id} className="specialty-content">
                    <strong>{selectedSpecialty.heading}</strong>
                    <p>{selectedSpecialty.description}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="about-panel process-panel">
              <div className="eyebrow">Metodología ERAZ</div>
              <h3>De la idea al diseño</h3>
              <p>
                Cada proyecto necesita su propio camino. Estos son los pasos que propongo para empezar a trabajar juntos.
              </p>

              <div className="process-tabs" role="tablist" aria-label="Pasos del proceso">
                {PROCESS_STEPS.map((step) => (
                  <button
                    key={step.id}
                    id={`tab-${step.id}`}
                    type="button"
                    role="tab"
                    aria-selected={activeProcessStep === step.id}
                    aria-controls={`panel-${step.id}`}
                    className={activeProcessStep === step.id ? "active" : ""}
                    onClick={() => setActiveProcessStep(step.id)}
                  >
                    <span>{step.number}</span> {step.title}
                  </button>
                ))}
              </div>

              <div
                id={`panel-${selectedStep.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${selectedStep.id}`}
                className="process-content"
              >
                <div key={selectedStep.id} className="process-content-inner">
                  <div className="process-number">{selectedStep.number}</div>
                  <h4>{selectedStep.title}</h4>
                  <p>{selectedStep.description}</p>
                </div>
              </div>
            </section>

            <section className="about-panel contact-panel" id="contacto">
              <div className="eyebrow">Contacto</div>
              <h3>¿Qué te gustaría crear?</h3>
              <p>Elige una opción para empezar a contarme tu idea.</p>

              <div className="contact-service-options" role="radiogroup" aria-label="Tipo de proyecto">
                {CONTACT_SERVICES.map((service) => (
                  <button
                    key={service}
                    type="button"
                    role="radio"
                    aria-checked={selectedService === service}
                    className={selectedService === service ? "active" : ""}
                    onClick={() => setSelectedService(service)}
                  >
                    {service}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="contact-cta"
                onClick={handleContactAction}
                disabled={!hasRealContactDestination}
                aria-disabled={!hasRealContactDestination}
              >
                Cuéntame tu proyecto
              </button>

              <a className="contact-mail-link" href={mailToUrl}>
                Prefiero escribir por correo
              </a>
            </section>
          </div>
        </section>
      </main>

      <div className={`menu-panel ${menuOpen ? "open" : ""} ${isCompactHeader ? "hidden-ui" : ""}`} id="menuPanel" aria-hidden={isCompactHeader}>
        <p>Soluciones visuales para ideas que quieren tomar forma.</p>
        <button type="button" data-view="about" onClick={() => switchView("about")} tabIndex={bottomNavTabIndex}>
          Conoce ERAZ <small>03</small>
        </button>
        <button type="button" data-view="projects" onClick={() => switchView("projects")} tabIndex={bottomNavTabIndex}>
          Ver proyectos <small>02</small>
        </button>
        <button type="button" data-view="gallery" onClick={() => switchView("gallery")} tabIndex={bottomNavTabIndex}>
          Explorar galería <small>01</small>
        </button>
      </div>

      <nav className={`dock ${isCompactHeader ? "hidden-ui" : ""}`} aria-label="Navegación principal" aria-hidden={isCompactHeader}>
        <button type="button" className="wordmark" data-view="gallery" aria-label="Ir al inicio" onClick={() => switchView("gallery")} tabIndex={bottomNavTabIndex}>
          ERAZ
        </button>
        <span className="divider" />
        <button type="button" data-view="gallery" className={activeView === "gallery" ? "active" : ""} onClick={() => switchView("gallery")} tabIndex={bottomNavTabIndex}>
          <span>Galería</span>
          <span className="num">01</span>
        </button>
        <button type="button" data-view="projects" className={activeView === "projects" ? "active" : ""} onClick={() => switchView("projects")} tabIndex={bottomNavTabIndex}>
          <span>Proyectos</span>
          <span className="num">02</span>
        </button>
        <button type="button" data-view="about" className={activeView === "about" ? "active" : ""} onClick={() => switchView("about")} tabIndex={bottomNavTabIndex}>
          <span>Estudio</span>
          <span className="num">03</span>
        </button>
        <span className="divider" />
        <button type="button" id="menuToggle" aria-label="Abrir menú" onClick={() => setMenuOpen((value) => !value)} tabIndex={bottomNavTabIndex}>
          ·
        </button>
      </nav>

      <div className="footer-note">ERAZ · Diseño que conecta y diferencia</div>

      <div
        className={`detail-backdrop ${selectedProject ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detailTitle"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeProject();
        }}
      >
        {selectedProject && (
          <article className="detail detail-large" ref={detailDialogRef}>
            <button
              type="button"
              className="detail-close"
              aria-label="Cerrar galería"
              onClick={closeProject}
              ref={detailCloseRef}
            >
              ×
            </button>
            <div className="eyebrow" id="detailMeta">
              {selectedProject.category}
            </div>
            <h3 id="detailTitle">{selectedProject.title}</h3>
            <p>{selectedProject.longDescription}</p>

            <div className="detail-tags">
              <span>Proyecto académico</span>
              <span>Portafolio ERAZ</span>
            </div>

            {selectedProject.images.length > 0 ? (
              <div className="project-gallery-grid">
                {selectedProject.images.map((image) => (
                  <button
                    type="button"
                    className="project-gallery-item"
                    key={image.id}
                    onClick={() => setLightboxImage(image)}
                  >
                    <img
                      src={image.src}
                      alt={image.label}
                      loading="lazy"
                      decoding="async"
                    />
                    <span>{image.label}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="missing-gallery-note">
                No hay mockups locales disponibles para este proyecto en `public/proyectos`.
              </div>
            )}
          </article>
        )}
      </div>

      <div
        className={`lightbox-backdrop ${lightboxImage ? "open" : ""}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) setLightboxImage(null);
        }}
      >
        {lightboxImage && (
          <div className="lightbox" ref={lightboxRef} role="dialog" aria-modal="true" aria-label={lightboxImage.label}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxImage(null)}
              ref={lightboxCloseRef}
            >
              Cerrar
            </button>
            <img src={lightboxImage.src} alt={lightboxImage.label} />
            <p>{lightboxImage.label}</p>
          </div>
        )}
      </div>
    </div>
  );
}
