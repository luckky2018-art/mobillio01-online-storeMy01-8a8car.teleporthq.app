export const DesktopMenu = () => {
  return (
    <div className="relative items-start box-border caret-transparent gap-x-[45px] hidden min-h-0 min-w-0 gap-y-[45px] md:flex md:min-h-[auto] md:min-w-[auto]">
      <span className="text-[13px] font-medium box-border caret-transparent inline leading-[20.15px] min-h-0 min-w-0 text-left md:block md:min-h-[auto] md:min-w-[auto] hover:text-amber-300 hover:border-amber-300">
        SHOP
      </span>
      <span className="text-[13px] font-medium box-border caret-transparent inline leading-[20.15px] min-h-0 min-w-0 text-left md:block md:min-h-[auto] md:min-w-[auto] hover:text-amber-300 hover:border-amber-300">
        LOOKBOOK
      </span>
      <span className="text-[13px] font-medium box-border caret-transparent inline leading-[20.15px] min-h-0 min-w-0 text-left md:block md:min-h-[auto] md:min-w-[auto] hover:text-amber-300 hover:border-amber-300">
        SPECIAL
      </span>
    </div>
  );
};
