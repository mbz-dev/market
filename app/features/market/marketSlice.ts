import { createSlice } from "@reduxjs/toolkit";
import { MarketState } from "./marketTypes";
import { fetchMarketData } from "./marketThunks";
import { number } from "framer-motion";

const initialState: MarketState = {
  data: null,
  lastUpdate: 0,
  loading: false,
  error: null,
};

const marketSlice = createSlice({
  name: "market",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMarketData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMarketData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.lastUpdate = action.payload.lastUpdate;
      })
      .addCase(fetchMarketData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "خطای ناشناخته";
      });
  },
});

export default marketSlice.reducer;
