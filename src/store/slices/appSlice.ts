import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
  name: "app",
  initialState: { initialized: false },
  reducers: {
    setInitialized: (s) => {
      s.initialized = true;
    },
  },
});

export const { setInitialized } = appSlice.actions;
export default appSlice.reducer;
