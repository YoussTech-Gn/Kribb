export interface PropertiesType {
  id: string;
  title: string;
  description: string;
  price: number;
  type: "apartment" | "house" | "villa" | "studio";
  bedrooms: number;
  bathrooms: number;
  area_sqft: number;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  images: string[];
  is_featured: boolean;
  is_sold: boolean;
  created_at: string;
}
