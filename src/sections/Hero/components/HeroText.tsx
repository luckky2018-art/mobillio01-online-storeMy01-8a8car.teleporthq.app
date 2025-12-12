export const HeroText = () => {
  return (
    <div className="items-center box-border caret-transparent flex flex-col mr-0 mb-4 pr-0 md:[align-items:normal] md:mr-12 md:mb-0 md:pr-12">
      <div className="relative items-center box-border caret-transparent flex mb-12">
        <img
          alt="Rectangle43271305"
          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/image-5.svg"
          className="relative bg-black/50 box-border caret-transparent h-[52px] object-cover w-0.5 mr-3.5"
        />
        <span className="text-black/50 text-xs font-semibold box-border caret-transparent block leading-[18px] text-left uppercase">
          <span className="box-border caret-transparent">furniture</span>
          <br className="box-border caret-transparent" />
          <span className="box-border caret-transparent">trends - 2022</span>
        </span>
      </div>
      <h1 className="text-4xl font-medium box-border caret-transparent tracking-[5.76px] leading-[47px] max-w-[450px] text-center uppercase mb-12 md:text-start">
        Yellowstone
      </h1>
      <div className="items-end box-border caret-transparent flex mb-12">
        <span className="text-black/80 text-sm font-bold box-border caret-transparent block tracking-[1.4px] leading-5 mr-1">
          FROM
        </span>
        <span className="text-black/80 text-[32px] font-medium box-border caret-transparent block leading-8">
          $339
        </span>
      </div>
      <div className="items-center box-border caret-transparent flex flex-col md:flex-row">
        <button className="relative text-black/80 font-medium items-start bg-transparent caret-transparent flex leading-[14px] text-center border px-6 py-3 border-solid border-black/50 hover:text-white hover:bg-amber-300 hover:border-amber-300">
          Explore the collection
        </button>
      </div>
    </div>
  );
};
