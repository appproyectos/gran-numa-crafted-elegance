export interface SEOKeyword {
  keyword: string;
  priority: 'high' | 'medium' | 'low';
}

export interface PageAnalysis {
  url: string;
  title: string;
  metaDescription: string;
  h1Tags: string[];
  h2Tags: string[];
  images: ImageAnalysis[];
  internalLinks: LinkAnalysis[];
  externalLinks: LinkAnalysis[];
  keywordDensity: KeywordDensity[];
  isWordPress: boolean;
  wordPressVersion?: string;
}

export interface ImageAnalysis {
  src: string;
  alt: string;
  hasAlt: boolean;
  width?: number;
  height?: number;
  optimizedAlt?: string;
}

export interface LinkAnalysis {
  href: string;
  text: string;
  isOptimized: boolean;
  suggestedText?: string;
}

export interface KeywordDensity {
  keyword: string;
  count: number;
  density: number;
  inTitle: boolean;
  inDescription: boolean;
  inH1: boolean;
  inH2: boolean;
}

export interface SEOScore {
  overall: number;
  title: number;
  description: number;
  keywords: number;
  images: number;
  links: number;
  structure: number;
}

export interface SEOSuggestion {
  type: 'error' | 'warning' | 'info' | 'success';
  category: 'title' | 'description' | 'keywords' | 'images' | 'links' | 'structure' | 'url';
  message: string;
  current?: string;
  suggested?: string;
  priority: 'high' | 'medium' | 'low';
}

export interface SEOReport {
  pageAnalysis: PageAnalysis;
  score: SEOScore;
  suggestions: SEOSuggestion[];
  timestamp: Date;
}
