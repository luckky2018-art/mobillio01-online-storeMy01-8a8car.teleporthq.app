import { BlogCard } from "@/sections/BlogSection/components/BlogCard";

export const BlogSection = () => {
  return (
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
          <BlogCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/13.jpg"
            imageAlt="image"
            title="Chic sofa designs for 2022"
            description="Consectetur adipiscing elit duis tristique sollicitudin nibh"
            linkHref=""
            linkText="Read more"
          />
          <BlogCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/14.jpg"
            imageAlt="image"
            title="Unique natural color combinations"
            description="Consectetur adipiscing elit duis tristique sollicitudin nibh"
            linkHref=""
            linkText="Read more"
          />
          <BlogCard
            imageUrl="https://c.animaapp.com/mhcxydy9S9OpAs/assets/15.jpg"
            imageAlt="image"
            title="Special combinations for nature lovers"
            description="Consectetur adipiscing elit duis tristique sollicitudin nibh"
            linkHref=""
            linkText="Read more"
          />
        </div>
      </div>
    </div>
  );
};
