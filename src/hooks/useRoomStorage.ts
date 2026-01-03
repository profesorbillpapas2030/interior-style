import { useState, useEffect } from "react";
import { StyledRoom } from "@/types/room";

const STORAGE_KEY = "room-style-ai-gallery";

export function useRoomStorage() {
  const [savedRooms, setSavedRooms] = useState<StyledRoom[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setSavedRooms(parsed.map((room: StyledRoom) => ({
          ...room,
          createdAt: new Date(room.createdAt),
        })));
      } catch (e) {
        console.error("Error parsing stored rooms:", e);
      }
    }
  }, []);

  const saveRoom = (room: StyledRoom) => {
    const updated = [room, ...savedRooms];
    setSavedRooms(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const deleteRoom = (id: string) => {
    const updated = savedRooms.filter((room) => room.id !== id);
    setSavedRooms(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const isRoomSaved = (originalImage: string, styleId: string) => {
    return savedRooms.some(
      (room) => room.originalImage === originalImage && room.style.id === styleId
    );
  };

  return {
    savedRooms,
    saveRoom,
    deleteRoom,
    isRoomSaved,
  };
}
