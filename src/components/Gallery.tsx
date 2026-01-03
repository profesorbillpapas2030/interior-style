import { StyledRoom } from "@/types/room";
import { GalleryCard } from "./GalleryCard";
import { ImageOff } from "lucide-react";

interface GalleryProps {
  rooms: StyledRoom[];
  onView: (room: StyledRoom) => void;
  onDelete: (id: string) => void;
}

export function Gallery({ rooms, onView, onDelete }: GalleryProps) {
  if (rooms.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center mb-6">
          <ImageOff className="w-10 h-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Tu galería está vacía
        </h3>
        <p className="text-muted-foreground max-w-md">
          Sube una foto y genera tu primer diseño para empezar a guardar tus creaciones favoritas.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {rooms.map((room, index) => (
        <div
          key={room.id}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <GalleryCard
            room={room}
            onView={onView}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  );
}
