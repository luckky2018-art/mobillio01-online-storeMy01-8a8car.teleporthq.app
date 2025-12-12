import { FooterColumn } from "@/sections/Footer/components/FooterColumn";

export const FooterLinks = () => {
  return (
    <div className="items-start box-border caret-transparent gap-x-12 flex flex-col justify-between gap-y-12 mt-8 mb-12 md:flex-row md:my-0">
      <FooterColumn
        title="Categories"
        links={[
          { text: "Collections", hasBottomSpacing: true },
          { text: "Desks", hasBottomSpacing: true },
          { text: "Furniture", hasBottomSpacing: true },
          { text: "Lamps", hasBottomSpacing: true },
          { text: "Plants", hasBottomSpacing: true },
          { text: "Decoration", hasBottomSpacing: false },
        ]}
        hasTopSpacing={true}
      />
      <FooterColumn
        title="Company"
        links={[
          { text: "Shop", hasBottomSpacing: true },
          { text: "Lookbook", hasBottomSpacing: true },
          { text: "Specials", hasBottomSpacing: true },
          { text: "About", hasBottomSpacing: true },
          { text: "Blog", hasBottomSpacing: false },
        ]}
        hasTopSpacing={true}
      />
      <FooterColumn
        title="Resources"
        links={[
          { text: "Contact us", hasBottomSpacing: true },
          { text: "Order", hasBottomSpacing: true },
          { text: "Track your order", hasBottomSpacing: true },
          { text: "Shipping & Delivery", hasBottomSpacing: true },
        ]}
      />
    </div>
  );
};
