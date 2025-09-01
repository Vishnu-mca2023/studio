'use client';

import { Upload } from 'lucide-react';
import React, { useRef } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  imagePreviewUrl: string | null;
  isLoading: boolean;
}

export default function ImageUploader({ onImageUpload, imagePreviewUrl, isLoading }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };
  
  const handleCardClick = () => {
    if (!isLoading) {
      inputRef.current?.click();
    }
  }

  return (
    <div className="space-y-4">
      <h3 className="font-headline text-2xl font-bold">1. Upload Pattern</h3>
      <Card
        onClick={handleCardClick}
        className="border-2 border-dashed hover:border-primary transition-colors group relative overflow-hidden"
        role="button"
        aria-disabled={isLoading}
      >
        <CardContent className="p-6 flex flex-col items-center justify-center text-center aspect-video">
          <input 
            ref={inputRef} 
            type="file" 
            className="hidden" 
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/webp" 
            disabled={isLoading}
          />
          {imagePreviewUrl ? (
            <Image 
              src={imagePreviewUrl} 
              alt="Embroidery pattern preview" 
              fill 
              className="object-contain"
              data-ai-hint="embroidery pattern"
            />
          ) : (
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <div className="bg-secondary p-4 rounded-full group-hover:bg-primary/10 transition-colors">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <p className="font-semibold">
                Click to upload an image
              </p>
              <p className="text-sm">PNG, JPG, or WEBP</p>
            </div>
          )}
        </CardContent>
        {isLoading && (
         <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
            <div className="flex items-center gap-3 text-lg font-medium">
                <svg className="animate-spin h-6 w-6 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Our AI is analyzing your design...</span>
            </div>
        </div>
       )}
      </Card>
    </div>
  );
}
