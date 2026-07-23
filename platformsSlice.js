import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  platforms: [
    "Facebook",
    "Instagram",
    "Twitter",
    "LinkedIn",
  ],
};

const platformsSlice = createSlice({
  name: "platforms",
  initialState,
  reducers: {
    addPlatform: (state, action) => {
      state.platforms.push(action.payload);
    },

    removePlatform: (state, action) => {
      state.platforms = state.platforms.filter(
        (platform) => platform !== action.payload
      );
    },
  },
});

export const {
  addPlatform,
  removePlatform,
} = platformsSlice.actions;

export default platformsSlice.reducer;