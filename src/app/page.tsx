'use client';

import { useState } from 'react';
import type { GenerateDesignSuggestionsOutput } from '@/ai/flows/generate-design-suggestions';
import { AppHeader } from '@/components/app/header';
import ImageUploader from '@/components/app/image-uploader';
import CustomizationPanel from '@/components/app/customization-panel';
import SuggestionsPanel from '@/components/app/suggestions-panel';
import { useToast } from '@/hooks/use-toast';
import { generateDesignSuggestions } from '@/ai/flows/generate-design-suggestions';
import { Card, CardContent } from '@/components/ui/card';

export type CustomizationState = {
  material: 'Cotton' | 'Silk' | 'Linen';
  size: number;
};

export default function Home() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<GenerateDesignSuggestionsOutput | null>(null);
  const [customizations, setCustomizations] = useState<CustomizationState>({ material: 'Cotton', size: 50 });
  const [cost, setCost] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleImageUpload = async (file: File) => {
    setIsLoading(true);
    setSuggestions(null);
    setCost(0);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64Uri = reader.result as string;
      setImageUri(base64Uri);

      try {
        const result = await generateDesignSuggestions({ imageUri: base64Uri });
        setSuggestions(result);
        calculateCost({ ...customizations });
      } catch (error) {
        console.error('Error generating suggestions:', error);
        toast({
          variant: 'destructive',
          title: 'AI Error',
          description: 'Could not generate design suggestions. Please try another image.',
        });
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = (error) => {
        console.error('Error reading file:', error);
        toast({
          variant: 'destructive',
          title: 'File Error',
          description: 'Could not read the uploaded image file.',
        });
        setIsLoading(false);
    };
  };
  
  const calculateCost = (currentCustomizations: CustomizationState) => {
    let basePrice = 50;
    const materialMultiplier = {
        'Cotton': 1,
        'Silk': 1.8,
        'Linen': 1.4
    };
    const sizeMultiplier = 1 + (currentCustomizations.size / 100);
    
    const newCost = basePrice * materialMultiplier[currentCustomizations.material] * sizeMultiplier;
    setCost(newCost);
  };

  const handleCustomizationChange = (newCustomizations: Partial<CustomizationState>) => {
    const updatedCustomizations = { ...customizations, ...newCustomizations };
    setCustomizations(updatedCustomizations);
    if(imageUri) {
      calculateCost(updatedCustomizations);
    }
  };


  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">Your Vision, Our Thread</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Upload your embroidery design to start a new creation. Our AI will help you discover unique color palettes and pattern ideas.
            </p>
        </div>

        <Card className="shadow-lg border-border/80 rounded-xl overflow-hidden">
            <CardContent className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <div className="flex flex-col gap-8">
                    <ImageUploader onImageUpload={handleImageUpload} imagePreviewUrl={imageUri} isLoading={isLoading} />
                    {imageUri && <CustomizationPanel customizations={customizations} onCustomizationChange={handleCustomizationChange} />}
                </div>
                <div className="flex flex-col gap-6 pt-2">
                    <SuggestionsPanel suggestions={suggestions} isLoading={isLoading} cost={cost} hasUploadedImage={!!imageUri} />
                </div>
            </CardContent>
        </Card>

      </main>
      <footer className="text-center p-6 text-muted-foreground text-sm">
        © {new Date().getFullYear()} StitchSync. All rights reserved.
      </footer>
    </div>
  );
}
