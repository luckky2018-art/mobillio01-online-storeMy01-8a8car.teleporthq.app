export type BlogCardProps = {
  imageUrl: string;
  imageAlt: string;
  title: string;
  description: string;
  linkHref: string;
  linkText: string;
};

export const BlogCard = (props: BlogCardProps) => {
  return (
    <div className="relative self-stretch box-border caret-transparent flex flex-col justify-between max-w-full w-full md:max-w-[400px]">
      <img
        alt={props.imageAlt}
        src={props.imageUrl}
        className="box-border caret-transparent basis-[0%] grow object-cover w-full"
      />
      <div className="items-start bg-white box-border caret-transparent flex flex-col justify-between w-full pr-2 py-8">
        <span className="text-black/80 text-[22px] font-medium box-border caret-transparent block leading-7 my-4">
          {props.title}
        </span>
        <span className="text-black/50 box-border caret-transparent block mb-8">
          {props.description}
        </span>
        <a
          href={props.linkHref}
          className="relative text-black/80 font-medium items-start box-border caret-transparent flex leading-[14px] border px-6 py-3 border-solid border-black/50 hover:text-white hover:bg-amber-300 hover:border-amber-300"
        >
          {props.linkText}
        </a>
      </div>
    </div>
  );
};
