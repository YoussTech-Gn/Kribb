import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  isAdmin: boolean;
}

const initialState: UserState = {
  isAdmin: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setIsAdmin: (state, action: PayloadAction<boolean>) => {
      state.isAdmin = action.payload;
    },
  },
});

export const { setIsAdmin } = userSlice.actions;
export default userSlice.reducer;
