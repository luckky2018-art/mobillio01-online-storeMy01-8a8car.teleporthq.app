import { FooterContent } from "@/sections/Footer/components/FooterContent";

export const Footer = () => {
  return (
    <div className="items-center box-border caret-transparent flex flex-col shrink-0 w-full border-neutral-200 border-t border-solid">
      <div className="items-center box-border caret-transparent flex flex-col max-w-[1328px] w-full px-4 md:px-6">
        <FooterContent />
      </div>
    </div>
  );
};
