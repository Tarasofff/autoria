export interface AutoriaApiCarPhotos {
  photos: Photo[];
}

export interface Photo {
  siteId: number;
  url: string | null;
}
