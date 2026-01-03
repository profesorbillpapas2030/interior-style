import { Download, Share2, Heart, RefreshCw } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface ResultActionsProps {
  styledImage: string;
  styleName: string;
  onSave: () => void;
  onNewStyle: () => void;
  isSaved: boolean;
}

export function ResultActions({ styledImage, styleName, onSave, onNewStyle, isSaved }: ResultActionsProps) {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = styledImage;
    link.download = `room-style-ai-${styleName.toLowerCase().replace(/\s+/g, "-")}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Imagen descargada correctamente");
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Mi habitación estilo ${styleName} - Room Style AI`,
          text: `¡Mira cómo quedó mi habitación con el estilo ${styleName}!`,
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
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="hero" size="lg" onClick={onSave} disabled={isSaved}>
        <Heart className={isSaved ? "fill-current" : ""} />
        {isSaved ? "Guardado" : "Guardar"}
      </Button>
      
      <Button variant="outline" size="lg" onClick={handleDownload}>
        <Download />
        Descargar
      </Button>
      
      <Button variant="outline" size="lg" onClick={handleShare}>
        <Share2 />
        Compartir
      </Button>
      
      <Button variant="glass" size="lg" onClick={onNewStyle}>
        <RefreshCw />
        Otro estilo
      </Button>
    </div>
  );
}
