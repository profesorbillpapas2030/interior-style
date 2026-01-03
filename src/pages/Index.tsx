import { useState, useCallback } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ImageUploader } from "@/components/ImageUploader";
import { StyleSelector } from "@/components/StyleSelector";
import { GeneratingLoader } from "@/components/GeneratingLoader";
import { ImageComparison } from "@/components/ImageComparison";
import { ResultActions } from "@/components/ResultActions";
import { Gallery } from "@/components/Gallery";
import { ViewModal } from "@/components/ViewModal";
import { Button } from "@/components/ui/button";
import { useRoomStorage } from "@/hooks/useRoomStorage";
import { DesignStyle, StyledRoom } from "@/types/room";
import { Wand2, Images } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export default function Index() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<DesignStyle | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<{
    original: string;
    styled: string;
    style: DesignStyle;
  } | null>(null);
  const [viewingRoom, setViewingRoom] = useState<StyledRoom | null>(null);
  const [activeTab, setActiveTab] = useState<"create" | "gallery">("create");

  const { savedRooms, saveRoom, deleteRoom, isRoomSaved } = useRoomStorage();

  const handleGenerate = useCallback(async () => {
    if (!selectedImage || !selectedStyle) {
      toast.error("Por favor selecciona una imagen y un estilo");
      return;
    }

    setIsGenerating(true);

    try {
      const { data, error } = await supabase.functions.invoke('style-room', {
        body: {
          imageBase64: selectedImage,
          styleName: selectedStyle.name,
          styleDescription: selectedStyle.description
        }
      });

      if (error) {
        console.error("Edge function error:", error);
        throw new Error(error.message || "Error al generar el diseño");
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setGeneratedResult({
        original: selectedImage,
        styled: data.styledImage,
        style: selectedStyle,
      });

      toast.success(`¡Diseño ${selectedStyle.name} generado!`);
    } catch (error) {
      console.error("Generation error:", error);
      toast.error(error instanceof Error ? error.message : "Error al generar el diseño");
    } finally {
      setIsGenerating(false);
    }
  }, [selectedImage, selectedStyle]);

  const handleSave = useCallback(() => {
    if (!generatedResult) return;

    const newRoom: StyledRoom = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      originalImage: generatedResult.original,
      styledImage: generatedResult.styled,
      style: generatedResult.style,
      createdAt: new Date(),
    };

    saveRoom(newRoom);
    toast.success("Diseño guardado en tu galería");
  }, [generatedResult, saveRoom]);

  const handleNewStyle = () => {
    setGeneratedResult(null);
    setSelectedStyle(null);
  };

  const handleClearImage = () => {
    setSelectedImage(null);
    setSelectedStyle(null);
    setGeneratedResult(null);
  };

  const handleDeleteRoom = (id: string) => {
    deleteRoom(id);
    toast.success("Diseño eliminado de la galería");
  };

  const isSaved = generatedResult
    ? isRoomSaved(generatedResult.original, generatedResult.style.id)
    : false;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 pb-20">
        {/* Tab Navigation */}
        <div className="flex justify-center gap-4 mb-12" id="upload">
          <Button
            variant={activeTab === "create" ? "default" : "ghost"}
            size="lg"
            onClick={() => setActiveTab("create")}
          >
            <Wand2 className="w-4 h-4" />
            Crear diseño
          </Button>
          <Button
            variant={activeTab === "gallery" ? "default" : "ghost"}
            size="lg"
            onClick={() => setActiveTab("gallery")}
          >
            <Images className="w-4 h-4" />
            Mi galería
            {savedRooms.length > 0 && (
              <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-primary/20 text-primary">
                {savedRooms.length}
              </span>
            )}
          </Button>
        </div>

        {activeTab === "create" ? (
          <div className="space-y-12">
            {/* Step 1: Upload */}
            <section className="animate-slide-up">
              <div className="text-center mb-8">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full gradient-warm text-primary-foreground font-bold mb-4">
                  1
                </span>
                <h2 className="text-2xl font-bold text-foreground">
                  Sube una foto de tu habitación
                </h2>
              </div>
              <ImageUploader
                onImageSelect={setSelectedImage}
                selectedImage={selectedImage}
                onClear={handleClearImage}
              />
            </section>

            {/* Step 2: Select Style */}
            {selectedImage && !generatedResult && (
              <section className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
                <div className="text-center mb-8">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full gradient-warm text-primary-foreground font-bold mb-4">
                    2
                  </span>
                  <h2 className="text-2xl font-bold text-foreground">
                    Elige tu estilo favorito
                  </h2>
                </div>
                <StyleSelector
                  selectedStyle={selectedStyle}
                  onStyleSelect={setSelectedStyle}
                />

                {selectedStyle && (
                  <div className="flex justify-center mt-8">
                    <Button
                      variant="hero"
                      size="xl"
                      onClick={handleGenerate}
                      disabled={isGenerating}
                    >
                      <Wand2 className="w-5 h-5" />
                      Generar diseño
                    </Button>
                  </div>
                )}
              </section>
            )}

            {/* Generating State */}
            {isGenerating && <GeneratingLoader />}

            {/* Step 3: Result */}
            {generatedResult && !isGenerating && (
              <section className="animate-slide-up space-y-8">
                <div className="text-center">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full gradient-warm text-primary-foreground font-bold mb-4">
                    ✓
                  </span>
                  <h2 className="text-2xl font-bold text-foreground">
                    ¡Tu diseño está listo!
                  </h2>
                </div>

                <ImageComparison
                  originalImage={generatedResult.original}
                  styledImage={generatedResult.styled}
                  styleName={generatedResult.style.name}
                />

                <ResultActions
                  styledImage={generatedResult.styled}
                  styleName={generatedResult.style.name}
                  onSave={handleSave}
                  onNewStyle={handleNewStyle}
                  isSaved={isSaved}
                />
              </section>
            )}
          </div>
        ) : (
          <section id="gallery">
            <Gallery
              rooms={savedRooms}
              onView={setViewingRoom}
              onDelete={handleDeleteRoom}
            />
          </section>
        )}
      </main>

      {/* View Modal */}
      {viewingRoom && (
        <ViewModal room={viewingRoom} onClose={() => setViewingRoom(null)} />
      )}

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            Room Style AI © {new Date().getFullYear()} — Diseño de interiores con inteligencia artificial
          </p>
        </div>
      </footer>
    </div>
  );
}
