/* CONTENIDO DE LA DEMO — edita solo este archivo. */
window.DEMO = {
  marca: {
    nombre: "NEXUS", eslogan: "Agencia creativa premium", whatsapp: "51999000111", email: "hola@nexus.studio",
    ctaNav: { texto: "Empezar proyecto", destino: "contacto" },
    redes: { instagram: "https://instagram.com/", facebook: "https://facebook.com/", tiktok: "https://tiktok.com/", x: "https://x.com/" },
    colores: { primario: "#a855f7", secundario: "#ec4899", acento: "#f5c451", fondo: "#0b0714", superficie: "#160f26", texto: "#f6f1ff", textoSuave: "#bcb0d8" }
  },
  secciones: [
    { tipo: "hero", etiqueta: "★ Agencia full-service", titulo: "Marcas que", resaltado: "dejan huella",
      subtitulo: "Diseño, desarrollo y estrategia digital de alto nivel. Creamos experiencias premium que hacen crecer tu negocio.",
      ctaPrimario: { texto: "Empezar proyecto", destino: "contacto" }, ctaSecundario: { texto: "Ver trabajo", destino: "trabajo" },
      imagen: "https://picsum.photos/seed/nexuslux/900/1100", tarjeta: { titulo: "+200", texto: "marcas potenciadas" },
      notas: ["Diseño premium", "Desarrollo a medida", "Resultados medibles"] },
    { tipo: "logos", titulo: "Marcas que confían en NEXUS", marcas: ["Aurora", "Volt", "Lumina", "Quartz", "Móvitas", "Élan", "Zenith"] },
    { tipo: "cards", id: "servicios", menu: "Servicios", etiqueta: "Qué hacemos", titulo: "Servicios de alto impacto", columnas: 3,
      items: [
        { icono: "🎨", titulo: "Branding & identidad", texto: "Creamos marcas memorables con estrategia, logo y sistema visual completo." },
        { icono: "💻", titulo: "Diseño & desarrollo web", texto: "Sitios y plataformas a medida, rápidos, seguros y hermosos." },
        { icono: "📈", titulo: "Marketing digital", texto: "Campañas que convierten: SEO, ads y contenido con datos." },
        { icono: "🛍️", titulo: "E-commerce", texto: "Tiendas online completas listas para vender desde el día uno." },
        { icono: "⚙️", titulo: "Sistemas a medida", texto: "Paneles, apps y automatizaciones para escalar tu operación." },
        { icono: "🎬", titulo: "Contenido & motion", texto: "Fotografía, video y animación que elevan tu marca." }
      ] },
    { tipo: "split", etiqueta: "Cómo trabajamos", titulo: "Estrategia primero, magia después", alt: true,
      texto: "No solo diseñamos bonito: entendemos tu negocio y construimos soluciones que generan resultados reales y medibles.",
      imagen: "https://picsum.photos/seed/nexusteam/800/640", imagenIzq: true,
      puntos: ["Equipo senior multidisciplinario", "Proceso claro y colaborativo", "Enfoque total en tus resultados"] },
    { tipo: "stats", items: [ { numero: "+200", texto: "Proyectos" }, { numero: "12", texto: "Años creando" }, { numero: "35", texto: "Premios" }, { numero: "98%", texto: "Clientes que repiten" } ] },
    { tipo: "portfolio", id: "trabajo", menu: "Trabajo", etiqueta: "Portafolio", titulo: "Proyectos que amamos", alt: true,
      items: [
        { imagen: "https://picsum.photos/seed/nx1/700/560", titulo: "Aurora Rebrand", tag: "Branding" },
        { imagen: "https://picsum.photos/seed/nx2/700/560", titulo: "Volt Store", tag: "E-commerce" },
        { imagen: "https://picsum.photos/seed/nx3/700/560", titulo: "Lumina App", tag: "Producto" },
        { imagen: "https://picsum.photos/seed/nx4/700/560", titulo: "Quartz Web", tag: "Web" },
        { imagen: "https://picsum.photos/seed/nx5/700/560", titulo: "Élan Campaign", tag: "Branding" },
        { imagen: "https://picsum.photos/seed/nx6/700/560", titulo: "Zenith Platform", tag: "Producto" }
      ] },
    { tipo: "pricing", id: "planes", menu: "Planes", etiqueta: "Inversión", titulo: "Paquetes premium",
      planes: [
        { nombre: "Esencial", precio: "S/ 2,900", features: ["Sitio web premium", "Diseño a medida", "SEO base", "Soporte 3 meses"], cta: "Cotizar" },
        { nombre: "Signature", precio: "S/ 6,500", destacado: "Más elegido", features: ["Web + e-commerce", "Branding completo", "Marketing de lanzamiento", "Soporte 6 meses"], cta: "Empezar proyecto" },
        { nombre: "Enterprise", precio: "A medida", features: ["Plataforma a medida", "Equipo dedicado", "Estrategia integral", "Soporte prioritario"], cta: "Contactar" }
      ] },
    { tipo: "blog", id: "blog", menu: "Ideas", etiqueta: "Desde el estudio", titulo: "Ideas & tendencias",
      posts: [
        { img: "https://picsum.photos/seed/nxb1/640/400", categoria: "Branding", titulo: "Cómo construir una marca memorable", resumen: "Los pilares que separan a las marcas que se recuerdan de las que se olvidan.", fecha: "18 jul 2026", contenido: "Una marca memorable nace de la coherencia entre lo que dices, cómo te ves y lo que haces sentir. En este artículo desglosamos el proceso que seguimos para construir marcas con alma." },
        { img: "https://picsum.photos/seed/nxb2/640/400", categoria: "Web", titulo: "Tendencias de diseño web 2026", resumen: "Lo que está marcando la pauta este año en experiencia y estética digital.", fecha: "5 jul 2026", contenido: "Del diseño editorial al motion sutil, pasando por paletas expresivas y microinteracciones, repasamos las tendencias que están definiendo la web premium de 2026." },
        { img: "https://picsum.photos/seed/nxb3/640/400", categoria: "Negocio", titulo: "Tu web como motor de ventas", resumen: "Deja de ver tu web como un gasto y conviértela en tu mejor vendedor.", fecha: "22 jun 2026", contenido: "Una web bien pensada trabaja para ti 24/7. Te mostramos cómo estructurarla para captar, convencer y convertir visitantes en clientes." }
      ] },
    { tipo: "testimonios", etiqueta: "Nos recomiendan", titulo: "Clientes que confiaron", alt: true,
      items: [
        { nombre: "Ricardo N.", rol: "CEO, Volt", texto: "NEXUS entendió nuestra visión y la superó. Nuestras ventas online se triplicaron.", avatar: "https://i.pravatar.cc/120?img=14" },
        { nombre: "Isabella M.", rol: "Fundadora, Aurora", texto: "El rebranding fue un antes y un después. Ahora nuestra marca se ve como lo que es.", avatar: "https://i.pravatar.cc/120?img=26" },
        { nombre: "Tomás H.", rol: "Director, Zenith", texto: "Profesionales de otro nivel. La plataforma que construyeron es impecable.", avatar: "https://i.pravatar.cc/120?img=51" }
      ] },
    { tipo: "faq", menu: "FAQ", etiqueta: "Dudas", titulo: "Preguntas frecuentes",
      items: [
        { q: "¿Trabajan con marcas de cualquier rubro?", a: "Sí. Adaptamos nuestra estrategia y diseño a tu industria y objetivos." },
        { q: "¿Cuánto dura un proyecto?", a: "Depende del alcance, pero un sitio premium suele tomar de 3 a 6 semanas." },
        { q: "¿Ofrecen soporte después del lanzamiento?", a: "Sí, todos los paquetes incluyen soporte y podemos gestionar tu web a largo plazo." }
      ] },
    { tipo: "form", id: "contacto", menu: "Contacto", etiqueta: "Contacto", titulo: "Empecemos tu proyecto", alt: true,
      infoTitulo: "Hablemos de tu marca", infoTexto: "Cuéntanos qué necesitas y te enviamos una propuesta a la medida.",
      direccion: "Av. Creativa 100, Barranco, Lima", boton: "Enviar propuesta" },
    { tipo: "cta", titulo: "Creemos algo extraordinario", texto: "Cuéntanos tu proyecto y diseñemos juntos una marca que deje huella.", boton: "Empezar mi proyecto", wa: "Hola NEXUS! Quiero empezar un proyecto premium ★" }
  ]
};
