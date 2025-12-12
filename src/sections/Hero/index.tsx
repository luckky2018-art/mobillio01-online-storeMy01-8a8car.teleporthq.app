import { HeroContent } from "@/sections/Hero/components/HeroContent";

export const Hero = () => {
  return (
    <div className="items-center box-border caret-transparent flex flex-col shrink-0 w-full pb-12 md:pb-24">
      <div className="items-center bg-neutral-200 box-border caret-transparent flex justify-center w-full py-4 md:py-12">
        <div className="items-center box-border caret-transparent flex flex-col max-w-[1032px] w-full px-4 md:px-6">
          <HeroContent />
        </div>
      </div>
      <div className="items-center box-border caret-transparent flex flex-col justify-center w-full pt-8 md:pt-20">
        <div className="items-center box-border caret-transparent flex flex-col max-w-[1328px] w-full px-4 md:px-6">
          <div className="relative items-center box-border caret-transparent flex flex-col mb-12">
            <h1 className="text-[28px] font-medium box-border caret-transparent tracking-[1.68px] leading-9 text-center uppercase mb-4">
              SHOP BY CATEGORIES
            </h1>
            <span className="text-black/60 box-border caret-transparent block leading-6 text-center">
              Start shopping based on the categories you are interested in
            </span>
          </div>
          <div className="items-start box-border caret-transparent gap-x-4 flex shrink-0 flex-wrap justify-between max-w-[1080px] gap-y-4 w-full mb-16 md:gap-x-8 md:gap-y-8">
            <div className="relative items-center box-border caret-transparent flex flex-col shrink-0 w-full md:w-auto hover:text-amber-300 hover:border-amber-300">
              <img
                alt="image"
                src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/1.jpg"
                className="box-border caret-transparent h-[250px] object-cover object-[50%_100%] w-full mb-4 md:h-[120px] md:w-[120px]"
              />
              <span className="box-border caret-transparent block leading-[14px]">
                Desks
              </span>
            </div>
            <div className="relative items-center box-border caret-transparent flex flex-col shrink-0 w-full md:w-auto hover:text-amber-300 hover:border-amber-300">
              <img
                alt="image"
                src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/2.jpg"
                className="box-border caret-transparent h-[250px] object-cover object-[50%_100%] w-full mb-4 md:h-[120px] md:w-[120px]"
              />
              <span className="box-border caret-transparent block leading-[14px]">
                Chairs
              </span>
            </div>
            <div className="relative items-center box-border caret-transparent flex flex-col shrink-0 w-full md:w-auto hover:text-amber-300 hover:border-amber-300">
              <img
                alt="image"
                src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/3.jpg"
                className="box-border caret-transparent h-[250px] object-cover object-[50%_100%] w-full mb-4 md:h-[120px] md:w-[120px]"
              />
              <span className="box-border caret-transparent block leading-[14px]">
                Tables
              </span>
            </div>
            <div className="relative items-center box-border caret-transparent flex flex-col shrink-0 w-full md:w-auto hover:text-amber-300 hover:border-amber-300">
              <img
                alt="image"
                src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/4.jpg"
                className="box-border caret-transparent h-[250px] object-cover object-[50%_100%] w-full mb-4 md:h-[120px] md:w-[120px]"
              />
              <span className="box-border caret-transparent block leading-[14px]">
                Lamps
              </span>
            </div>
            <div className="relative items-center box-border caret-transparent flex flex-col shrink-0 w-full md:w-auto hover:text-amber-300 hover:border-amber-300">
              <img
                alt="image"
                src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/5.jpg"
                className="box-border caret-transparent h-[250px] object-cover object-[50%_100%] w-full mb-4 md:h-[120px] md:w-[120px]"
              />
              <span className="box-border caret-transparent block leading-[14px]">
                Plants
              </span>
            </div>
            <div className="relative items-center box-border caret-transparent flex flex-col shrink-0 w-full md:w-auto hover:text-amber-300 hover:border-amber-300">
              <img
                alt="image"
                src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/6.jpg"
                className="box-border caret-transparent h-[250px] object-cover object-[50%_100%] w-full mb-4 md:h-[120px] md:w-[120px]"
              />
              <span className="box-border caret-transparent block leading-[14px]">
                Decoration
              </span>
            </div>
            <div className="relative items-center box-border caret-transparent flex flex-col shrink-0 w-full md:w-auto hover:text-amber-300 hover:border-amber-300">
              <img
                alt="image"
                src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/7.jpg"
                className="box-border caret-transparent h-[250px] object-cover object-[50%_100%] w-full mb-4 md:h-[120px] md:w-[120px]"
              />
              <span className="box-border caret-transparent block leading-[14px]">
                Collections
              </span>
            </div>
          </div>
        </div>
        <div className="items-center bg-neutral-200 box-border caret-transparent flex flex-col shrink-0 h-px justify-center w-full my-12">
          <div className="items-center bg-white box-border caret-transparent flex flex-col shrink-0 h-[100px] justify-center w-[250px] border border-neutral-200 border-solid">
            <h3 className="text-2xl font-medium box-border caret-transparent tracking-[9.6px] leading-5 mb-2">
              MOBILLIO
            </h3>
            <span className="text-[10px] box-border caret-transparent block tracking-[10px] leading-5 uppercase">
              <span className="box-border caret-transparent"></span>
              <span className="box-border caret-transparent">furniture</span>
            </span>
          </div>
        </div>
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
                Our legacy guarantees exceptional product quality, unique
                designs and special prices for all of our product line-up. Lorem
                ipsum, consectetur adipiscing elit duis tristique sollicitudin
                nibh sit amet commodo nulla facilisi nullam vehicula ipsum a
                arcu cursus vitae congue. Consectetur adipiscing elit duis
                tristique sollicitudin nibh sit amet commodo nulla facilisi
                nullam vehicula ipsum a arcu cursus vitae congue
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
      </div>
      <div className="items-center box-border caret-transparent flex justify-center w-full pt-8 md:pt-20">
        <div className="items-center box-border caret-transparent flex flex-col max-w-[1328px] w-full px-4 md:px-6">
          <div className="relative items-center box-border caret-transparent flex flex-col mb-12">
            <h1 className="text-[28px] font-medium box-border caret-transparent tracking-[1.68px] leading-9 text-center uppercase mb-4">
              TRENDING ITEMS
            </h1>
            <span className="text-black/60 box-border caret-transparent block leading-6 text-center">
              Explore our monthly most trending products, new items and the best
              Mobilio offers you can buy
            </span>
          </div>
          <div className="items-stretch box-border caret-transparent flex flex-col w-full md:flex-row">
            <div className="items-center self-stretch box-border caret-transparent flex basis-[0%] flex-col grow justify-center w-full p-4 md:w-auto">
              <div className="relative items-center box-border caret-transparent flex basis-[0%] flex-col grow justify-center w-full">
                <img
                  alt="image"
                  src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/8.jpg"
                  className="box-border caret-transparent basis-[0%] grow object-cover w-full left-0 right-auto top-0 md:left-auto md:right-0"
                />
                <div className="items-center box-border caret-transparent flex flex-col justify-center w-full p-8">
                  <h3 className="text-black/80 text-lg font-medium box-border caret-transparent leading-[14px] text-center mb-4">
                    Amazing Bulb
                  </h3>
                  <div className="box-border caret-transparent gap-x-2 grid grid-cols-[repeat(5,1fr)] gap-y-2 mb-6">
                    <img
                      src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-6.svg"
                      alt="Icon"
                      className="box-border caret-transparent h-6 w-6"
                    />
                    <img
                      src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-7.svg"
                      alt="Icon"
                      className="box-border caret-transparent h-6 w-6"
                    />
                    <img
                      src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-8.svg"
                      alt="Icon"
                      className="box-border caret-transparent h-6 w-6"
                    />
                    <img
                      src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-9.svg"
                      alt="Icon"
                      className="box-border caret-transparent h-6 w-6"
                    />
                    <img
                      src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-10.svg"
                      alt="Icon"
                      className="box-border caret-transparent h-6 w-6"
                    />
                  </div>
                  <div className="items-center box-border caret-transparent flex justify-center">
                    <span className="text-black/50 font-medium box-border caret-transparent block uppercase">
                      $
                    </span>
                    <span className="text-black/50 font-medium box-border caret-transparent block uppercase">
                      5
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="box-border caret-transparent flex basis-[0%] flex-col grow">
              <div className="box-border caret-transparent flex basis-[0%] flex-col grow w-full md:flex-row">
                <div className="items-center box-border caret-transparent flex basis-[0%] flex-col grow justify-center p-4">
                  <div className="relative items-center box-border caret-transparent flex basis-[0%] flex-col grow justify-center w-full">
                    <img
                      alt="image"
                      src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/9.jpg"
                      className="box-border caret-transparent basis-[0%] grow object-cover w-full left-0 right-auto top-0 md:left-auto md:right-0"
                    />
                    <div className="items-center box-border caret-transparent flex flex-col justify-center w-full p-8">
                      <h3 className="text-black/80 text-lg font-medium box-border caret-transparent leading-[14px] text-center mb-4">
                        Luxury Executive Chair
                      </h3>
                      <div className="box-border caret-transparent gap-x-2 grid grid-cols-[repeat(5,1fr)] gap-y-2 mb-6">
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-6.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-7.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-8.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-9.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-10.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                      </div>
                      <div className="items-center box-border caret-transparent flex justify-center">
                        <span className="text-black/50 font-medium box-border caret-transparent block uppercase">
                          $
                        </span>
                        <span className="text-black/50 font-medium box-border caret-transparent block uppercase">
                          429
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="items-center box-border caret-transparent flex basis-[0%] flex-col grow justify-center p-4">
                  <div className="relative items-center box-border caret-transparent flex basis-[0%] flex-col grow justify-center w-full">
                    <img
                      alt="image"
                      src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/10.jpg"
                      className="box-border caret-transparent basis-[0%] grow object-cover w-full left-0 right-auto top-0 md:left-auto md:right-0"
                    />
                    <div className="items-center box-border caret-transparent flex flex-col justify-center w-full p-8">
                      <h3 className="text-black/80 text-lg font-medium box-border caret-transparent leading-[14px] text-center mb-4">
                        Stylish Garden Chair
                      </h3>
                      <div className="box-border caret-transparent gap-x-2 grid grid-cols-[repeat(5,1fr)] gap-y-2 mb-6">
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-6.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-7.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-8.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-9.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-10.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                      </div>
                      <div className="items-center box-border caret-transparent flex justify-center">
                        <span className="text-black/50 font-medium box-border caret-transparent block uppercase">
                          $
                        </span>
                        <span className="text-black/50 font-medium box-border caret-transparent block uppercase">
                          299
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="box-border caret-transparent flex basis-[0%] flex-col grow w-full md:flex-row">
                <div className="items-center box-border caret-transparent flex basis-[0%] flex-col grow justify-center p-4">
                  <div className="relative items-center box-border caret-transparent flex basis-[0%] flex-col grow justify-center w-full">
                    <img
                      alt="image"
                      src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/11.jpg"
                      className="box-border caret-transparent basis-[0%] grow object-cover w-full left-0 right-auto top-0 md:left-auto md:right-0"
                    />
                    <div className="items-center box-border caret-transparent flex flex-col justify-center w-full p-8">
                      <h3 className="text-black/80 text-lg font-medium box-border caret-transparent leading-[14px] text-center mb-4">
                        Black Studio Lamp
                      </h3>
                      <div className="box-border caret-transparent gap-x-2 grid grid-cols-[repeat(5,1fr)] gap-y-2 mb-6">
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-6.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-7.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-8.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-9.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-10.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                      </div>
                      <div className="items-center box-border caret-transparent flex justify-center">
                        <span className="text-black/50 font-medium box-border caret-transparent block uppercase">
                          $
                        </span>
                        <span className="text-black/50 font-medium box-border caret-transparent block uppercase">
                          149
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="items-center box-border caret-transparent flex basis-[0%] flex-col grow justify-center p-4">
                  <div className="relative items-center box-border caret-transparent flex basis-[0%] flex-col grow justify-center w-full">
                    <img
                      alt="image"
                      src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/12.jpg"
                      className="box-border caret-transparent basis-[0%] grow object-cover w-full left-0 right-auto top-0 md:left-auto md:right-0"
                    />
                    <div className="items-center box-border caret-transparent flex flex-col justify-center w-full p-8">
                      <h3 className="text-black/80 text-lg font-medium box-border caret-transparent leading-[14px] text-center mb-4">
                        Jars
                      </h3>
                      <div className="box-border caret-transparent gap-x-2 grid grid-cols-[repeat(5,1fr)] gap-y-2 mb-6">
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-6.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-7.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-8.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-9.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                        <img
                          src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/icon-10.svg"
                          alt="Icon"
                          className="box-border caret-transparent h-6 w-6"
                        />
                      </div>
                      <div className="items-center box-border caret-transparent flex justify-center">
                        <span className="text-black/50 font-medium box-border caret-transparent block uppercase">
                          $
                        </span>
                        <span className="text-black/50 font-medium box-border caret-transparent block uppercase">
                          49
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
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
      <div className="items-center box-border caret-transparent flex justify-center w-full pt-8 md:pt-20">
        <div className="items-center box-border caret-transparent flex flex-col max-w-[1328px] w-full px-4 md:px-6">
          <div className="relative items-center box-border caret-transparent flex flex-col mb-12">
            <h1 className="text-[28px] font-medium box-border caret-transparent tracking-[1.68px] leading-9 text-center uppercase mb-4">
              Our blog
            </h1>
            <span className="text-black/60 box-border caret-transparent block leading-6 text-center">
              Read the latest news and furniture related articles
            </span>
          </div>
          <div className="items-center box-border caret-transparent flex shrink-0 flex-wrap justify-between w-full">
            <div className="relative self-stretch box-border caret-transparent flex flex-col justify-between max-w-full w-full md:max-w-[400px]">
              <img
                alt="image"
                src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/13.jpg"
                className="box-border caret-transparent basis-[0%] grow object-cover w-full"
              />
              <div className="items-start bg-white box-border caret-transparent flex flex-col justify-between w-full pr-2 py-8">
                <span className="text-black/80 text-[22px] font-medium box-border caret-transparent block leading-7 my-4">
                  Chic sofa designs for 2022
                </span>
                <span className="text-black/50 box-border caret-transparent block mb-8">
                  Consectetur adipiscing elit duis tristique sollicitudin nibh
                </span>
                <a
                  href=""
                  className="relative text-black/80 font-medium items-start box-border caret-transparent flex leading-[14px] border px-6 py-3 border-solid border-black/50 hover:text-white hover:bg-amber-300 hover:border-amber-300"
                >
                  Read more
                </a>
              </div>
            </div>
            <div className="relative self-stretch box-border caret-transparent flex flex-col justify-between max-w-full w-full md:max-w-[400px]">
              <img
                alt="image"
                src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/14.jpg"
                className="box-border caret-transparent basis-[0%] grow object-cover w-full"
              />
              <div className="items-start bg-white box-border caret-transparent flex flex-col justify-between w-full pr-2 py-8">
                <span className="text-black/80 text-[22px] font-medium box-border caret-transparent block leading-7 my-4">
                  Unique natural color combinations
                </span>
                <span className="text-black/50 box-border caret-transparent block mb-8">
                  Consectetur adipiscing elit duis tristique sollicitudin nibh
                </span>
                <a
                  href=""
                  className="relative text-black/80 font-medium items-start box-border caret-transparent flex leading-[14px] border px-6 py-3 border-solid border-black/50 hover:text-white hover:bg-amber-300 hover:border-amber-300"
                >
                  Read more
                </a>
              </div>
            </div>
            <div className="relative self-stretch box-border caret-transparent flex flex-col justify-between max-w-full w-full md:max-w-[400px]">
              <img
                alt="image"
                src="https://c.animaapp.com/mhcxydy9S9OpAs/assets/15.jpg"
                className="box-border caret-transparent basis-[0%] grow object-cover w-full"
              />
              <div className="items-start bg-white box-border caret-transparent flex flex-col justify-between w-full pr-2 py-8">
                <span className="text-black/80 text-[22px] font-medium box-border caret-transparent block leading-7 my-4">
                  Special combinations for nature lovers
                </span>
                <span className="text-black/50 box-border caret-transparent block mb-8">
                  Consectetur adipiscing elit duis tristique sollicitudin nibh
                </span>
                <a
                  href=""
                  className="relative text-black/80 font-medium items-start box-border caret-transparent flex leading-[14px] border px-6 py-3 border-solid border-black/50 hover:text-white hover:bg-amber-300 hover:border-amber-300"
                >
                  Read more
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
