import { ArrowDown, Wand2 } from "lucide-react";
import { Button } from "./ui/button";
import heroRoom from "@/assets/hero-room.jpg";

export function HeroSection() {
  const scrollToUpload = () => {
    document.getElementById("upload")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center px-4 py-16 overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroRoom} 
          alt="Sala de estar moderna" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
      </div>
      
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto text-center animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 backdrop-blur-sm text-primary mb-6">
          <Wand2 className="w-4 h-4" />
          <span className="text-sm font-medium">Diseño con Inteligencia Artificial</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
          Transforma tu habitación
          <br />
          <span className="text-gradient">en segundos</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Sube una foto de cualquier espacio y descubre cómo luciría con diferentes 
          estilos de diseño de interiores. Guarda, compara y comparte tus creaciones.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="hero" size="xl" onClick={scrollToUpload}>
            Comenzar ahora
            <ArrowDown className="w-5 h-5 ml-1" />
          </Button>
          <Button variant="glass" size="lg">
            Ver ejemplos
          </Button>
        </div>
      </div>
    </section>
  );
}
