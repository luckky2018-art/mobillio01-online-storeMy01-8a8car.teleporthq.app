import { Navbar } from "@/sections/Navbar";
import { Hero } from "@/sections/Hero";
import { Footer } from "@/sections/Footer";

export const App = () => {
  return (
    <body className="text-black text-base not-italic normal-nums font-normal accent-auto bg-white box-border caret-transparent block tracking-[normal] leading-[24.8px] list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-jost">
      <div className="box-border caret-transparent">
        <div className="items-center box-border caret-transparent flex flex-col min-h-[1000px] overflow-x-hidden overflow-y-auto w-full pt-[55px] md:pt-[70px]">
          <Navbar />
          <Hero />
          <Footer />
        </div>
      </div>
      <div className="box-border caret-transparent"></div>
      <div className="box-border caret-transparent"></div>
    </body>
  );
};
