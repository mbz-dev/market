// components/MarketClient.tsx
"use client";

import { useEffect, useState } from "react";
import HeroCard from "../components/HeroCard";
import NormalCard from "../components/NormalCard";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../lib/store";
import { fetchMarketData } from "../features/market/marketThunks";
import {
  selectCryptocurrency,
  selectCurrency,
  selectGold,
  selectMarketLoading,
} from "../features/market/marketSelectors";
import HeroCardSkeleton from "./HeroCardSkeleton";

function MarketClient() {
  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector(selectMarketLoading);
  const Gold = useSelector(selectGold);
  const currency = useSelector(selectCurrency);
  const cryptocurrency = useSelector(selectCryptocurrency);

  const USD = currency?.find((item) => item.symbol === "USD");
  const Gold18k = Gold?.find((item) => item.symbol === "IR_GOLD_18K");
  const BTC = cryptocurrency?.find((item) => item.symbol === "BTC");

  const AED = currency?.find((item) => item.symbol === "AED");
  const EUR = currency?.find((item) => item.symbol === "EUR");
  const IQD = currency?.find((item) => item.symbol === "IQD");

  const Tether = cryptocurrency?.find((item) => item.symbol === "USDT");
  const Ethereum = cryptocurrency?.find((item) => item.symbol === "ETH");

  useEffect(() => {
    dispatch(fetchMarketData());
  }, []);

  const hasHeroData = USD && Gold18k && BTC;
  const hasMoneyData = AED && EUR && IQD;
  const hasCryptoData = Tether && Ethereum;

  return (
    <>
      {/* HERO SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {hasHeroData ? (
          <>
            <HeroCard
              name={USD.name}
              price={USD.price}
              changePercent={USD.change_percent}
              unit={USD.unit}
              theme="emerald"
            />
            <HeroCard
              name={Gold18k.name}
              price={Gold18k.price}
              changePercent={Gold18k.change_percent}
              unit={Gold18k.unit}
              theme="amber"
            />
            <HeroCard
              name={BTC.name}
              price={BTC.price}
              changePercent={BTC.change_percent}
              unit={BTC.unit}
              theme="orange"
            />
          </>
        ) : (
          <>
            <HeroCardSkeleton />
            <HeroCardSkeleton />
            <HeroCardSkeleton />
          </>
        )}
      </section>

      {/* Money */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {hasMoneyData ? (
          <>
            {/* AED */}
            <NormalCard
              name={AED.name}
              price={AED.price}
              unit={AED.unit}
              changePercent={AED.change_percent}
            />
            {/* EUR */}
            <NormalCard
              name={EUR.name}
              price={EUR.price}
              unit={EUR.unit}
              changePercent={EUR.change_percent}
            />
            {/* IQD */}
            <NormalCard
              name={IQD.name}
              price={IQD.price}
              unit={IQD.unit}
              changePercent={IQD.change_percent}
            />
          </>
        ) : (
          <>
            <HeroCardSkeleton />
            <HeroCardSkeleton />
            <HeroCardSkeleton />
          </>
        )}
      </section>

      {/* Crypto */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Tether */}
        <NormalCard name="تتر" price={92100} unit="تومان" changePercent={0.5} />

        {/* Ethereum */}
        <NormalCard
          name="اتریوم"
          price={2320}
          unit="دلار"
          changePercent={0.5}
        />
      </section>
    </>
  );
}

export default MarketClient;
