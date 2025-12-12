import { TrendingGrid } from "@/sections/TrendingSection/components/TrendingGrid";

export const TrendingSection = () => {
  return (
    <div className="items-center box-border caret-transparent flex justify-center w-full pt-8 md:pt-20">
      <div className="items-center box-border caret-transparent flex flex-col max-w-[1328px] w-full px-4 md:px-6">
        <div className="relative items-center box-border caret-transparent flex flex-col mb-12">
          <h1 className="text-[28px] font-medium box-border caret-transparent tracking-[1.68px] leading-9 text-center uppercase mb-4">
            TRENDING ITEMS
          </h1>
          <span className="text-black/60 box-border caret-transparent block leading-6 text-center">
            Explore our monthly most trending products, new items and the best
            Mobilio offers you can buy
          </span>
        </div>
        <TrendingGrid />
      </div>
    </div>
  );
};
