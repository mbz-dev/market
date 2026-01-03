"use client";

import App from "next/app";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../lib/store";
import { selectCurrency } from "../features/market/marketSelectors";
import { fetchMarketData } from "../features/market/marketThunks";

type Props = {
  dollarAmount?: number;
};

function DollarToTooman({ dollarAmount }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const currency = useSelector(selectCurrency);

  const USD = currency?.find((item) => item.symbol === "USD");

  useEffect(() => {
    dispatch(fetchMarketData());
  }, []);

  if (!USD) return <div>Loading...</div>;
  const toomanAmount = dollarAmount ? dollarAmount * USD.price : 0;

  return (
    <>
      <p className="text-sm text-slate-400 mt-1">
        معادل {toomanAmount.toLocaleString()} تومان
      </p>
    </>
  );
}

export default DollarToTooman;
