export type PropertyType = "apartment" | "house" | "villa" | "studio" | null;

export interface FilterState {
  search: string;
  type: PropertyType;
  bedrooms: number | null;
  minPrice: number | null;
  maxPrice: number | null;

  setSearch: (value: string) => void;
  setType: (value: PropertyType) => void;
  setBedrooms: (value: number | null) => void;
  setMinPrice: (value: number | null) => void;
  setMaxPrice: (value: number | null) => void;
  resetFilters: () => void;
}

export type propertyType =
  | "apartment"
  | "villa"
  | "house"
  | "townhouse"
  | "land"
  | "commercial"
  | "other"
  | "studio"
  | null;

export type bathroomCounts = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | null;
export type bedroomCounts = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | null;
