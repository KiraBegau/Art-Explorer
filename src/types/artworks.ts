// src/types/artworks.ts
import { z } from "zod";

// Zod-Schema für ein Artwork
export const ArtworkSchema = z.object({
  id: z.number(),
  title: z.string().optional(),
  artist_title: z.string().optional(),
  image_id: z.string().optional(),
});

// TypeScript-Typ aus dem Zod-Schema ableiten
export type Artwork = z.infer<typeof ArtworkSchema>;
