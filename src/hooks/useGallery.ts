// src/hooks/useGallery.ts
import { useEffect, useState } from "react";
import type { Artwork } from "../types/artworks";

const STORAGE_KEY = "myGallery";

/**
 * Custom Hook für die persönliche Galerie
 * - liest & speichert Daten aus/in localStorage
 */
export function useGallery() {
  const [gallery, setGallery] = useState<Artwork[]>([]);

  // 🔹 Beim Laden: versuche, bestehende Daten aus localStorage zu holen
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setGallery(JSON.parse(saved));
      } catch {
        console.error("Invalid data in localStorage, resetting gallery.");
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  // 🔹 Immer wenn sich gallery ändert → wieder speichern
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gallery));
  }, [gallery]);

  // 🔹 Funktion: Artwork hinzufügen (wenn noch nicht da)
  function addToGallery(artwork: Artwork) {
    setGallery((prev) => {
      if (prev.some((a) => a.id === artwork.id)) return prev; // vermeide Duplikate
      return [...prev, artwork];
    });
  }

  // 🔹 Funktion: Artwork entfernen
  function removeFromGallery(id: number) {
    setGallery((prev) => prev.filter((a) => a.id !== id));
  }

  return { gallery, addToGallery, removeFromGallery };
}
