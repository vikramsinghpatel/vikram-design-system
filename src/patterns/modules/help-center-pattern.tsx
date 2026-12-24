import { useState } from "react";
import { Button, Input } from "../../components/ui";

export function HelpCenterPattern() {
  const topics = [{ id: "getting-started", title: "Getting started", icon: "rocket_launch" }, { id: "account-billing", title: "Account & billing", icon: "credit_card" }, { id: "troubleshooting", title: "Troubleshooting", icon: "build" }];
  const articles = [
    { title: "How do I reset my password?", topic: "account-billing", body: "Use the password reset link on the sign-in page. We will send a secure link to your registered email address." },
    { title: "Where can I find invoices?", topic: "account-billing", body: "Open workspace settings and choose Billing and invoices to review your payment history." },
    { title: "How do I invite a teammate?", topic: "getting-started", body: "Open Team settings, choose Invite member and enter the teammate's work email address." },
    { title: "How do I create my first project?", topic: "getting-started", body: "Choose New project from your workspace and follow the setup steps." },
    { title: "Why is my file upload failing?", topic: "troubleshooting", body: "Check the supported file type and size, then retry. If the issue continues, contact support with the error details." },
  ];
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const visible = articles.filter((article) => (topic === "all" || article.topic === topic) && (article.title + " " + article.body).toLowerCase().includes(query.toLowerCase()));
  return <div className="space-y-4">
    <div className="mx-auto max-w-xl text-center"><span aria-hidden="true" className="material-symbols-rounded text-3xl text-primary">support_agent</span><h3 className="mt-2 text-lg font-semibold">How can we help?</h3><p className="mt-1 text-xs text-foreground-secondary">Search answers or browse a topic to find the right guidance.</p></div>
    <Input label="Search help articles" placeholder="Describe what you need help with…" value={query} onChange={(event) => setQuery(event.target.value)} />
    <div className="grid gap-2 sm:grid-cols-3">
      {topics.map((item) => <button type="button" key={item.id} aria-pressed={topic === item.id} onClick={() => setTopic((current) => current === item.id ? "all" : item.id)} className={`rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${topic === item.id ? "border-focus bg-primary/5" : "border-border bg-surface hover:bg-surface-muted"}`}>
        <span aria-hidden="true" className="material-symbols-rounded text-lg text-primary">{item.icon}</span><span className="mt-2 block text-xs font-semibold">{item.title}</span><span className="mt-1 block text-[10px] text-foreground-secondary">{articles.filter((article) => article.topic === item.id).length} articles</span>
      </button>)}
    </div>
    <div className="flex items-center justify-between gap-2"><h4 className="text-xs font-semibold">Helpful articles</h4><Button size="sm" variant="ghost" onClick={() => { setTopic("all"); setQuery(""); }}>Clear filters</Button></div>
    <div className="divide-y divide-border rounded-lg border border-border">
      {visible.map((article) => <details key={article.title} className="group p-3"><summary className="cursor-pointer list-none text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">{article.title}<span aria-hidden="true" className="material-symbols-rounded float-right text-base text-foreground-tertiary group-open:rotate-180">expand_more</span></summary><p className="mt-2 text-xs leading-5 text-foreground-secondary">{article.body}</p></details>)}
      {!visible.length && <p className="p-5 text-center text-xs text-foreground-secondary">No articles match your search.</p>}
    </div>
    <p className="text-[11px] text-foreground-secondary">Can't find an answer? Contact the support team.</p>
  </div>;
}
