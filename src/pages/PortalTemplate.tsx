import { useEffect, useState } from "react";
import { Search, ShoppingBag, UserRound, ArrowRight } from "lucide-react";
import { ApplicationShell, PageLayout } from "../components/ui";

const items = [
  { id: "1", title: "Account services", description: "Manage your account and preferences." },
  { id: "2", title: "Applications", description: "Start or review an application." },
  { id: "3", title: "Documents", description: "Find your submitted documents." },
];
const sections = ["Home", "Services", "My requests"];

/** Frontend-only portal example. Replace sample services and requests with API data. */
export function PortalTemplate() {
  const [section, setSection] = useState("Home");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [variant, setVariant] = useState<"topbar" | "sidebar">("topbar");
  useEffect(() => {
    const sync = () => {
      const match = /^#portal-([0-2])$/.exec(window.location.hash);
      if (match) { setSection(sections[Number(match[1])]); setActive(null); setQuery(""); }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const visible = items.filter(item => (item.title + " " + item.description).toLowerCase().includes(query.toLowerCase()));
  const navigate = (name: string) => { setSection(name); setActive(null); setQuery(""); };
  return <ApplicationShell brand={<span className="font-semibold">Service portal</span>} variant={variant}
    navigation={[{ items: sections.map((name, i) => ({ id: name, label: name, href: "#portal-" + i, current: section === name, icon: <UserRound size={18} /> })) }]}
    headerActions={<button type="button" className="rounded-full border border-border px-3 py-2 text-sm" onClick={() => setVariant(variant === "topbar" ? "sidebar" : "topbar")}>Switch navigation</button>}>
    <div onClick={(event) => {
      const link = (event.target as HTMLElement).closest("a");
      if (link?.getAttribute("href")?.startsWith("#portal-")) {
        event.preventDefault();
        navigate(sections[Number(link.getAttribute("href")?.replace("#portal-", ""))] ?? "Home");
      }
    }}>
      <PageLayout title={section} description="Access services and track your requests." width="wide">
        {section === "My requests" ? <section className="rounded-xl border border-border bg-surface p-5">
          <h2 className="font-semibold">Request history</h2>
          {submitted ? <p role="status" className="mt-3 text-sm">Request submitted in this preview.</p> : <p className="mt-3 text-sm text-foreground-secondary">No requests yet.</p>}
        </section> : <div className="space-y-5">
          <label className="flex items-center gap-3 rounded-full border border-border bg-surface px-4 py-3">
            <Search size={18} aria-hidden="true" /><span className="sr-only">Search services</span>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search services" className="w-full bg-transparent outline-none focus-visible:outline-2 focus-visible:outline-focus" />
          </label>
          {active ? <section className="rounded-xl border border-border bg-surface p-5">
            <button type="button" onClick={() => setActive(null)} className="text-sm text-primary">Back to services</button>
            <h2 className="mt-3 text-xl font-semibold">{active}</h2>
            <p className="mt-2 text-sm text-foreground-secondary">Add this service to your request.</p>
            <button type="button" className="mt-4 rounded-full bg-primary px-5 py-2 text-primary-foreground" onClick={() => { setSelected(prev => prev.includes(active) ? prev : [...prev, active]); setActive(null); }}>Add to request</button>
          </section> : <>
            <h2 className="text-lg font-semibold">Available services</h2>
            {visible.length === 0 && <p role="status" className="text-sm text-foreground-secondary">No matching services.</p>}
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visible.map(item => <button type="button" key={item.id} onClick={() => setActive(item.title)} className="rounded-xl border border-border bg-surface p-5 text-left hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-focus">
                <span className="flex items-center justify-between gap-2 font-semibold">{item.title}<ArrowRight size={18} aria-hidden="true" /></span>
                <span className="mt-2 block text-sm text-foreground-secondary">{item.description}</span>
              </button>)}
            </div>
          </>}
          {selected.length > 0 && <section className="rounded-xl border border-border bg-surface p-5">
            <h2 className="flex items-center gap-2 font-semibold"><ShoppingBag size={18} /> Request draft</h2>
            <ul className="mt-3 space-y-2">{selected.map(name => <li key={name} className="flex justify-between gap-3 text-sm"><span>{name}</span><button type="button" onClick={() => setSelected(prev => prev.filter(x => x !== name))} className="text-primary">Remove<span className="sr-only"> {name}</span></button></li>)}</ul>
            <button type="button" className="mt-4 rounded-full bg-primary px-5 py-2 text-primary-foreground" onClick={() => { setSubmitted(true); setSelected([]); window.location.hash = "portal-2"; navigate("My requests"); }}>Submit request</button>
          </section>}
        </div>}
      </PageLayout>
    </div>
  </ApplicationShell>;
}
