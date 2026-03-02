export interface AutoriaApiCarPhotosResponse {
  title: string;
  video: string;
  photo: {
    id: number;
    small: string;
    mid: string;
    large: string;
    huge: string;
    largeWebp: string;
    hugeWebp: string;
    description: string | null;
  }[];
  webp: number;
  newFormat: boolean;
}
