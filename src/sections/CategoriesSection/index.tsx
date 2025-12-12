import { CategoryCard } from "@/sections/CategoriesSection/components/CategoryCard";

export const CategoriesSection = () => {
  return (
    <div className="items-center box-border caret-transparent flex flex-col justify-center w-full pt-8 md:pt-20">
      <div className="items-center box-border caret-transparent flex flex-col max-w-[1328px] w-full px-4 md:px-6">
        <div className="relative items-center box-border caret-transparent flex flex-col mb-12">
          <h1 className="text-[28px] font-medium box-border caret-transparent tracking-[1.68px] leading-9 text-center uppercase mb-4">
            SHOP BY CATEGORIES
          </h1>
          <span className="text-black/60 box-border caret-transparent block leading-6 text-center">
            Start shopping based on the categories you are interested in
          </span>
        </div>
        <div className="items-start box-border caret-transparent gap-x-4 flex shrink-0 flex-wrap justify-between max-w-[1080px] gap-y-4 w-full mb-16 md:gap-x-8 md:gap-y-8">
          <CategoryCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/1.jpg"
            imageAlt="image"
            categoryName="Desks"
          />
          <CategoryCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/2.jpg"
            imageAlt="image"
            categoryName="Chairs"
          />
          <CategoryCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/3.jpg"
            imageAlt="image"
            categoryName="Tables"
          />
          <CategoryCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/4.jpg"
            imageAlt="image"
            categoryName="Lamps"
          />
          <CategoryCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/5.jpg"
            imageAlt="image"
            categoryName="Plants"
          />
          <CategoryCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/6.jpg"
            imageAlt="image"
            categoryName="Decoration"
          />
          <CategoryCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/7.jpg"
            imageAlt="image"
            categoryName="Collections"
          />
        </div>
      </div>
      <div className="items-center bg-neutral-200 box-border caret-transparent flex flex-col shrink-0 h-px justify-center w-full my-12">
        <div className="items-center bg-white box-border caret-transparent flex flex-col shrink-0 h-[100px] justify-center w-[250px] border border-neutral-200 border-solid">
          <h3 className="text-2xl font-medium box-border caret-transparent tracking-[9.6px] leading-5 mb-2">
            MOBILLIO
          </h3>
          <span className="text-[10px] box-border caret-transparent block tracking-[10px] leading-5 uppercase">
            <span className="box-border caret-transparent"></span>
            <span className="box-border caret-transparent">furniture</span>
          </span>
        </div>
      </div>
      <div className="items-center box-border caret-transparent flex flex-col shrink-0 max-w-[1328px] w-full px-4 md:px-6">
        <div className="relative items-center box-border caret-transparent flex flex-col max-w-[770px] w-full mt-20">
          <span className="text-black/80 box-border caret-transparent block leading-7 max-w-[770px] text-center w-full mb-12 md:max-w-none">
            <span className="box-border caret-transparent">
              Mobilio Stores Inc. are unique reseller of modern furnitors,
              designer-made,
            </span>
            <br className="box-border caret-transparent" />
            <span className="box-border caret-transparent">
              home-decoration items, since 1997.
            </span>
            <br className="box-border caret-transparent" />
            <span className="box-border caret-transparent">
              Our legacy guarantees exceptional product quality, unique designs
              and special prices for all of our product line-up. Lorem ipsum,
              consectetur adipiscing elit duis tristique sollicitudin nibh sit
              amet commodo nulla facilisi nullam vehicula ipsum a arcu cursus
              vitae congue. Consectetur adipiscing elit duis tristique
              sollicitudin nibh sit amet commodo nulla facilisi nullam vehicula
              ipsum a arcu cursus vitae congue
              <span className="box-border caret-transparent"></span>
            </span>
          </span>
          <img
            alt="M3271427"
            src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/image-7.svg"
            className="absolute box-border caret-transparent h-[200px] top-[-30px] w-[199px]"
          />
          <button className="relative text-black/80 font-medium items-start bg-transparent caret-transparent flex leading-[14px] text-center border px-6 py-3 border-solid border-black/50 hover:text-white hover:bg-amber-300 hover:border-amber-300">
            Read more
          </button>
        </div>
      </div>
    </div>
  );
};
