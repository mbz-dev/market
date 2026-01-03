"use client";

import { useSelector } from "react-redux";
import { RootState } from "../lib/store";

type Props = {};

function Header({}: Props) {
  const lastUpdate = useSelector((state: RootState) => state.market.lastUpdate);
  const data = new Date(lastUpdate);
  return (
    <>
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h1 className="text-2xl font-bold">📊 بازار امروز</h1>
        <span className="text-sm text-slate-400">
          آخرین بروزرسانی: {data.toLocaleTimeString()}
        </span>
      </header>
    </>
  );
}

export default Header;
