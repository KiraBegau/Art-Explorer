import { useState } from "react";
import SearchPage from "./pages/SearchPage";
import GalleryPage from "./pages/GalleryPage";
import "./index.css";

export default function App() {
  const [page, setPage] = useState<"search" | "gallery">("search");

  return (
    <div>
      {/* Nav immer sichtbar */}
      <nav style={{ marginBottom: "16px", display: "flex", gap: "16px" }}>
        <button onClick={() => setPage("search")}>Search Artworks</button>
        <button onClick={() => setPage("gallery")}>Go to My Gallery</button>
      </nav>

      {/* Seiten wechseln */}
      {page === "search" && <SearchPage />}
      {page === "gallery" && <GalleryPage />}
    </div>
  );
}
