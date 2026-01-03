import Skeleton from "react-loading-skeleton";
import Header from "./components/Header";
import MarketClient from "./components/MarketClient";

function page() {
  return (
    <>
      <div className="min-h-screen bg-slate-900 text-slate-100 p-6" dir="rtl">
        <div className="max-w-7xl mx-auto space-y-8">
          <Header />

          <MarketClient />
        </div>
      </div>
    </>
  );
}

export default page;
