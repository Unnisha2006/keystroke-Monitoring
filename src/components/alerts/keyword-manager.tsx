'use client';
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { X, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface KeywordManagerProps {
  initialKeywords: string[];
}

const KeywordManager = ({ initialKeywords }: KeywordManagerProps) => {
  const [keywords, setKeywords] = useState(initialKeywords);
  const [newKeyword, setNewKeyword] = useState('');
  const { toast } = useToast();

  const addKeyword = () => {
    if (newKeyword && !keywords.includes(newKeyword.toLowerCase())) {
      setKeywords([...keywords, newKeyword.toLowerCase()]);
      setNewKeyword('');
      toast({
        title: "Keyword Added",
        description: `"${newKeyword}" is now being monitored.`,
      });
    } else if (keywords.includes(newKeyword.toLowerCase())) {
        toast({
            variant: "destructive",
            title: "Duplicate Keyword",
            description: `"${newKeyword}" is already being monitored.`,
        });
    }
  };

  const removeKeyword = (keywordToRemove: string) => {
    setKeywords(keywords.filter((k) => k !== keywordToRemove));
    toast({
        title: "Keyword Removed",
        description: `"${keywordToRemove}" is no longer being monitored.`,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Keyword Manager</CardTitle>
        <CardDescription>Add or remove keywords to monitor.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="New keyword..."
            value={newKeyword}
            onChange={(e) => setNewKeyword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addKeyword()}
          />
          <Button onClick={addKeyword} size="icon">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {keywords.map((keyword) => (
            <Badge
              key={keyword}
              variant="secondary"
              className="py-1 pl-3 pr-1 text-sm"
            >
              {keyword}
              <button
                onClick={() => removeKeyword(keyword)}
                className="ml-2 rounded-full hover:bg-muted-foreground/20 p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default KeywordManager;
