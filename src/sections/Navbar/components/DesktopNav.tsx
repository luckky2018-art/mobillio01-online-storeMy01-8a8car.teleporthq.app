import { Logo } from "@/components/Logo";
import { DesktopIcons } from "@/sections/Navbar/components/DesktopIcons";

export const DesktopNav = () => {
  return (
    <div className="relative items-center box-border caret-transparent flex justify-between w-full">
      <div className="items-center box-border caret-transparent hidden justify-between min-h-0 min-w-0 md:flex md:min-h-[auto] md:min-w-[auto]">
        <img
          alt="search3271286"
          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/image-1.svg"
          className="box-border caret-transparent h-6 min-h-0 min-w-0 w-6 z-[100] -mr-8 md:min-h-[auto] md:min-w-[auto]"
        />
        <input
          type="text"
          placeholder="search"
          className="text-white bg-neutral-200 box-border caret-transparent inline-block leading-[18.4px] max-w-72 min-h-0 min-w-0 w-full border-neutral-400 pl-12 pr-4 py-2 border-t-0 border-x-0 border-b border-solid md:block md:min-h-[auto] md:min-w-[auto]"
        />
      </div>
      <Logo />
      <DesktopIcons />
    </div>
  );
};
