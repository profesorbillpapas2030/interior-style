import { useState, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

interface ImageComparisonProps {
  originalImage: string;
  styledImage: string;
  styleName: string;
}

export function ImageComparison({ originalImage, styledImage, styleName }: ImageComparisonProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-muted-foreground">Original</span>
        <span className="text-sm font-medium text-primary">{styleName}</span>
      </div>
      
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-elevated cursor-ew-resize select-none"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
        onTouchMove={handleTouchMove}
      >
        {/* Styled image (background) */}
        <img
          src={styledImage}
          alt={`Estilo ${styleName}`}
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Original image (foreground with clip) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={originalImage}
            alt="Original"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        
        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-primary-foreground shadow-lg"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full gradient-warm shadow-elevated flex items-center justify-center">
            <div className="flex gap-0.5">
              <div className="w-0.5 h-4 bg-primary-foreground rounded-full" />
              <div className="w-0.5 h-4 bg-primary-foreground rounded-full" />
            </div>
          </div>
        </div>
        
        {/* Labels */}
        <div className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-foreground/70 backdrop-blur-sm">
          <span className="text-xs font-medium text-primary-foreground">Antes</span>
        </div>
        <div className="absolute bottom-4 right-4 px-3 py-1 rounded-lg gradient-warm">
          <span className="text-xs font-medium text-primary-foreground">Después</span>
        </div>
      </div>
      
      <p className="text-center text-sm text-muted-foreground mt-4">
        Arrastra el control deslizante para comparar
      </p>
    </div>
  );
}
