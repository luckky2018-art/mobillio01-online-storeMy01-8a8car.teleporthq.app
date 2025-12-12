export const AboutSection = () => {
  return (
    <div className="items-center box-border caret-transparent flex flex-col shrink-0 max-w-[1328px] w-full px-4 md:px-6">
      <div className="relative items-center box-border caret-transparent flex flex-col max-w-[770px] w-full mt-20">
        <span className="text-black/80 box-border caret-transparent block leading-7 max-w-[770px] text-center w-full mb-12 md:max-w-none">
          <span className="box-border caret-transparent">
            Mobilio Stores Inc. are unique reseller of modern furnitors,
            designer-made,
          </span>
          <br className="box-border caret-transparent" />
          <span className="box-border caret-transparent">
            home-decoration items, since 1997.
          </span>
          <br className="box-border caret-transparent" />
          <span className="box-border caret-transparent">
            Our legacy guarantees exceptional product quality, unique designs
            and special prices for all of our product line-up. Lorem ipsum,
            consectetur adipiscing elit duis tristique sollicitudin nibh sit
            amet commodo nulla facilisi nullam vehicula ipsum a arcu cursus
            vitae congue. Consectetur adipiscing elit duis tristique
            sollicitudin nibh sit amet commodo nulla facilisi nullam vehicula
            ipsum a arcu cursus vitae congue
            <span className="box-border caret-transparent"></span>
          </span>
        </span>
        <img
          alt="M3271427"
          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/image-7.svg"
          className="absolute box-border caret-transparent h-[200px] top-[-30px] w-[199px]"
        />
        <button className="relative text-black/80 font-medium items-start bg-transparent caret-transparent flex leading-[14px] text-center border px-6 py-3 border-solid border-black/50 hover:text-white hover:bg-amber-300 hover:border-amber-300">
          Read more
        </button>
      </div>
    </div>
  );
};
