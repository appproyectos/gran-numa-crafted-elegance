import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import {
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  Info,
  FileText,
  Image as ImageIcon,
  Link as LinkIcon,
  Hash,
  Globe,
  TrendingUp,
  Target
} from 'lucide-react';
import { SEOReport, SEOKeyword, SEOSuggestion } from '@/types/seo';

interface SEOReportDisplayProps {
  report: SEOReport;
  keywords: SEOKeyword[];
}

export const SEOReportDisplay = ({ report, keywords }: SEOReportDisplayProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excelente';
    if (score >= 60) return 'Bueno';
    if (score >= 40) return 'Regular';
    return 'Necesita mejoras';
  };

  const getSuggestionIcon = (type: SEOSuggestion['type']) => {
    switch (type) {
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-500" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
    }
  };

  const getSuggestionVariant = (type: SEOSuggestion['type']) => {
    switch (type) {
      case 'error':
        return 'destructive';
      case 'warning':
        return 'default';
      default:
        return 'default';
    }
  };

  return (
    <div className="space-y-6">
      {/* Overall Score Card */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Score SEO General</CardTitle>
              <CardDescription>
                Análisis realizado el {new Date(report.timestamp).toLocaleString('es-ES')}
              </CardDescription>
            </div>
            {report.pageAnalysis.isWordPress && (
              <Badge variant="outline" className="text-blue-600 border-blue-600">
                <Globe className="w-3 h-3 mr-1" />
                WordPress {report.pageAnalysis.wordPressVersion}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Overall Score */}
            <div className="text-center space-y-2">
              <div className={`text-6xl font-bold ${getScoreColor(report.score.overall)}`}>
                {report.score.overall}
                <span className="text-2xl">/100</span>
              </div>
              <p className="text-lg text-muted-foreground">
                {getScoreLabel(report.score.overall)}
              </p>
            </div>

            {/* Individual Scores */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <ScoreItem
                label="Título"
                score={report.score.title}
                icon={<FileText className="w-4 h-4" />}
              />
              <ScoreItem
                label="Descripción"
                score={report.score.description}
                icon={<FileText className="w-4 h-4" />}
              />
              <ScoreItem
                label="Keywords"
                score={report.score.keywords}
                icon={<Hash className="w-4 h-4" />}
              />
              <ScoreItem
                label="Imágenes"
                score={report.score.images}
                icon={<ImageIcon className="w-4 h-4" />}
              />
              <ScoreItem
                label="Enlaces"
                score={report.score.links}
                icon={<LinkIcon className="w-4 h-4" />}
              />
              <ScoreItem
                label="Estructura"
                score={report.score.structure}
                icon={<TrendingUp className="w-4 h-4" />}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Analysis */}
      <Tabs defaultValue="suggestions" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="suggestions">Sugerencias</TabsTrigger>
          <TabsTrigger value="content">Contenido</TabsTrigger>
          <TabsTrigger value="images">Imágenes</TabsTrigger>
          <TabsTrigger value="keywords">Keywords</TabsTrigger>
        </TabsList>

        {/* Suggestions Tab */}
        <TabsContent value="suggestions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recomendaciones de Optimización</CardTitle>
              <CardDescription>
                {report.suggestions.length} sugerencias para mejorar tu SEO
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {report.suggestions.length === 0 ? (
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertTitle>¡Excelente!</AlertTitle>
                  <AlertDescription>
                    No se encontraron problemas críticos en tu página.
                  </AlertDescription>
                </Alert>
              ) : (
                report.suggestions.map((suggestion, index) => (
                  <Alert key={index} variant={getSuggestionVariant(suggestion.type)}>
                    <div className="flex items-start gap-3">
                      {getSuggestionIcon(suggestion.type)}
                      <div className="flex-1 space-y-1">
                        <AlertTitle className="text-sm font-semibold">
                          {suggestion.message}
                        </AlertTitle>
                        {(suggestion.current || suggestion.suggested) && (
                          <AlertDescription className="text-xs space-y-1">
                            {suggestion.current && (
                              <div>
                                <span className="font-medium">Actual:</span> {suggestion.current}
                              </div>
                            )}
                            {suggestion.suggested && (
                              <div>
                                <span className="font-medium">Sugerido:</span> {suggestion.suggested}
                              </div>
                            )}
                          </AlertDescription>
                        )}
                        <Badge variant="outline" className="text-xs">
                          {suggestion.category}
                        </Badge>
                      </div>
                      <Badge
                        variant={
                          suggestion.priority === 'high'
                            ? 'destructive'
                            : suggestion.priority === 'medium'
                            ? 'default'
                            : 'secondary'
                        }
                      >
                        {suggestion.priority === 'high' ? 'Alta' : suggestion.priority === 'medium' ? 'Media' : 'Baja'}
                      </Badge>
                    </div>
                  </Alert>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Content Tab */}
        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Análisis de Contenido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-semibold flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Título de la Página
                </h4>
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-sm">{report.pageAnalysis.title || 'No definido'}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {report.pageAnalysis.title?.length || 0} caracteres
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <h4 className="font-semibold flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Meta Descripción
                </h4>
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-sm">{report.pageAnalysis.metaDescription || 'No definida'}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {report.pageAnalysis.metaDescription?.length || 0} caracteres
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <h4 className="font-semibold">Etiquetas H1</h4>
                <div className="space-y-1">
                  {report.pageAnalysis.h1Tags.length > 0 ? (
                    report.pageAnalysis.h1Tags.map((h1, index) => (
                      <div key={index} className="p-2 bg-muted rounded text-sm">
                        {h1}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">No se encontraron H1</p>
                  )}
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <h4 className="font-semibold">Etiquetas H2</h4>
                <div className="space-y-1">
                  {report.pageAnalysis.h2Tags.length > 0 ? (
                    report.pageAnalysis.h2Tags.slice(0, 5).map((h2, index) => (
                      <div key={index} className="p-2 bg-muted rounded text-sm">
                        {h2}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">No se encontraron H2</p>
                  )}
                  {report.pageAnalysis.h2Tags.length > 5 && (
                    <p className="text-xs text-muted-foreground">
                      Y {report.pageAnalysis.h2Tags.length - 5} más...
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Images Tab */}
        <TabsContent value="images" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Análisis de Imágenes</CardTitle>
              <CardDescription>
                {report.pageAnalysis.images.length} imágenes encontradas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {report.pageAnalysis.images.map((image, index) => (
                  <div key={index} className="p-3 border rounded-lg space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-mono text-muted-foreground truncate">
                          {image.src}
                        </p>
                      </div>
                      {image.hasAlt ? (
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Tiene ALT
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-red-600 border-red-600">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Sin ALT
                        </Badge>
                      )}
                    </div>
                    {image.alt && (
                      <div className="p-2 bg-muted rounded">
                        <p className="text-xs font-medium">Texto ALT:</p>
                        <p className="text-sm">{image.alt}</p>
                      </div>
                    )}
                    {image.optimizedAlt && (
                      <div className="p-2 bg-green-50 border border-green-200 rounded">
                        <p className="text-xs font-medium text-green-700">Sugerido:</p>
                        <p className="text-sm text-green-900">{image.optimizedAlt}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Keywords Tab */}
        <TabsContent value="keywords" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Análisis de Keywords</CardTitle>
              <CardDescription>
                Distribución de keywords en el contenido
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {keywords.map((kw) => {
                  const analysis = report.pageAnalysis.keywordDensity.find(
                    k => k.keyword.toLowerCase() === kw.keyword.toLowerCase()
                  );

                  return (
                    <div key={kw.keyword} className="p-4 border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">{kw.keyword}</h4>
                        <Badge
                          variant={
                            kw.priority === 'high'
                              ? 'destructive'
                              : kw.priority === 'medium'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          Prioridad {kw.priority === 'high' ? 'Alta' : kw.priority === 'medium' ? 'Media' : 'Baja'}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                        <KeywordPresence
                          label="Título"
                          present={analysis?.inTitle || false}
                        />
                        <KeywordPresence
                          label="Descripción"
                          present={analysis?.inDescription || false}
                        />
                        <KeywordPresence
                          label="H1"
                          present={analysis?.inH1 || false}
                        />
                        <KeywordPresence
                          label="H2"
                          present={analysis?.inH2 || false}
                        />
                      </div>

                      {analysis && (
                        <div className="text-xs text-muted-foreground">
                          Densidad: {analysis.density}% ({analysis.count} apariciones)
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

const ScoreItem = ({ label, score, icon }: { label: string; score: number; icon: React.ReactNode }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          {icon}
          {label}
        </span>
        <span className="font-semibold">{score}</span>
      </div>
      <div className="relative h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`absolute h-full ${getScoreColor(score)} transition-all`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
};

const KeywordPresence = ({ label, present }: { label: string; present: boolean }) => {
  return (
    <div className="flex items-center gap-1.5">
      {present ? (
        <CheckCircle className="w-3.5 h-3.5 text-green-600" />
      ) : (
        <AlertCircle className="w-3.5 h-3.5 text-red-600" />
      )}
      <span className={present ? 'text-green-700' : 'text-red-700'}>
        {label}
      </span>
    </div>
  );
};
