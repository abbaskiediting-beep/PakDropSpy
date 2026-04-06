export interface Product {
  id: string;
  name: string;
  image?: string;
  demandLevel: "Low" | "Medium" | "High" | "Viral";
  competitionLevel: "Low" | "Medium" | "High";
  estimatedSellingPrice: number;
  costPrice: number;
  profitMargin: number;
  description: string;
  tags: string[];
}

export interface AdIdea {
  tiktokHook: string;
  facebookCopy: string;
  videoIdea: string;
  headline: string;
}

export interface ProductAnalysis {
  productName: string;
  costPrice: number;
  sellingPrice: number;
  profitMargin: number;
  audienceTargeting: string;
  difficultyLevel: "Easy" | "Medium" | "Hard";
  marketInsights: string;
}
