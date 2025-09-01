import { Ruler, Sprout } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import type { CustomizationState } from '@/app/page';

interface CustomizationPanelProps {
  customizations: CustomizationState;
  onCustomizationChange: (newCustomizations: Partial<CustomizationState>) => void;
}

export default function CustomizationPanel({ customizations, onCustomizationChange }: CustomizationPanelProps) {
  return (
    <div className="space-y-6">
      <h3 className="font-headline text-2xl font-bold">2. Customize Your Design</h3>
      <div className="space-y-4">
        <Label className="flex items-center gap-2 text-base font-semibold">
            <Sprout className="h-5 w-5 text-accent" />
            Material
        </Label>
        <RadioGroup
          value={customizations.material}
          onValueChange={(value: 'Cotton' | 'Silk' | 'Linen') => onCustomizationChange({ material: value })}
          className="flex gap-4"
        >
          {['Cotton', 'Silk', 'Linen'].map((material) => (
            <div key={material} className="flex items-center space-x-2">
              <RadioGroupItem value={material} id={material.toLowerCase()} />
              <Label htmlFor={material.toLowerCase()}>{material}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <div className="space-y-4">
        <Label className="flex items-center gap-2 text-base font-semibold">
            <Ruler className="h-5 w-5 text-accent" />
            Size
        </Label>
        <div className="flex items-center gap-4">
            <Slider
              value={[customizations.size]}
              onValueChange={(value) => onCustomizationChange({ size: value[0] })}
              max={100}
              step={1}
            />
            <span className="font-semibold w-12 text-center">{customizations.size}%</span>
        </div>
        <p className="text-sm text-muted-foreground">Adjust the final size of the embroidery.</p>
      </div>
    </div>
  );
}
