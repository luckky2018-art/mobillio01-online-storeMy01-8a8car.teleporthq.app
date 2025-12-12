export const Divider = () => {
  return (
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
  );
};
