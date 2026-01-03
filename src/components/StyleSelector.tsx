import { designStyles } from "@/data/designStyles";
import { DesignStyle } from "@/types/room";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface StyleSelectorProps {
  selectedStyle: DesignStyle | null;
  onStyleSelect: (style: DesignStyle) => void;
}

export function StyleSelector({ selectedStyle, onStyleSelect }: StyleSelectorProps) {
  return (
    <div className="w-full">
      <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
        Elige un estilo de diseño
      </h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {designStyles.map((style) => {
          const isSelected = selectedStyle?.id === style.id;
          
          return (
            <button
              key={style.id}
              onClick={() => onStyleSelect(style)}
              className={cn(
                "relative p-4 rounded-xl border-2 transition-all duration-300 text-left group hover-lift",
                isSelected 
                  ? "border-primary bg-primary/5 shadow-glow" 
                  : "border-border bg-card hover:border-primary/30"
              )}
            >
              {isSelected && (
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full gradient-warm flex items-center justify-center shadow-soft">
                  <Check className="w-3 h-3 text-primary-foreground" />
                </div>
              )}
              
              <div className="text-2xl mb-2">{style.icon}</div>
              <h4 className={cn(
                "font-semibold text-sm mb-1 transition-colors",
                isSelected ? "text-primary" : "text-foreground"
              )}>
                {style.name}
              </h4>
              <p className="text-xs text-muted-foreground line-clamp-2">
                {style.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
