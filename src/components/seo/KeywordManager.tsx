import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Plus, X, Target } from 'lucide-react';
import { SEOKeyword } from '@/types/seo';

interface KeywordManagerProps {
  keywords: SEOKeyword[];
  onAddKeyword: (keyword: SEOKeyword) => void;
  onRemoveKeyword: (keyword: string) => void;
}

export const KeywordManager = ({ keywords, onAddKeyword, onRemoveKeyword }: KeywordManagerProps) => {
  const [newKeyword, setNewKeyword] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');

  const handleAdd = () => {
    if (newKeyword.trim()) {
      onAddKeyword({ keyword: newKeyword.trim(), priority });
      setNewKeyword('');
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
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="w-5 h-5" />
          Gestión de Keywords
        </CardTitle>
        <CardDescription>
          Añade y gestiona las palabras clave para optimizar tu contenido
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add Keyword Form */}
        <div className="space-y-2">
          <Label>Añadir Nueva Keyword</Label>
          <div className="flex gap-2">
            <Input
              placeholder="Ej: marketing digital"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as any)}
              className="px-3 py-2 border rounded-md bg-background"
            >
              <option value="high">Alta</option>
              <option value="medium">Media</option>
              <option value="low">Baja</option>
            </select>
            <Button onClick={handleAdd} size="icon">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Keywords List */}
        {keywords.length > 0 && (
          <div className="space-y-2">
            <Label>Keywords Actuales ({keywords.length})</Label>
            <div className="flex flex-wrap gap-2">
              {keywords.map((kw) => (
                <Badge
                  key={kw.keyword}
                  variant={getPriorityColor(kw.priority)}
                  className="px-3 py-1.5"
                >
                  {kw.keyword}
                  <button
                    onClick={() => onRemoveKeyword(kw.keyword)}
                    className="ml-2 hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
