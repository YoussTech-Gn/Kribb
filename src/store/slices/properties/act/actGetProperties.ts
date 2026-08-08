// import { PropertiesType } from "@/src/types/properties.types";
import { supabase } from "@/lib/supabase";
import { PropertiesType } from "@/src/types/properties";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const actGetProperties = createAsyncThunk<
  PropertiesType[],
  void,
  { rejectValue: string }
>("properties/actGetProperties", async (_, { rejectWithValue }) => {
  try {
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false });
    // .limit(10);

    if (error) return rejectWithValue(error.message);
    if (!data) return rejectWithValue("No properties found");

    return data as PropertiesType[];
  } catch (error) {
    return rejectWithValue("Unexpected error while fetching properties");
  }
});
