import { Header } from "@/sections/Navbar/components/Header";

export const Navbar = () => {
  return (
    <div className="fixed items-center bg-neutral-200 box-border caret-transparent flex flex-col w-full z-[1000] top-0">
      <Header />
    </div>
  );
};
