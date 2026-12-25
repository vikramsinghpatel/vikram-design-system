import { useEffect, useState } from "react";
import { LayoutDashboard, ShoppingBag, Users, Settings } from "lucide-react";
import { ApplicationShell, PageLayout } from "../components/ui";

const destinations = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "customers", label: "Customers", icon: Users },
  { id: "settings", label: "Settings", icon: Settings },
];
const metrics = [
  { label: "Revenue", value: "₹8,42,500", change: "+12.8%" },
  { label: "Orders", value: "1,284", change: "+8.2%" },
  { label: "Customers", value: "846", change: "+5.4%" },
];
const activity = [
  { id: "ORD-2048", title: "New order received", time: "10 minutes ago" },
  { id: "ORD-2047", title: "Payment completed", time: "32 minutes ago" },
  { id: "CUS-0846", title: "Customer added", time: "1 hour ago" },
];

/** Frontend-only example. Replace sample data and navigation with product routes. */
export function DashboardTemplate() {
  const [section, setSection] = useState("overview");
  const [variant, setVariant] = useState<"sidebar" | "topbar">("sidebar");
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if (destinations.some((item) => item.id === id)) setSection(id);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const current = destinations.find((item) => item.id === section) ?? destinations[0];
  return (
    <ApplicationShell
      brand={<span className="font-semibold">Workspace</span>}
      variant={variant}
      navigation={[{ items: destinations.map(({ id, label, icon: Icon }) => ({
        id, label, href: "#" + id, current: section === id, icon: <Icon size={18} />,
      })) }]}
      headerActions={<button type="button" onClick={() => setVariant(variant === "sidebar" ? "topbar" : "sidebar")}
        className="rounded-full border border-border px-3 py-2 text-xs font-medium focus-visible:outline-2 focus-visible:outline-focus">
        {variant === "sidebar" ? "Top navigation" : "Side navigation"}
      </button>}
    >
      <PageLayout title={current.label} description={section === "overview" ? "Workspace performance at a glance." : "Workspace " + current.label.toLowerCase()} width="wide">
        {section === "overview" ? <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {metrics.map((metric) => <section key={metric.label} className="rounded-xl border border-border bg-surface p-4">
              <h2 className="text-sm text-foreground-secondary">{metric.label}</h2>
              <p className="mt-2 text-2xl font-semibold tabular-nums">{metric.value}</p>
              <p className="mt-1 text-xs text-success">{metric.change} vs last month</p>
            </section>)}
          </div>
          <section className="rounded-xl border border-border bg-surface p-4">
            <h2 className="font-semibold">Recent activity</h2>
            <ul className="mt-3 divide-y divide-border">
              {activity.map((item) => <li key={item.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                <span>{item.title} · {item.id}</span><span className="text-foreground-secondary">{item.time}</span>
              </li>)}
            </ul>
          </section>
        </div> : <section className="rounded-xl border border-border bg-surface p-5">
          <h2 className="font-semibold">{current.label}</h2>
          <p className="mt-2 text-sm text-foreground-secondary">Connect this section to your product data and workflows.</p>
        </section>}
      </PageLayout>
    </ApplicationShell>
  );
}
