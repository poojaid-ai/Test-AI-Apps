
export interface Recipe {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  steps: string[];
  difficulty: 'Easy' | 'Intermediate' | 'Advanced';
  prepTime: string;
  flavorProfile: string[];
}

export interface Message {
  role: 'user' | 'model';
  content: string;
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: number;
}
