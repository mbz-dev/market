import { RootState } from "@/app/lib/store";

export const selectGold = (state: RootState) => state.market.data?.gold;
export const selectCurrency = (state: RootState) => state.market.data?.currency;
export const selectCryptocurrency = (state: RootState) =>
  state.market.data?.cryptocurrency;

export const selectMarketLoading = (state: RootState) => state.market.loading;
