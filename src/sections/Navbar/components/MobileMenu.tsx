export const MobileMenu = () => {
  return (
    <div className="absolute bg-white box-border caret-transparent flex-col h-[1000px] justify-between translate-x-[100.0%] w-full z-[100] p-4 left-0 top-0 md:p-8">
      <div className="items-start box-border caret-transparent flex flex-col">
        <div className="items-center box-border caret-transparent flex justify-between w-full mb-12">
          <span className="text-2xl font-medium box-border caret-transparent block tracking-[9.6px] leading-5 ml-0 mr-16 md:ml-16">
            MOBILLIO
          </span>
          <div className="items-center box-border caret-transparent flex justify-center">
            <img
              src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-2.svg"
              alt="Icon"
              className="box-border caret-transparent h-4 w-4"
            />
          </div>
        </div>
        <div className="relative items-start box-border caret-transparent gap-x-4 flex flex-col justify-center gap-y-4 mb-6">
          <span className="text-[13px] font-medium box-border caret-transparent block leading-[20.15px] text-left">
            SHOP
          </span>
          <span className="text-[13px] font-medium box-border caret-transparent block leading-[20.15px] text-left">
            LOOKBOOK
          </span>
          <span className="text-[13px] font-medium box-border caret-transparent block leading-[20.15px] text-left">
            SPECIAL
          </span>
          <span className="text-[13px] font-medium box-border caret-transparent block leading-[20.15px] text-left">
            ABOUT
          </span>
          <span className="text-[13px] font-medium box-border caret-transparent block leading-[20.15px] text-left">
            BLOG
          </span>
          <span className="text-[13px] font-medium box-border caret-transparent block leading-[20.15px] text-left">
            CONTACT
          </span>
        </div>
      </div>
      <div className="box-border caret-transparent">
        <img
          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-3.svg"
          alt="Icon"
          className="box-border caret-transparent h-4 w-4 mr-8"
        />
        <img
          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-4.svg"
          alt="Icon"
          className="box-border caret-transparent h-4 w-4 mr-8"
        />
        <img
          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-5.svg"
          alt="Icon"
          className="box-border caret-transparent h-4 w-4"
        />
      </div>
    </div>
  );
};
