import { NextResponse } from "next/server";

const CACHE_DURATION = 5 * 60 * 1000; // 5 دقیقه

let cachedData: any = null;
let lastFetchTime: number | null = null;

export async function GET() {
  const now = Date.now();

  // اگر کش موجوده و هنوز معتبره
  if (cachedData && lastFetchTime && now - lastFetchTime < CACHE_DURATION) {
    return NextResponse.json({
      data: cachedData,
      cached: true,
      lastUpdate: lastFetchTime, // زمان fetch واقعی آخر
    });
  }

  try {
    const url = `https://BrsApi.ir/Api/Market/Gold_Currency.php?key=${process.env.BRSAPI_KEY}`;
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) throw new Error("API Error " + res.status);

    const json = await res.json();

    cachedData = json;
    lastFetchTime = now; // زمان fetch جدید

    return NextResponse.json({
      data: cachedData,
      cached: false,
      lastUpdate: lastFetchTime,
    });
  } catch (err) {
    // اگر fetch جدید fail شد اما کش موجوده
    if (cachedData && lastFetchTime) {
      return NextResponse.json({
        data: cachedData,
        cached: true,
        lastUpdate: lastFetchTime, // همچنان زمان fetch واقعی آخر
        warning: "API fail, served cached",
      });
    }
    return NextResponse.json({ message: "Fetch failed" }, { status: 500 });
  }
}
