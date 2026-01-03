import { useCallback, useState } from "react";
import { Upload, Image as ImageIcon, X } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  onImageSelect: (imageUrl: string) => void;
  selectedImage: string | null;
  onClear: () => void;
}

export function ImageUploader({ onImageSelect, selectedImage, onClear }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onImageSelect(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  }, [onImageSelect]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onImageSelect(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  }, [onImageSelect]);

  if (selectedImage) {
    return (
      <div className="relative w-full max-w-2xl mx-auto animate-scale-in">
        <div className="relative rounded-2xl overflow-hidden shadow-elevated">
          <img 
            src={selectedImage} 
            alt="Habitación seleccionada" 
            className="w-full h-auto max-h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
        </div>
        <Button
          variant="glass"
          size="icon"
          className="absolute top-4 right-4"
          onClick={onClear}
        >
          <X className="w-4 h-4" />
        </Button>
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-primary-foreground text-sm font-medium bg-foreground/50 backdrop-blur-sm rounded-lg px-3 py-2 inline-block">
            ✓ Imagen cargada correctamente
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "relative w-full max-w-2xl mx-auto border-2 border-dashed rounded-2xl p-12 transition-all duration-300 cursor-pointer group",
        isDragging 
          ? "border-primary bg-primary/5 scale-[1.02]" 
          : "border-border hover:border-primary/50 hover:bg-card/50"
      )}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
      
      <div className="flex flex-col items-center text-center">
        <div className={cn(
          "w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300",
          isDragging 
            ? "gradient-warm shadow-glow" 
            : "bg-secondary group-hover:bg-primary/10"
        )}>
          {isDragging ? (
            <ImageIcon className="w-10 h-10 text-primary-foreground" />
          ) : (
            <Upload className="w-10 h-10 text-muted-foreground group-hover:text-primary" />
          )}
        </div>
        
        <h3 className="text-xl font-semibold text-foreground mb-2">
          {isDragging ? "¡Suelta la imagen aquí!" : "Arrastra tu foto aquí"}
        </h3>
        <p className="text-muted-foreground mb-4">
          o haz clic para seleccionar un archivo
        </p>
        <p className="text-sm text-muted-foreground/70">
          Formatos soportados: JPG, PNG, WebP
        </p>
      </div>
    </div>
  );
}
