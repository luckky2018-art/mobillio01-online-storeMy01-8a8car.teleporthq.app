export type ProductCardProps = {
  imageUrl: string;
  imageAlt: string;
  title: string;
  price: string;
  starIcon1Url: string;
  starIcon2Url: string;
  starIcon3Url: string;
  starIcon4Url: string;
  starIcon5Url: string;
  variant?: string;
};

export const ProductCard = (props: ProductCardProps) => {
  return (
    <div
      className={`items-center box-border caret-transparent flex basis-[0%] flex-col grow justify-center p-4 ${props.variant || ""}`}
    >
      <div className="relative items-center box-border caret-transparent flex basis-[0%] flex-col grow justify-center w-full">
        <img
          alt={props.imageAlt}
          src={props.imageUrl}
          className="box-border caret-transparent basis-[0%] grow object-cover w-full left-0 right-auto top-0 md:left-auto md:right-0"
        />
        <div className="items-center box-border caret-transparent flex flex-col justify-center w-full p-8">
          <h3 className="text-black/80 text-lg font-medium box-border caret-transparent leading-[14px] text-center mb-4">
            {props.title}
          </h3>
          <div className="box-border caret-transparent gap-x-2 grid grid-cols-[repeat(5,1fr)] gap-y-2 mb-6">
            <img
              src={props.starIcon1Url}
              alt="Icon"
              className="box-border caret-transparent h-6 w-6"
            />
            <img
              src={props.starIcon2Url}
              alt="Icon"
              className="box-border caret-transparent h-6 w-6"
            />
            <img
              src={props.starIcon3Url}
              alt="Icon"
              className="box-border caret-transparent h-6 w-6"
            />
            <img
              src={props.starIcon4Url}
              alt="Icon"
              className="box-border caret-transparent h-6 w-6"
            />
            <img
              src={props.starIcon5Url}
              alt="Icon"
              className="box-border caret-transparent h-6 w-6"
            />
          </div>
          <div className="items-center box-border caret-transparent flex justify-center">
            <span className="text-black/50 font-medium box-border caret-transparent block uppercase">
              $
            </span>
            <span className="text-black/50 font-medium box-border caret-transparent block uppercase">
              {props.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
