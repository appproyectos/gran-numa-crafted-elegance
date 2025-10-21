import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Search,
  Plus,
  X,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Info,
  Loader2
} from 'lucide-react';
import { SEOKeyword, SEOReport } from '@/types/seo';
import { analyzeURL } from '@/services/seoAnalyzer';
import { SEOReportDisplay } from './SEOReportDisplay';
import { KeywordManager } from './KeywordManager';

export const SEOOptimizer = () => {
  const [url, setUrl] = useState('');
  const [keywords, setKeywords] = useState<SEOKeyword[]>([]);
  const [newKeyword, setNewKeyword] = useState('');
  const [newKeywordPriority, setNewKeywordPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState<SEOReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAddKeyword = () => {
    if (newKeyword.trim()) {
      const exists = keywords.some(k => k.keyword.toLowerCase() === newKeyword.toLowerCase());
      if (!exists) {
        setKeywords([...keywords, { keyword: newKeyword.trim(), priority: newKeywordPriority }]);
        setNewKeyword('');
      } else {
        setError('Esta keyword ya existe en la lista');
        setTimeout(() => setError(null), 3000);
      }
    }
  };

  const handleRemoveKeyword = (keyword: string) => {
    setKeywords(keywords.filter(k => k.keyword !== keyword));
  };

  const handleAnalyze = async () => {
    if (!url) {
      setError('Por favor, ingresa una URL válida');
      return;
    }

    if (keywords.length === 0) {
      setError('Por favor, añade al menos una keyword');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const analysisReport = await analyzeURL(url, keywords);
      setReport(analysisReport);
    } catch (err) {
      setError('Error al analizar la URL. Por favor, verifica que la URL sea correcta.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'default';
      case 'low':
        return 'secondary';
      default:
        return 'default';
    }
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          WordPress SEO Optimizer
        </h1>
        <p className="text-muted-foreground text-lg">
          Analiza y optimiza el SEO de tu sitio WordPress basado en keywords específicas
        </p>
      </div>

      <Tabs defaultValue="analyzer" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
          <TabsTrigger value="analyzer">
            <Search className="w-4 h-4 mr-2" />
            Analizador
          </TabsTrigger>
          <TabsTrigger value="results" disabled={!report}>
            <TrendingUp className="w-4 h-4 mr-2" />
            Resultados
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analyzer" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Configuración del Análisis</CardTitle>
              <CardDescription>
                Ingresa la URL del sitio WordPress y las keywords que deseas optimizar
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* URL Input */}
              <div className="space-y-2">
                <Label htmlFor="url">URL del Sitio Web</Label>
                <Input
                  id="url"
                  type="url"
                  placeholder="https://ejemplo.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="text-lg"
                />
                <p className="text-sm text-muted-foreground">
                  Ingresa la URL completa de la página que deseas analizar
                </p>
              </div>

              {/* Keywords Manager */}
              <div className="space-y-4">
                <Label>Keywords a Optimizar</Label>

                {/* Add Keyword Form */}
                <div className="flex gap-2">
                  <Input
                    placeholder="Añade una keyword..."
                    value={newKeyword}
                    onChange={(e) => setNewKeyword(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddKeyword()}
                    className="flex-1"
                  />
                  <select
                    value={newKeywordPriority}
                    onChange={(e) => setNewKeywordPriority(e.target.value as any)}
                    className="px-3 py-2 border rounded-md bg-background"
                  >
                    <option value="high">Alta</option>
                    <option value="medium">Media</option>
                    <option value="low">Baja</option>
                  </select>
                  <Button onClick={handleAddKeyword} size="icon">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                {/* Keywords List */}
                {keywords.length > 0 && (
                  <div className="flex flex-wrap gap-2 p-4 bg-muted/50 rounded-lg">
                    {keywords.map((kw) => (
                      <Badge
                        key={kw.keyword}
                        variant={getPriorityColor(kw.priority)}
                        className="px-3 py-1.5 text-sm"
                      >
                        {kw.keyword}
                        <button
                          onClick={() => handleRemoveKeyword(kw.keyword)}
                          className="ml-2 hover:text-destructive"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}

                <p className="text-sm text-muted-foreground">
                  Añade las palabras clave principales que quieres optimizar.
                  Prioridad alta se enfoca más en el análisis.
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Analyze Button */}
              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !url || keywords.length === 0}
                className="w-full"
                size="lg"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analizando...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Analizar SEO
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Quick Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Consejos Rápidos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  Usa keywords específicas y relevantes para tu negocio
                </p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  Las keywords de alta prioridad deben aparecer en título y descripción
                </p>
              </div>
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-500 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  El análisis detecta automáticamente si el sitio usa WordPress
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results">
          {report && <SEOReportDisplay report={report} keywords={keywords} />}
        </TabsContent>
      </Tabs>
    </div>
  );
};
