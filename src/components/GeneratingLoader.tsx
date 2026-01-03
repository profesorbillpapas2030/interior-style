import { Sparkles } from "lucide-react";

export function GeneratingLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full gradient-warm animate-pulse-glow flex items-center justify-center">
          <Sparkles className="w-12 h-12 text-primary-foreground animate-pulse" />
        </div>
        <div className="absolute inset-0 w-24 h-24 rounded-full border-4 border-primary/30 animate-ping" />
      </div>
      
      <h3 className="text-xl font-semibold text-foreground mb-2">
        Generando tu diseño...
      </h3>
      <p className="text-muted-foreground text-center max-w-md">
        Nuestra IA está transformando tu habitación. Esto puede tomar unos segundos.
      </p>
      
      <div className="mt-6 flex gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full bg-primary"
            style={{
              animation: "pulse 1.5s ease-in-out infinite",
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
