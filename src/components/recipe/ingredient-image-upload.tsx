'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Icons } from '@/components/ui/icons';
import { toast } from 'sonner';
import { DetectedIngredient } from '@/types/recipe';
import { IngredientsList } from './ingredients-list';
import { RecipeGenerationForm } from './recipe-generation-form';

interface IngredientImageUploadProps {
  onImageAnalyzed?: (ingredients: DetectedIngredient[]) => void;
  onError?: (error: string) => void;
}

export function IngredientImageUpload({ onImageAnalyzed, onError }: IngredientImageUploadProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedImage, setAnalyzedImage] = useState<string | null>(null);
  const [detectedIngredients, setDetectedIngredients] = useState<DetectedIngredient[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);

  const analyzeImage = async (file: File) => {
    setIsAnalyzing(true);
    
    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('/api/ingredients/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to analyze image');
      }

      const data = await response.json();
      
      if (data.success) {
        setDetectedIngredients(data.data.ingredients);
        setSessionId(data.data.sessionId);
        setAnalyzedImage(URL.createObjectURL(file));
        onImageAnalyzed?.(data.data.ingredients);
        toast.success(`Found ${data.data.ingredients.length} ingredients!`);
      } else {
        throw new Error(data.error || 'Analysis failed');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to analyze image';
      toast.error(errorMessage);
      onError?.(errorMessage);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        toast.error('File size must be less than 10MB');
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        toast.error('Please upload an image file');
        return;
      }
      
      analyzeImage(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: false,
    disabled: isAnalyzing,
  });

  const handleIngredientToggle = (index: number) => {
    setDetectedIngredients(prev => 
      prev.map((ingredient, i) => 
        i === index 
          ? { ...ingredient, isSelected: !ingredient.isSelected }
          : ingredient
      )
    );
  };

  const handleReset = () => {
    setAnalyzedImage(null);
    setDetectedIngredients([]);
    setSessionId(null);
  };

  if (detectedIngredients.length > 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Detected Ingredients</h3>
          <Button variant="outline" onClick={handleReset}>
            Upload New Image
          </Button>
        </div>

        {analyzedImage && (
          <div className="relative">
            <img
              src={analyzedImage}
              alt="Analyzed ingredients"
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
        )}

        <IngredientsList
          ingredients={detectedIngredients}
          onToggle={handleIngredientToggle}
        />

        <RecipeGenerationForm
          selectedIngredients={detectedIngredients.filter(ing => ing.isSelected)}
          sessionId={sessionId}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-6">
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive
                ? 'border-orange-400 bg-orange-50 dark:bg-orange-900/20'
                : 'border-gray-300 dark:border-gray-600 hover:border-orange-300 dark:hover:border-orange-600'
            } ${isAnalyzing ? 'pointer-events-none opacity-50' : ''}`}
          >
            <input {...getInputProps()} />
            
            {isAnalyzing ? (
              <div className="flex flex-col items-center space-y-4">
                <Icons.spinner className="h-12 w-12 animate-spin text-orange-500" />
                <div>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    Analyzing your ingredients...
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    This may take a few seconds
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-4">
                <Icons.upload className="h-12 w-12 text-gray-400" />
                <div>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {isDragActive ? 'Drop your image here' : 'Upload ingredient photo'}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Drag and drop an image, or click to browse
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    Supports JPEG, PNG, WebP up to 10MB
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          💡 Tip: Take a clear photo of your ingredients for best results. Our AI can identify
          vegetables, fruits, spices, and more!
        </p>
      </div>
    </div>
  );
}