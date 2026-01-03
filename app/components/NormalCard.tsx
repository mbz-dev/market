"use client";

import DollarToTooman from "./DollarToTooman";

type Props = {
  name: string;
  price: number;
  changePercent: number;
  unit: string;
};

function NormalCard({ name, price, changePercent, unit }: Props) {
  return (
    <>
      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">
        <p className="text-sm text-slate-400">{name}</p>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-xl font-bold">
            {unit === "دلار" && "$"}
            {price}
          </span>
          {unit === "تومان" && (
            <span className="text-sm text-slate-400">تومان</span>
          )}
        </div>
        {unit === "دلار" && <DollarToTooman />}
        <p className="text-sm text-red-400 mt-1">▼ -1.3%</p>
      </div>
    </>
  );
}

export default NormalCard;
