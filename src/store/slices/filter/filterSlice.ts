import {
  FilterState,
  bathroomCounts,
  bedroomCounts,
  propertyType,
} from "@/src/types/filter";
import { createSlice } from "@reduxjs/toolkit";

const initialState: FilterState = {
  search: null,
  propertyType: null,
  priceRange: { min: null, max: null },
  bathrooms: null,
  bedrooms: null,

  // method
  setSearch: () => {},
  setPropertyType: () => {},
  setPriceRange: () => {},
  setBathrooms: () => {},
  setBedrooms: () => {},
  resetFilter: () => {},
};

const createFilter = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setPropertyType: (state, action) => {
      state.propertyType = action.payload;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
    },
    setBathrooms: (state, action) => {
      state.bathrooms = action.payload;
    },
    setBedrooms: (state, action) => {
      state.bedrooms = action.payload;
    },
    resetFilter: (state) => {
      state.search = null;
      state.propertyType = null;
      state.priceRange = { min: null, max: null };
      state.bathrooms = null;
      state.bedrooms = null;
    },
  },
});
