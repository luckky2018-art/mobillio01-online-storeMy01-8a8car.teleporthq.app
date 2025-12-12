import { DesktopNav } from "@/sections/Navbar/components/DesktopNav";
import { MobileMenuButton } from "@/sections/Navbar/components/MobileMenuButton";
import { MobileMenu } from "@/sections/Navbar/components/MobileMenu";

export const Header = () => {
  return (
    <header className="items-center box-border caret-transparent flex justify-between max-w-[1328px] w-full p-4 md:p-6">
      <DesktopNav />
      <MobileMenuButton />
      <MobileMenu />
    </header>
  );
};
