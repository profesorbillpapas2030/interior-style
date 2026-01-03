import { StyledRoom } from "@/types/room";
import { X, Download, Share2 } from "lucide-react";
import { Button } from "./ui/button";
import { ImageComparison } from "./ImageComparison";
import { toast } from "sonner";
import { useEffect } from "react";

interface ViewModalProps {
  room: StyledRoom;
  onClose: () => void;
}

export function ViewModal({ room, onClose }: ViewModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = room.styledImage;
    link.download = `room-style-ai-${room.style.name.toLowerCase().replace(/\s+/g, "-")}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Imagen descargada correctamente");
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Mi habitación estilo ${room.style.name} - Room Style AI`,
          text: `¡Mira cómo quedó mi habitación con el estilo ${room.style.name}!`,
          url: window.location.href,
        });
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          toast.error("Error al compartir");
        }
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Enlace copiado al portapapeles");
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-auto bg-background rounded-3xl shadow-elevated p-6 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 z-10"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </Button>
        
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <span>{room.style.icon}</span>
            Estilo {room.style.name}
          </h2>
          <p className="text-muted-foreground">
            Creado el {new Date(room.createdAt).toLocaleDateString("es-ES", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
        
        <ImageComparison
          originalImage={room.originalImage}
          styledImage={room.styledImage}
          styleName={room.style.name}
        />
        
        <div className="flex justify-center gap-3 mt-6">
          <Button variant="outline" onClick={handleDownload}>
            <Download className="w-4 h-4" />
            Descargar
          </Button>
          <Button variant="outline" onClick={handleShare}>
            <Share2 className="w-4 h-4" />
            Compartir
          </Button>
        </div>
      </div>
    </div>
  );
}
