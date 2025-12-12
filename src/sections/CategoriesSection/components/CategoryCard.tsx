export type CategoryCardProps = {
  imageUrl: string;
  imageAlt: string;
  categoryName: string;
};

export const CategoryCard = (props: CategoryCardProps) => {
  return (
    <div className="relative items-center box-border caret-transparent flex flex-col shrink-0 w-full md:w-auto hover:text-amber-300 hover:border-amber-300">
      <img
        alt={props.imageAlt}
        src={props.imageUrl}
        className="box-border caret-transparent h-[250px] object-cover object-[50%_100%] w-full mb-4 md:h-[120px] md:w-[120px]"
      />
      <span className="box-border caret-transparent block leading-[14px]">
        {props.categoryName}
      </span>
    </div>
  );
};
