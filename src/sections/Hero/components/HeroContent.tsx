import { HeroText } from "@/sections/Hero/components/HeroText";

export const HeroContent = () => {
  return (
    <div className="items-center box-border caret-transparent flex flex-col justify-between max-w-[1328px] w-full px-4 py-8 md:flex-row md:p-0">
      <HeroText />
      <img
        alt="image23271449"
        src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/image-6.png"
        className="relative box-border caret-transparent max-h-[579px] max-w-[579px] object-cover w-full"
      />
    </div>
  );
};
