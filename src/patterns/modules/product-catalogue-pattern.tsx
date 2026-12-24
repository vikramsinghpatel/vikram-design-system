import { BriefcaseBusiness, Droplet, Lightbulb, Monitor, Package, Utensils } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../components/ui";
import { ProductCatalogue } from "../shared/ReusablePatterns";

const products = [
  { id: "P-101", name: "Everyday backpack", category: "Bags", price: 2499, detail: "Durable canvas · 20L", icon: "backpack" },
  { id: "P-102", name: "Ceramic bottle", category: "Home", price: 899, detail: "Double-wall · 500 ml", icon: "bottle" },
  { id: "P-103", name: "Travel pouch", category: "Bags", price: 699, detail: "Water-resistant · Compact", icon: "luggage" },
  { id: "P-104", name: "Desk organiser", category: "Workspace", price: 1299, detail: "Recycled wood · Modular", icon: "desk" },
  { id: "P-105", name: "Task light", category: "Workspace", price: 1899, detail: "Adjustable · Warm LED", icon: "light" },
  { id: "P-106", name: "Serving bowl", category: "Home", price: 1199, detail: "Stoneware · Handmade", icon: "bowl" },
];

const productIcons = {
  backpack: Package,
  bottle: Droplet,
  luggage: BriefcaseBusiness,
  desk: Monitor,
  light: Lightbulb,
  bowl: Utensils,
};

export function ProductCataloguePattern() {
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState("");

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Badge tone="info">Cart · {cartCount}</Badge>
      </div>
      <ProductCatalogue
        products={products}
        getKey={(product) => product.id}
        getName={(product) => product.name}
        getSearchText={(product) => `${product.name} ${product.detail} ${product.category}`}
        getCategory={(product) => product.category}
        label="Shop product catalogue"
        searchPlaceholder="Search by product name or detail…"
        addActionLabel="Add to cart"
        onAddToCart={(product) => {
          setCartCount((count) => count + 1);
          setNotice(`${product.name} added to cart.`);
        }}
        renderProduct={(product) => {
          const ProductIcon = productIcons[product.icon as keyof typeof productIcons];
          return <>
            <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-surface-muted">
              <ProductIcon aria-hidden="true" className="size-10 text-foreground-tertiary" />
            </div>
            <div className="mt-3 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-xs font-semibold">{product.name}</h3>
                <p className="mt-1 text-[11px] text-foreground-secondary">{product.detail}</p>
              </div>
              <Badge>{product.category}</Badge>
            </div>
            <p className="mt-3 text-sm font-semibold tabular-nums">₹{product.price.toLocaleString("en-IN")}</p>
          </>;
        }}
      />
      {notice && <p role="status" className="text-[11px] text-foreground-secondary">{notice}</p>}
    </div>
  );
}
