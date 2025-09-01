import { Palette, Scissors, Sparkles, Tag, ShoppingBag } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import type { GenerateDesignSuggestionsOutput } from '@/ai/flows/generate-design-suggestions';
import { useToast } from '@/hooks/use-toast';

interface SuggestionsPanelProps {
  suggestions: GenerateDesignSuggestionsOutput | null;
  isLoading: boolean;
  cost: number;
  hasUploadedImage: boolean;
}

export default function SuggestionsPanel({ suggestions, isLoading, cost, hasUploadedImage }: SuggestionsPanelProps) {
    const { toast } = useToast();

    const handlePlaceOrder = () => {
        toast({
            title: "Order Placed!",
            description: "Thank you! We've received your custom design and will start working on it.",
        });
    };

    const renderSkeletons = () => (
        <div className="space-y-6">
            <div className="space-y-3">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
            <div className="space-y-3">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
             <h3 className="font-headline text-2xl font-bold flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-primary" />
                3. AI Studio & Pricing
             </h3>
             <Card className="bg-background/50">
                <CardContent className="p-6 min-h-[300px] flex flex-col justify-center">
                    {isLoading && renderSkeletons()}
                    {!isLoading && !suggestions && (
                        <div className="text-center text-muted-foreground py-10">
                            <Palette className="h-12 w-12 mx-auto mb-4" />
                            <p className="font-semibold">{hasUploadedImage ? "Generating ideas..." : "AI suggestions will appear here."}</p>
                            {!hasUploadedImage && <p className="text-sm">Upload an image to get started.</p>}
                        </div>
                    )}
                    {suggestions && (
                        <Accordion type="multiple" defaultValue={['colors', 'patterns']} className="w-full">
                            <AccordionItem value="colors">
                                <AccordionTrigger className="text-base font-semibold">
                                    <div className="flex items-center gap-2">
                                        <Palette className="h-5 w-5 text-accent"/>
                                        Color Palettes
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                                    {suggestions.colorPaletteSuggestions.map((palette, i) => (
                                        <div key={i} className="p-3 rounded-md bg-secondary text-secondary-foreground text-sm">
                                            {palette}
                                        </div>
                                    ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="patterns">
                                <AccordionTrigger className="text-base font-semibold">
                                    <div className="flex items-center gap-2">
                                        <Scissors className="h-5 w-5 text-accent" />
                                        Pattern Variations
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <ul className="list-disc pl-5 space-y-2 pt-2 text-sm">
                                        {suggestions.patternVariationSuggestions.map((variation, i) => (
                                            <li key={i}>{variation}</li>
                                        ))}
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    )}
                </CardContent>
             </Card>

             {hasUploadedImage && !isLoading && (
                <Card className="bg-background/50">
                    <CardContent className="p-6 space-y-4">
                        <div className="flex justify-between items-center">
                            <h4 className="font-semibold text-lg flex items-center gap-2">
                                <Tag className="h-5 w-5"/>
                                Estimated Cost
                            </h4>
                            <p className="text-3xl font-bold font-headline text-primary">
                                ${cost.toFixed(2)}
                            </p>
                        </div>
                        <Separator />
                        <Button size="lg" className="w-full" onClick={handlePlaceOrder}>
                            <ShoppingBag className="mr-2 h-5 w-5" />
                            Place Order
                        </Button>
                        <p className="text-xs text-center text-muted-foreground">
                            This is an estimate. Final price may vary.
                        </p>
                    </CardContent>
                </Card>
             )}
        </div>
    );
}
