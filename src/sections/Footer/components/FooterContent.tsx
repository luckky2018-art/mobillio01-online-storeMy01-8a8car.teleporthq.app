import { FooterInfo } from "@/sections/Footer/components/FooterInfo";
import { FooterLinks } from "@/sections/Footer/components/FooterLinks";

export const FooterContent = () => {
  return (
    <footer className="items-start box-border caret-transparent flex flex-col-reverse justify-between max-w-[1328px] w-full p-4 md:flex-row md:px-0 md:py-24">
      <FooterInfo />
      <FooterLinks />
    </footer>
  );
};
