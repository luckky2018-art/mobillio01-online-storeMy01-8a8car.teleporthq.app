export const LookbookBanner = () => {
  return (
    <div className="items-stretch box-border caret-transparent flex flex-col justify-center w-full pt-8 md:flex-row md:pt-16">
      <div className="items-center self-stretch bg-lime-50 box-border caret-transparent flex basis-[0%] flex-col grow justify-center px-4 py-8 md:p-0">
        <div className="relative items-center box-border caret-transparent flex flex-col mb-4 md:mb-10">
          <span className="text-[28px] box-border caret-transparent block leading-5 text-left mb-4">
            LOOKBOOKS
          </span>
          <span className="text-black/60 box-border caret-transparent block leading-6 text-center w-auto md:w-[267px]">
            Carefully curated furniture, well matched in style and looks
          </span>
        </div>
        <div className="relative text-black/80 font-medium items-start bg-amber-300 box-border caret-transparent flex leading-[14px] border px-6 py-4 border-solid hover:text-white hover:bg-white">
          <span className="text-black box-border caret-transparent block text-left">
            Explore now
          </span>
        </div>
      </div>
      <img
        alt="Rectangle13271410"
        src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/image-8.png"
        className="relative box-border caret-transparent object-cover w-full md:w-3/5"
      />
    </div>
  );
};
