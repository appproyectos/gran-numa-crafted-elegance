# WordPress SEO Optimizer

Una aplicación completa para analizar y optimizar el SEO de sitios WordPress basándose en keywords específicas.

## Características Principales

### 🔍 Análisis Completo de SEO
- **Detección de WordPress**: Identifica automáticamente si un sitio está construido con WordPress
- **Score SEO**: Calcula puntuaciones detalladas para diferentes aspectos del SEO
- **Análisis de Keywords**: Evalúa la presencia y densidad de palabras clave en el contenido

### 📊 Métricas Analizadas

1. **Título de la Página**
   - Longitud óptima (30-60 caracteres)
   - Presencia de keywords principales
   - Score individual

2. **Meta Descripción**
   - Longitud recomendada (120-160 caracteres)
   - Inclusión de keywords
   - Optimización para CTR

3. **Estructura del Contenido**
   - Análisis de etiquetas H1 (debe haber solo una)
   - Distribución de H2 para mejor estructura
   - Jerarquía semántica

4. **Imágenes**
   - Detección de imágenes sin texto ALT
   - Sugerencias de texto ALT optimizado con keywords
   - Análisis de accesibilidad

5. **Enlaces**
   - Enlaces internos y externos
   - Calidad del anchor text
   - Identificación de enlaces con texto genérico

6. **URLs**
   - URLs amigables para SEO
   - Presencia de keywords en la URL
   - Estructura optimizada

### ✨ Funcionalidades

#### Gestión de Keywords
- Añadir múltiples keywords
- Asignar prioridades (Alta, Media, Baja)
- Las keywords de alta prioridad tienen más peso en el análisis

#### Sugerencias Inteligentes
- **Errores Críticos**: Problemas que deben corregirse inmediatamente
- **Advertencias**: Aspectos que necesitan mejora
- **Información**: Sugerencias para optimización adicional
- **Éxitos**: Aspectos bien implementados

#### Panel de Resultados
Cuatro pestañas con información detallada:

1. **Sugerencias**: Lista priorizada de mejoras
2. **Contenido**: Análisis de título, descripción y estructura H
3. **Imágenes**: Revisión de texto ALT y optimización
4. **Keywords**: Distribución de keywords en diferentes elementos

## Uso de la Aplicación

### 1. Acceso
Navega a `/seo-optimizer` o haz clic en el botón "SEO Optimizer" en la barra de navegación.

### 2. Configuración del Análisis

#### Paso 1: Ingresar URL
```
https://ejemplo.com/mi-pagina
```
Ingresa la URL completa de la página que deseas analizar.

#### Paso 2: Añadir Keywords
1. Escribe la keyword en el campo de texto
2. Selecciona la prioridad:
   - **Alta**: Keywords principales de tu negocio
   - **Media**: Keywords secundarias relacionadas
   - **Baja**: Keywords de cola larga o complementarias
3. Haz clic en el botón "+" o presiona Enter

Ejemplo de keywords para una tienda de muebles:
- "muebles artesanales" (Alta)
- "muebles málaga" (Alta)
- "restauración de muebles" (Media)
- "diseño de interiores" (Media)
- "muebles vintage" (Baja)

### 3. Analizar
Haz clic en el botón "Analizar SEO" para iniciar el proceso.

### 4. Revisar Resultados

#### Score General
Un número de 0-100 que indica la calidad SEO general:
- **80-100**: Excelente
- **60-79**: Bueno
- **40-59**: Regular
- **0-39**: Necesita mejoras

#### Sugerencias Priorizadas
Revisa las sugerencias en orden de prioridad:
1. Corrige primero los **errores** (rojo)
2. Luego las **advertencias** (amarillo)
3. Finalmente implementa las **sugerencias informativas** (azul)

## Mejores Prácticas

### Keywords
- ✅ Usa 3-5 keywords principales
- ✅ Incluye variaciones naturales
- ✅ Considera la intención de búsqueda
- ❌ Evita keyword stuffing

### Título
- ✅ 30-60 caracteres
- ✅ Incluye keyword principal al inicio
- ✅ Haz que sea atractivo y clickeable
- ❌ No uses solo mayúsculas

### Meta Descripción
- ✅ 120-160 caracteres
- ✅ Incluye call-to-action
- ✅ Usa 1-2 keywords principales
- ❌ No copies el título

### Imágenes
- ✅ Todas las imágenes deben tener ALT
- ✅ El ALT debe ser descriptivo
- ✅ Incluye keywords cuando sea natural
- ❌ No uses "imagen de" en el ALT

### Estructura
- ✅ Una sola etiqueta H1 por página
- ✅ Usa H2 para secciones principales
- ✅ Jerarquía lógica (H1 > H2 > H3)
- ❌ No saltes niveles de encabezados

## Arquitectura Técnica

### Componentes Principales

```
src/
├── types/
│   └── seo.ts                    # Tipos TypeScript para SEO
├── services/
│   └── seoAnalyzer.ts            # Lógica de análisis SEO
└── components/
    └── seo/
        ├── SEOOptimizer.tsx      # Componente principal
        ├── SEOReportDisplay.tsx  # Visualización de resultados
        └── KeywordManager.tsx    # Gestión de keywords
```

### Tipos de Datos

#### SEOKeyword
```typescript
{
  keyword: string;
  priority: 'high' | 'medium' | 'low';
}
```

#### SEOReport
```typescript
{
  pageAnalysis: PageAnalysis;
  score: SEOScore;
  suggestions: SEOSuggestion[];
  timestamp: Date;
}
```

### Funciones Principales

1. **analyzeURL()**: Analiza una URL y genera un reporte completo
2. **calculateKeywordDensity()**: Calcula la densidad de keywords
3. **generateSuggestions()**: Genera sugerencias de optimización
4. **generateOptimizedAlt()**: Crea sugerencias de texto ALT
5. **generateOptimizedDescription()**: Optimiza meta descripciones
6. **generateOptimizedTitle()**: Mejora títulos de página

## Próximas Mejoras

### Funcionalidades Planificadas
- [ ] Integración con API real para scraping de páginas
- [ ] Análisis de competidores
- [ ] Exportación de reportes en PDF
- [ ] Seguimiento histórico de scores
- [ ] Sugerencias de contenido con IA
- [ ] Análisis de velocidad de carga
- [ ] Verificación de datos estructurados
- [ ] Integración con Google Search Console

### Backend (Requerido para Producción)
Para usar en producción, necesitarás implementar un backend que:
- Realice el scraping real de páginas web
- Use librerías como Puppeteer o Cheerio
- Maneje CORS y limitaciones de navegador
- Detecte WordPress mediante:
  - Meta tags (generator)
  - Estructura de directorios (/wp-content/, /wp-includes/)
  - API REST de WordPress
  - Archivos característicos (wp-config.php, etc.)

## Tecnologías Utilizadas

- **React 18**: Framework de UI
- **TypeScript**: Tipado estático
- **Vite**: Build tool
- **shadcn/ui**: Componentes de UI
- **Tailwind CSS**: Estilos
- **Lucide React**: Iconos

## Ejecutar la Aplicación

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## Notas Importantes

1. **Datos de Ejemplo**: La versión actual usa datos simulados para demostración. Para producción, necesitas implementar un backend real.

2. **CORS**: El scraping directo desde el navegador está limitado por CORS. Requiere un backend o proxy.

3. **WordPress Detection**: La detección de WordPress en la versión actual es simulada. En producción, el backend verificaría indicadores reales.

4. **Performance**: Para sitios grandes, considera implementar caching y análisis asíncrono.

## Soporte

Para problemas o sugerencias, crea un issue en el repositorio del proyecto.

---

Desarrollado para optimizar el SEO de sitios WordPress de manera profesional y eficiente.
