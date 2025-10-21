import {
  SEOKeyword,
  PageAnalysis,
  ImageAnalysis,
  LinkAnalysis,
  KeywordDensity,
  SEOScore,
  SEOSuggestion,
  SEOReport
} from '@/types/seo';

/**
 * Analiza una URL y extrae información relevante para SEO
 */
export const analyzeURL = async (url: string, keywords: SEOKeyword[]): Promise<SEOReport> => {
  try {
    // En un entorno real, usarías una API backend para hacer el scraping
    // Por ahora, simulamos el análisis
    const pageAnalysis = await fetchPageContent(url);
    const score = calculateSEOScore(pageAnalysis, keywords);
    const suggestions = generateSuggestions(pageAnalysis, keywords, score);

    return {
      pageAnalysis,
      score,
      suggestions,
      timestamp: new Date(),
    };
  } catch (error) {
    throw new Error(`Error al analizar la URL: ${error}`);
  }
};

/**
 * Simula la obtención del contenido de una página (en producción usaría una API backend)
 */
const fetchPageContent = async (url: string): Promise<PageAnalysis> => {
  // En producción, esto se haría en el backend con cheerio, puppeteer, etc.
  // Por ahora, devolvemos datos de ejemplo para demostración

  const isWordPress = await detectWordPress(url);

  return {
    url,
    title: 'Título de ejemplo de la página',
    metaDescription: 'Esta es una descripción meta de ejemplo',
    h1Tags: ['Título Principal H1'],
    h2Tags: ['Subtítulo 1', 'Subtítulo 2', 'Subtítulo 3'],
    images: [
      {
        src: '/image1.jpg',
        alt: 'Imagen sin optimizar',
        hasAlt: true,
      },
      {
        src: '/image2.jpg',
        alt: '',
        hasAlt: false,
      },
    ],
    internalLinks: [
      {
        href: '/page1',
        text: 'Enlace interno 1',
        isOptimized: false,
      },
    ],
    externalLinks: [
      {
        href: 'https://example.com',
        text: 'haz clic aquí',
        isOptimized: false,
      },
    ],
    keywordDensity: [],
    isWordPress,
    wordPressVersion: isWordPress ? '6.4.0' : undefined,
  };
};

/**
 * Detecta si un sitio web está construido con WordPress
 */
const detectWordPress = async (url: string): Promise<boolean> => {
  // En producción, buscaría patrones de WordPress en el HTML
  // Por ahora, asumimos que es WordPress para demostración
  return true;
};

/**
 * Calcula la densidad de keywords en el contenido
 */
export const calculateKeywordDensity = (
  content: string,
  keywords: SEOKeyword[],
  pageAnalysis: PageAnalysis
): KeywordDensity[] => {
  const wordCount = content.split(/\s+/).length;

  return keywords.map(({ keyword }) => {
    const regex = new RegExp(keyword, 'gi');
    const matches = content.match(regex) || [];
    const count = matches.length;
    const density = (count / wordCount) * 100;

    return {
      keyword,
      count,
      density: parseFloat(density.toFixed(2)),
      inTitle: pageAnalysis.title.toLowerCase().includes(keyword.toLowerCase()),
      inDescription: pageAnalysis.metaDescription.toLowerCase().includes(keyword.toLowerCase()),
      inH1: pageAnalysis.h1Tags.some(h1 => h1.toLowerCase().includes(keyword.toLowerCase())),
      inH2: pageAnalysis.h2Tags.some(h2 => h2.toLowerCase().includes(keyword.toLowerCase())),
    };
  });
};

/**
 * Calcula el score SEO general y por categorías
 */
const calculateSEOScore = (pageAnalysis: PageAnalysis, keywords: SEOKeyword[]): SEOScore => {
  const scores = {
    overall: 0,
    title: 0,
    description: 0,
    keywords: 0,
    images: 0,
    links: 0,
    structure: 0,
  };

  // Score del título (0-100)
  if (pageAnalysis.title) {
    scores.title += 30;
    if (pageAnalysis.title.length >= 30 && pageAnalysis.title.length <= 60) {
      scores.title += 40;
    }
    const hasKeyword = keywords.some(k =>
      pageAnalysis.title.toLowerCase().includes(k.keyword.toLowerCase())
    );
    if (hasKeyword) {
      scores.title += 30;
    }
  }

  // Score de la descripción (0-100)
  if (pageAnalysis.metaDescription) {
    scores.description += 30;
    if (pageAnalysis.metaDescription.length >= 120 && pageAnalysis.metaDescription.length <= 160) {
      scores.description += 40;
    }
    const hasKeyword = keywords.some(k =>
      pageAnalysis.metaDescription.toLowerCase().includes(k.keyword.toLowerCase())
    );
    if (hasKeyword) {
      scores.description += 30;
    }
  }

  // Score de keywords (0-100)
  const keywordScore = keywords.reduce((acc, keyword) => {
    let score = 0;
    const kwLower = keyword.keyword.toLowerCase();

    if (pageAnalysis.title.toLowerCase().includes(kwLower)) score += 25;
    if (pageAnalysis.metaDescription.toLowerCase().includes(kwLower)) score += 25;
    if (pageAnalysis.h1Tags.some(h => h.toLowerCase().includes(kwLower))) score += 25;
    if (pageAnalysis.h2Tags.some(h => h.toLowerCase().includes(kwLower))) score += 25;

    return acc + score;
  }, 0);
  scores.keywords = Math.min(100, keywordScore / keywords.length);

  // Score de imágenes (0-100)
  if (pageAnalysis.images.length > 0) {
    const imagesWithAlt = pageAnalysis.images.filter(img => img.hasAlt).length;
    scores.images = (imagesWithAlt / pageAnalysis.images.length) * 100;
  } else {
    scores.images = 50; // Neutral si no hay imágenes
  }

  // Score de enlaces (0-100)
  const totalLinks = pageAnalysis.internalLinks.length + pageAnalysis.externalLinks.length;
  if (totalLinks > 0) {
    scores.links = 50;
    if (pageAnalysis.internalLinks.length > 0) scores.links += 25;
    if (pageAnalysis.externalLinks.length > 0) scores.links += 25;
  } else {
    scores.links = 30;
  }

  // Score de estructura (0-100)
  if (pageAnalysis.h1Tags.length === 1) {
    scores.structure += 50;
  } else if (pageAnalysis.h1Tags.length > 1) {
    scores.structure += 20;
  }
  if (pageAnalysis.h2Tags.length >= 2) {
    scores.structure += 50;
  }

  // Score general
  scores.overall = Math.round(
    (scores.title + scores.description + scores.keywords +
     scores.images + scores.links + scores.structure) / 6
  );

  return scores;
};

/**
 * Genera sugerencias de optimización SEO
 */
const generateSuggestions = (
  pageAnalysis: PageAnalysis,
  keywords: SEOKeyword[],
  score: SEOScore
): SEOSuggestion[] => {
  const suggestions: SEOSuggestion[] = [];

  // Sugerencias de título
  if (!pageAnalysis.title) {
    suggestions.push({
      type: 'error',
      category: 'title',
      message: 'La página no tiene título. Añade un título descriptivo.',
      priority: 'high',
    });
  } else if (pageAnalysis.title.length < 30) {
    suggestions.push({
      type: 'warning',
      category: 'title',
      message: 'El título es demasiado corto. Recomendado: 30-60 caracteres.',
      current: `${pageAnalysis.title.length} caracteres`,
      suggested: 'Entre 30-60 caracteres',
      priority: 'high',
    });
  } else if (pageAnalysis.title.length > 60) {
    suggestions.push({
      type: 'warning',
      category: 'title',
      message: 'El título es demasiado largo. Puede ser truncado en los resultados de búsqueda.',
      current: `${pageAnalysis.title.length} caracteres`,
      suggested: 'Entre 30-60 caracteres',
      priority: 'medium',
    });
  }

  // Verificar keywords en el título
  const titleHasKeyword = keywords.some(k =>
    pageAnalysis.title.toLowerCase().includes(k.keyword.toLowerCase())
  );
  if (!titleHasKeyword && keywords.length > 0) {
    suggestions.push({
      type: 'warning',
      category: 'title',
      message: 'El título no contiene ninguna de las keywords principales.',
      suggested: `Incluye alguna de estas keywords: ${keywords.map(k => k.keyword).join(', ')}`,
      priority: 'high',
    });
  }

  // Sugerencias de meta descripción
  if (!pageAnalysis.metaDescription) {
    suggestions.push({
      type: 'error',
      category: 'description',
      message: 'La página no tiene meta descripción. Añade una descripción atractiva.',
      priority: 'high',
    });
  } else if (pageAnalysis.metaDescription.length < 120) {
    suggestions.push({
      type: 'warning',
      category: 'description',
      message: 'La meta descripción es demasiado corta.',
      current: `${pageAnalysis.metaDescription.length} caracteres`,
      suggested: 'Entre 120-160 caracteres',
      priority: 'medium',
    });
  } else if (pageAnalysis.metaDescription.length > 160) {
    suggestions.push({
      type: 'warning',
      category: 'description',
      message: 'La meta descripción es demasiado larga.',
      current: `${pageAnalysis.metaDescription.length} caracteres`,
      suggested: 'Entre 120-160 caracteres',
      priority: 'medium',
    });
  }

  // Sugerencias de estructura H1
  if (pageAnalysis.h1Tags.length === 0) {
    suggestions.push({
      type: 'error',
      category: 'structure',
      message: 'La página no tiene etiqueta H1. Añade un título principal.',
      priority: 'high',
    });
  } else if (pageAnalysis.h1Tags.length > 1) {
    suggestions.push({
      type: 'warning',
      category: 'structure',
      message: 'La página tiene múltiples H1. Se recomienda usar solo uno.',
      current: `${pageAnalysis.h1Tags.length} H1 encontrados`,
      suggested: '1 H1 por página',
      priority: 'medium',
    });
  }

  // Sugerencias de H2
  if (pageAnalysis.h2Tags.length === 0) {
    suggestions.push({
      type: 'warning',
      category: 'structure',
      message: 'La página no tiene etiquetas H2. Mejora la estructura con subtítulos.',
      priority: 'low',
    });
  }

  // Sugerencias de imágenes
  const imagesWithoutAlt = pageAnalysis.images.filter(img => !img.hasAlt);
  if (imagesWithoutAlt.length > 0) {
    suggestions.push({
      type: 'warning',
      category: 'images',
      message: `${imagesWithoutAlt.length} imagen(es) sin texto alternativo.`,
      suggested: 'Añade texto alt descriptivo a todas las imágenes',
      priority: 'medium',
    });
  }

  // Sugerencias de keywords en imágenes
  keywords.forEach(keyword => {
    const imagesWithKeyword = pageAnalysis.images.filter(img =>
      img.alt.toLowerCase().includes(keyword.keyword.toLowerCase())
    );
    if (imagesWithKeyword.length === 0 && pageAnalysis.images.length > 0) {
      suggestions.push({
        type: 'info',
        category: 'images',
        message: `Ninguna imagen usa la keyword "${keyword.keyword}" en su texto alt.`,
        suggested: `Incluye "${keyword.keyword}" en el texto alt de imágenes relevantes`,
        priority: 'low',
      });
    }
  });

  // Sugerencias de enlaces
  const poorLinks = pageAnalysis.externalLinks.filter(link =>
    ['click here', 'aquí', 'haz clic', 'más información'].some(poor =>
      link.text.toLowerCase().includes(poor)
    )
  );
  if (poorLinks.length > 0) {
    suggestions.push({
      type: 'warning',
      category: 'links',
      message: 'Algunos enlaces usan texto genérico.',
      suggested: 'Usa texto descriptivo que incluya keywords relevantes',
      priority: 'low',
    });
  }

  // Sugerencias de URL
  const urlHasKeyword = keywords.some(k =>
    pageAnalysis.url.toLowerCase().includes(k.keyword.toLowerCase().replace(/\s+/g, '-'))
  );
  if (!urlHasKeyword && keywords.length > 0) {
    suggestions.push({
      type: 'info',
      category: 'url',
      message: 'La URL no contiene keywords principales.',
      suggested: 'Considera usar URLs amigables con keywords: /keyword-principal/',
      priority: 'medium',
    });
  }

  return suggestions.sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
};

/**
 * Genera sugerencias optimizadas de texto alt para imágenes
 */
export const generateOptimizedAlt = (
  imageSrc: string,
  currentAlt: string,
  keywords: SEOKeyword[],
  context: string
): string => {
  if (!currentAlt && keywords.length > 0) {
    const mainKeyword = keywords.find(k => k.priority === 'high') || keywords[0];
    return `${mainKeyword.keyword} - imagen descriptiva`;
  }

  if (currentAlt && keywords.length > 0) {
    const hasKeyword = keywords.some(k =>
      currentAlt.toLowerCase().includes(k.keyword.toLowerCase())
    );
    if (!hasKeyword) {
      const mainKeyword = keywords.find(k => k.priority === 'high') || keywords[0];
      return `${currentAlt} - ${mainKeyword.keyword}`;
    }
  }

  return currentAlt || 'Imagen descriptiva';
};

/**
 * Genera sugerencias de meta descripción optimizada
 */
export const generateOptimizedDescription = (
  currentDescription: string,
  keywords: SEOKeyword[],
  pageTitle: string
): string => {
  const targetLength = 150;
  const mainKeywords = keywords.filter(k => k.priority === 'high').slice(0, 2);

  if (!currentDescription) {
    return `Descubre ${mainKeywords.map(k => k.keyword).join(' y ')}. ${pageTitle}.`;
  }

  let optimized = currentDescription;

  // Ajustar longitud
  if (optimized.length > 160) {
    optimized = optimized.substring(0, 157) + '...';
  }

  // Añadir keywords si faltan
  mainKeywords.forEach(keyword => {
    if (!optimized.toLowerCase().includes(keyword.keyword.toLowerCase())) {
      if (optimized.length + keyword.keyword.length + 2 <= 160) {
        optimized = `${optimized} ${keyword.keyword}`;
      }
    }
  });

  return optimized;
};

/**
 * Genera sugerencia de título optimizado
 */
export const generateOptimizedTitle = (
  currentTitle: string,
  keywords: SEOKeyword[]
): string => {
  const mainKeyword = keywords.find(k => k.priority === 'high') || keywords[0];

  if (!currentTitle) {
    return mainKeyword ? `${mainKeyword.keyword} - Título Optimizado` : 'Título Optimizado SEO';
  }

  // Si el título no tiene la keyword principal, agregarla
  if (mainKeyword && !currentTitle.toLowerCase().includes(mainKeyword.keyword.toLowerCase())) {
    const newTitle = `${mainKeyword.keyword} | ${currentTitle}`;
    if (newTitle.length <= 60) {
      return newTitle;
    }
  }

  // Ajustar longitud
  if (currentTitle.length > 60) {
    return currentTitle.substring(0, 57) + '...';
  }

  return currentTitle;
};
