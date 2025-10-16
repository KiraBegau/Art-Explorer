import { ArtworkSchema } from "../types/artworks";
import type { Artwork } from "../types/artworks";

export async function fetchArtworks(query: string): Promise<Artwork[]> {
  const res = await fetch(
    `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(
      query
    )}&limit=12&fields=id,title,artist_title,image_id`
  );

  const json = await res.json();

  const artworks: Artwork[] = json.data
    .map((item: any) => ArtworkSchema.safeParse(item))
    .filter((result: any) => result.success)
    .map((result: any) => result.data);

  return artworks;
}
