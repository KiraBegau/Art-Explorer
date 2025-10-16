import { useState } from "react";
import type { Artwork } from "../types/artworks";

type ArtworkCardProps = {
  artwork: Artwork;
  note?: string;
  onAdd?: () => void;
  onNoteChange?: (note: string) => void;
  onRemove?: () => void;
};

export default function ArtworkCard({
  artwork,
  note = "",
  onAdd,
  onNoteChange,
  onRemove,
}: ArtworkCardProps) {
  const [currentNote, setCurrentNote] = useState(note);

  const imageUrl = artwork.image_id
    ? `https://www.artic.edu/iiif/2/${artwork.image_id}/full/843,/0/default.jpg`
    : undefined;

  // Eingabe im Textfeld
  const handleNoteChange = (value: string) => {
    setCurrentNote(value);
    if (onNoteChange) onNoteChange(value);
  };

  // Löschen der Notiz
  const handleClearNote = () => {
    setCurrentNote("");
    if (onNoteChange) onNoteChange("");
  };

  return (
    <div className="bg-gray-800 text-white rounded-2xl shadow-lg overflow-hidden flex flex-col items-center p-4">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={artwork.title}
          className="w-full h-64 object-cover rounded-lg"
        />
      ) : (
        <div className="w-full h-64 bg-gray-600 flex items-center justify-center rounded-lg">
          Kein Bild
        </div>
      )}

      <h3 className="text-xl font-semibold mt-4">{artwork.title}</h3>
      <p className="text-sm text-gray-300 mb-3">
        {artwork.artist_title || "Unbekannter Künstler"}
      </p>

      {/* Notizfeld nur anzeigen, wenn es eine Notizfunktion gibt */}
      {onNoteChange && (
        <>
          <input
            type="text"
            placeholder="Add Notes here..."
            value={currentNote}
            onChange={(e) => handleNoteChange(e.target.value)}
            className="w-full px-3 py-2 rounded-lg text-gray-300 mb-2"
          />
          {currentNote && (
            <button
              onClick={handleClearNote}
              className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded-lg transition"
            >
              Clear Note
            </button>
          )}
        </>
      )}

      {/* Buttons für Add oder Remove */}
      {onAdd && (
        <button
          onClick={onAdd}
          className="mt-3 px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-sm rounded-lg transition"
        >
          Add to Favorites
        </button>
      )}
      {onRemove && (
        <button
          onClick={onRemove}
          className="mt-3 px-3 py-1 bg-red-700 hover:bg-red-800 text-white text-sm rounded-lg transition"
        >
          Remove from Favorites
        </button>
      )}
    </div>
  );
}
