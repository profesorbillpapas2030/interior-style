import { StyledRoom } from "@/types/room";
import { Eye, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface GalleryCardProps {
  room: StyledRoom;
  onView: (room: StyledRoom) => void;
  onDelete: (id: string) => void;
}

export function GalleryCard({ room, onView, onDelete }: GalleryCardProps) {
  return (
    <div className="group relative rounded-2xl overflow-hidden shadow-soft hover-lift animate-scale-in">
      <div className="aspect-[4/3] relative">
        <img
          src={room.styledImage}
          alt={`Estilo ${room.style.name}`}
          className="w-full h-full object-cover"
        />
        
        {/* Overlay */}
        <div className={cn(
          "absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent",
          "opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        )}>
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-foreground font-medium flex items-center gap-2">
                  <span>{room.style.icon}</span>
                  {room.style.name}
                </p>
                <p className="text-primary-foreground/70 text-sm">
                  {new Date(room.createdAt).toLocaleDateString("es-ES")}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="glass"
                  size="icon"
                  onClick={() => onView(room)}
                >
                  <Eye className="w-4 h-4" />
                </Button>
                <Button
                  variant="glass"
                  size="icon"
                  onClick={() => onDelete(room.id)}
                  className="hover:bg-destructive/50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Style badge */}
      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-card/80 backdrop-blur-sm border border-border/50">
        <span className="text-xs font-medium text-foreground">{room.style.icon} {room.style.name}</span>
      </div>
    </div>
  );
}
