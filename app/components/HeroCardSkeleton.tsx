import Skeleton from "react-loading-skeleton";

function HeroCardSkeleton() {
  return (
    <div className="rounded-2xl p-6 bg-slate-800 border border-slate-700">
      <Skeleton
        width={70}
        height={17}
        baseColor="#273449"
        highlightColor="#3b4a63"
      />

      <div className="mt-3">
        <Skeleton
          width={170}
          height={32}
          baseColor="#273449"
          highlightColor="#3b4a63"
        />
      </div>

      <div className="mt-2">
        <Skeleton
          width={80}
          height={18}
          baseColor="#273449"
          highlightColor="#3b4a63"
        />
      </div>
    </div>
  );
}

export default HeroCardSkeleton;
