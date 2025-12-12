export type FooterColumnProps = {
  title: string;
  links: Array<{
    text: string;
    hasBottomSpacing: boolean;
  }>;
  hasTopSpacing?: boolean;
};

export const FooterColumn = (props: FooterColumnProps) => {
  return (
    <div
      className={
        props.hasTopSpacing
          ? "items-start box-border caret-transparent flex flex-col shrink-0 justify-start mr-4 md:mr-24"
          : "items-start box-border caret-transparent flex flex-col shrink-0 justify-start"
      }
    >
      <span className="text-lg font-medium box-border caret-transparent block leading-[14px] mb-11">
        {props.title}
      </span>
      {props.links.map((link, index) => (
        <span
          key={index}
          className={
            link.hasBottomSpacing
              ? "text-black/50 box-border caret-transparent block mb-4"
              : "text-black/50 box-border caret-transparent block"
          }
        >
          {link.text}
        </span>
      ))}
    </div>
  );
};
