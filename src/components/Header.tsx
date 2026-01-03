import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export function Header() {
  return (
    <header className="w-full py-6 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-smooth">
          <div className="w-10 h-10 rounded-xl gradient-warm flex items-center justify-center shadow-soft">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-foreground">
            Room Style <span className="text-gradient">AI</span>
          </h1>
        </Link>
      </div>
    </header>
  );
}
