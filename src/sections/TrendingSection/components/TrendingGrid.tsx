import { ProductCard } from "@/components/ProductCard";

export const TrendingGrid = () => {
  return (
    <div className="items-stretch box-border caret-transparent flex flex-col w-full md:flex-row">
      <ProductCard
        imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/8.jpg"
        imageAlt="image"
        title="Amazing Bulb"
        price="5"
        starIcon1Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-6.svg"
        starIcon2Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-7.svg"
        starIcon3Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-8.svg"
        starIcon4Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-9.svg"
        starIcon5Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-10.svg"
      />
      <div className="box-border caret-transparent flex basis-[0%] flex-col grow">
        <div className="box-border caret-transparent flex basis-[0%] flex-col grow w-full md:flex-row">
          <ProductCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/9.jpg"
            imageAlt="image"
            title="Luxury Executive Chair"
            price="429"
            starIcon1Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-6.svg"
            starIcon2Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-7.svg"
            starIcon3Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-8.svg"
            starIcon4Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-9.svg"
            starIcon5Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-10.svg"
          />
          <ProductCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/10.jpg"
            imageAlt="image"
            title="Stylish Garden Chair"
            price="299"
            starIcon1Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-6.svg"
            starIcon2Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-7.svg"
            starIcon3Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-8.svg"
            starIcon4Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-9.svg"
            starIcon5Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-10.svg"
          />
        </div>
        <div className="box-border caret-transparent flex basis-[0%] flex-col grow w-full md:flex-row">
          <ProductCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/11.jpg"
            imageAlt="image"
            title="Black Studio Lamp"
            price="149"
            starIcon1Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-6.svg"
            starIcon2Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-7.svg"
            starIcon3Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-8.svg"
            starIcon4Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-9.svg"
            starIcon5Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-10.svg"
          />
          <ProductCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/12.jpg"
            imageAlt="image"
            title="Jars"
            price="49"
            starIcon1Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-6.svg"
            starIcon2Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-7.svg"
            starIcon3Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-8.svg"
            starIcon4Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-9.svg"
            starIcon5Url="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-10.svg"
          />
        </div>
      </div>
    </div>
  );
};
