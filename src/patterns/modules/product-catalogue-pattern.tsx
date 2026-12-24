import { useState } from "react";
import { Badge, Button, Card, Input, Select } from "../../components/ui";

export function ProductCataloguePattern() {
  const products = [
    { id: "P-101", name: "Everyday backpack", category: "Bags", price: 2499, detail: "Durable canvas · 20L" },
    { id: "P-102", name: "Ceramic bottle", category: "Home", price: 899, detail: "Double-wall · 500 ml" },
    { id: "P-103", name: "Travel pouch", category: "Bags", price: 699, detail: "Water-resistant · Compact" },
    { id: "P-104", name: "Desk organiser", category: "Workspace", price: 1299, detail: "Recycled wood · Modular" },
    { id: "P-105", name: "Task light", category: "Workspace", price: 1899, detail: "Adjustable · Warm LED" },
    { id: "P-106", name: "Serving bowl", category: "Home", price: 1199, detail: "Stoneware · Handmade" },
  ];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState("");
  const visible = products.filter((product) => (category === "all" || product.category === category) && (product.name + " " + product.detail).toLowerCase().includes(query.toLowerCase()));
  return <div className="space-y-4">
    <div className="flex flex-col gap-2 sm:flex-row">
      <div className="min-w-0 flex-1"><Input label="Search products" placeholder="Search by product name or detail…" value={query} onChange={(event) => setQuery(event.target.value)} /></div>
      <div className="sm:w-44"><Select label="Category" value={category} onChange={(event) => setCategory(event.target.value)} options={[{ label: "All categories", value: "all" }, { label: "Bags", value: "Bags" }, { label: "Home", value: "Home" }, { label: "Workspace", value: "Workspace" }]} /></div>
    </div>
    <div className="flex items-center justify-between gap-3"><p className="text-[11px] text-foreground-secondary">{visible.length} of {products.length} products</p><Badge tone="info">Cart · {cartCount}</Badge></div>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map((product) => <Card key={product.id} padding="sm">
        <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-surface-muted"><span aria-hidden="true" className="material-symbols-rounded text-4xl text-foreground-tertiary">{["backpack", "water_bottle", "luggage", "desk", "light", "bowl"][products.indexOf(product)]}</span></div>
        <div className="mt-3 flex items-start justify-between gap-2"><div className="min-w-0"><h3 className="text-xs font-semibold">{product.name}</h3><p className="mt-1 text-[11px] text-foreground-secondary">{product.detail}</p></div><Badge>{product.category}</Badge></div>
        <div className="mt-3 flex items-center justify-between gap-2"><span className="text-sm font-semibold tabular-nums">₹{product.price.toLocaleString("en-IN")}</span><Button size="sm" variant="outline" onClick={() => { setCartCount((count) => count + 1); setNotice(`${product.name} added to cart.`); }}>Add to cart</Button></div>
      </Card>)}
      {!visible.length && <div className="sm:col-span-2 lg:col-span-3"><div className="rounded-lg border border-dashed border-border p-8 text-center"><h3 className="text-sm font-semibold">No products found</h3><p className="mt-1 text-xs text-foreground-secondary">Try another search or choose a different category.</p><Button className="mt-3" size="sm" variant="outline" onClick={() => { setQuery(""); setCategory("all"); }}>Clear filters</Button></div></div>}
    </div>
    {notice && <p role="status" className="text-[11px] text-foreground-secondary">{notice}</p>}
  </div>;
}
