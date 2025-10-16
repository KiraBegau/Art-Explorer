import { useState, useEffect } from "react";
import type { Artwork } from "../types/artworks";
import ArtworkCard from "../components/ArtworkCard";
import { NavLink } from "react-router-dom";
import { z } from "zod";

const NoteSchema = z.string().max(200);

export default function GalleryPage() {
  const [favorites, setFavorites] = useState<Artwork[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) setFavorites(JSON.parse(saved));

    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) setNotes(JSON.parse(savedNotes));
  }, []);

  const removeFromFavorites = (artwork: Artwork) => {
    const updated = favorites.filter((a) => a.id !== artwork.id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));

    // Notiz auch entfernen
    const updatedNotes = { ...notes };
    delete updatedNotes[artwork.id];
    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
  };

  const updateNote = (artworkId: string, note: string) => {
    // Zod-Validierung
    const parsed = NoteSchema.safeParse(note);
    if (!parsed.success) return;

    const updatedNotes = { ...notes, [artworkId]: note };
    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
  };

  return (
    <div className="min-h-screen flex flex-col bg-black py-12 px-4">
      <h1>My Gallery</h1>
      <div className="flex justify-start mb-6">
        <NavLink
          to="/"
          className="px-4 py-2 bg-gray-500 font-semibold text-lg text-white rounded hover:bg-gray-700 transition"
        >
          Back
        </NavLink>
      </div>
      {favorites.length === 0 && (
        <p className="text-white">Keine Favoriten gespeichert.</p>
      )}
      <div className="artwork-grid">
        {favorites.map((art) => (
          <ArtworkCard
            key={art.id}
            artwork={art}
            note={notes[art.id.toString()] || ""}
            onNoteChange={(note: string) => updateNote(String(art.id), note)}
            onRemove={() => removeFromFavorites(art)}
          />
        ))}
      </div>
    </div>
  );
}
