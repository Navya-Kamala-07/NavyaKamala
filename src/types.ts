export interface PlantInfo {
  id: string;
  name: string;
  image: string;
  water: string;
  sunlight: string;
  soil: string;
  careTips: string[];
}

export interface AIResult {
  plantName: string;
  problem: string;
  reason: string;
  solution: string;
  suggestedPlants: string[];
}
