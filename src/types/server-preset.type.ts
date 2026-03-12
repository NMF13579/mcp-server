export interface ServerPreset {
  id: number;
  name: string;
  cpu: number;
  ram: number;
  disk: number;
  price: number;
  description?: string;
}
