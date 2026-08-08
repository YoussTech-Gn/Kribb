import { PropertiesType } from "@/src/types/properties";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { actGetProperties } from "./act/actGetProperties";

interface InitialStateSlice {
  recommendedProperties: PropertiesType[] | [];
  featuredProperties: PropertiesType[] | [];
  loading: "idle" | "pending" | "succeeded" | "failed";
  error: string | null;
}

const initialState: InitialStateSlice = {
  recommendedProperties: [],
  featuredProperties: [],
  loading: "idle",
  error: null,
};

const propertiesSlice = createSlice({
  name: "properties",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(actGetProperties.pending, (state) => {
        state.loading = "pending";
        state.error = null;
      })
      .addCase(
        actGetProperties.fulfilled,
        (state, action: PayloadAction<PropertiesType[]>) => {
          state.loading = "succeeded";
          state.featuredProperties = action.payload.filter((property) =>
            property.is_featured === true || property.is_featured == null
              ? true
              : false,
          );

          state.recommendedProperties = action.payload.filter((property) =>
            property.is_featured === false ? true : false,
          );
        },
      )
      .addCase(actGetProperties.rejected, (state, action) => {
        state.loading = "failed";
        state.error = action.payload as string;
      });
  },
});

export default propertiesSlice.reducer;
