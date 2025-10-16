import { useState } from "react";
import type { Artwork } from "../types/artworks";
import { fetchArtworks } from "../api/fetchArtworks";
import ArtworkCard from "../components/ArtworkCard";
/*import { NavLink } from "react-router";*/
import { useNavigate } from "react-router-dom";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const navigate = useNavigate();

  const handleSearch = async () => {
    const results = await fetchArtworks(query);
    setArtworks(results);
  };

  const addToFavorites = (artwork: Artwork) => {
    const saved = localStorage.getItem("favorites");
    const current: Artwork[] = saved ? JSON.parse(saved) : [];
    if (!current.find((a) => a.id === artwork.id)) {
      const updated = [...current, artwork];
      localStorage.setItem("favorites", JSON.stringify(updated));
      alert(`${artwork.title} wurde zu deinen Favoriten hinzugefügt!`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-black py-12 px-4">
      <h1 className="text-5xl font-extrabold text-gray-400 mb-10 text-center">
        Artwork Explorer
      </h1>
      <div className="flex items-center gap-4 mb-10 w-full max-w-2xl">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for artworks..."
          className="flex-grow border border-gray-300 rounded-lg px-4 py-2 text-lg text-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleSearch}
          className="h-11 w-32 bg-gray-500 text-white text-m font-semibold rounded-lg shadow hover:bg-gray-700 transition"
        >
          Search
        </button>
      </div>
      {/* Navigation zu Favoriten */}
      <button
        onClick={() => navigate("/gallery")}
        className="h-11 w-32 bg-gray-500 text-white text-m rounded font-semibold rounded-lg shadow hover:bg-gray-700"
      >
        My Gallery →
      </button>
      <div className="artwork-grid">
        {artworks.map((art) => (
          <ArtworkCard
            key={art.id}
            artwork={art}
            onAdd={() => addToFavorites(art)}
          />
        ))}
      </div>
    </div>
  );
}
