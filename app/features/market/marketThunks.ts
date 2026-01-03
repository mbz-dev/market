import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/app/services/axios";
import { MarketData } from "./marketTypes";

export const fetchMarketData = createAsyncThunk<
  { data: MarketData } & { lastUpdate: number },
  void,
  { rejectValue: string }
>("market/fetchAll", async (_, thunkAPI) => {
  try {
    const res = await api.get("/rate");
    console.log(res);
    return res.data;
  } catch {
    return thunkAPI.rejectWithValue("خطا در دریافت اطلاعات بازار");
  }
});
