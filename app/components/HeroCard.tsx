"use client";

import { useMotionValue, animate } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import DollarToTooman from "./DollarToTooman";
import Skeleton from "react-loading-skeleton";

type Props = {
  name: string;
  price: number;
  changePercent: number;
  unit: string;
  theme: string;
};

function HeroCard({ name, price, changePercent, unit, theme }: Props) {
  const motionValue = useMotionValue(price); // هر کارت motionValue خودش رو داره
  const [displayPrice, setDisplayPrice] = useState(price); // اول مقدار واقعی
  const prevPrice = useRef(price); // مقدار قبلی هر کارت
  const [priceColor, setPriceColor] = useState("text-slate-200"); // رنگ عدد

  useEffect(() => {
    if (prevPrice.current === price) return; // اگر تغییر نکرده کاری نکن

    // تعیین رنگ بسته به بالا رفتن یا پایین رفتن قیمت
    const isUp = price > prevPrice.current;
    setPriceColor(isUp ? "text-green-400" : "text-red-400");

    // animate عدد از مقدار قبلی تا مقدار جدید
    const controls = animate(motionValue, price, {
      from: prevPrice.current,
      duration: 1,
      onUpdate: (v) => setDisplayPrice(Math.floor(v)),
      onComplete: () => setTimeout(() => setPriceColor("text-slate-200"), 800), // بعد از animate به رنگ معمولی
    });

    prevPrice.current = price;

    return () => controls.stop();
  }, [price, motionValue]);

  return (
    <div
      className={`bg-linear-to-br from-${theme}-500/20 to-slate-800 border border-${theme}-400/30 rounded-2xl p-6`}
    >
      <p className="text-sm text-slate-300">{name}</p>
      <div className="flex items-baseline gap-2 mt-1">
        <span
          className={`text-3xl font-bold mt-2 flex items-baseline ${priceColor}`}
        >
          <span>{displayPrice.toLocaleString()}</span>
          {unit === "دلار" && "$"}
        </span>
        {unit === "تومان" && (
          <span className="text-xl text-slate-400 mt-2.5">تومان</span>
        )}
      </div>
      {unit === "دلار" && <DollarToTooman dollarAmount={price} />}
      <p
        className={`text-sm mt-2 ${
          changePercent >= 0 ? "text-green-400" : "text-red-400"
        }`}
      >
        {changePercent >= 0 ? "▲" : "▼"} {Math.abs(changePercent)}%
      </p>
    </div>
  );
}

export default HeroCard;
