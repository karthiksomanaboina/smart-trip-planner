export interface Destination {
  id: number;
  name: string;
  country: string;
  state: string;
  description?: string;
  image: string | null;
  latitude: string;
  longitude: string;
  best_time_to_visit: string;
  average_budget: string;
  is_featured: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Place {
  id: number;
  destination: number;
  destination_name: string;
  name: string;
  category: string;
  category_display: string;
  description: string;
  address: string;
  latitude: string | null;
  longitude: string | null;
  image: string | null;
  rating: string;
  price_level: number;
  opening_time: string | null;
  closing_time: string | null;
  phone: string;
  website: string | null;
  created_at: string;
  updated_at: string;
}