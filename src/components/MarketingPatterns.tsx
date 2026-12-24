import { useState, type FormEvent, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import { ArrowRight, Boxes, ChartNoAxesCombined, ChevronDown, Clock3, Layers, LayoutDashboard, Mail, ShieldCheck, Sparkles, Star, Triangle, Users } from "lucide-react";
import { Badge, Button, Card, Input, Textarea } from "./ui";

function Block({ id, title, description, children }: { id: string; title: string; description: string; children: ReactNode }) {
  const { sectionId } = useParams<{ sectionId: string }>();
  if (sectionId !== id) return null;
  return <article className="rounded-xl border border-border bg-surface p-5"><header className="mb-5"><h2 className="text-sm font-semibold">{title}</h2><p className="mt-1 text-xs leading-5 text-foreground-secondary">{description}</p></header>{children}</article>;
}

function HeroSection() {
  return <Block id="marketing-hero" title="Marketing hero" description="A focused value proposition with a single primary action and supporting product proof.">
    <section className="overflow-hidden rounded-xl bg-surface-muted px-5 py-12 text-center sm:px-10"><Badge tone="success">Introducing the new workspace</Badge><h3 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Make space for your best work.</h3><p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-foreground-secondary">A clear, connected workspace that helps your team move from scattered tasks to meaningful progress.</p><div className="mt-6 flex flex-wrap justify-center gap-2"><Button>Start free</Button><Button variant="outline">Explore product</Button></div><p className="mt-5 text-[11px] text-foreground-tertiary">No credit card required · Set up in minutes</p></section>
  </Block>;
}

function LogoCloud() {
  return <Block id="logo-cloud" title="Customer logo cloud" description="A restrained trust section that reinforces credibility without overpowering the message.">
    <section className="py-7"><p className="text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground-tertiary">Trusted by teams building what’s next</p><div className="mt-7 grid grid-cols-2 items-center gap-6 text-center sm:grid-cols-4">{[{name:"northstar",icon:Triangle},{name:"Layers",icon:Layers},{name:"vertex",icon:Boxes},{name:"Sonder",icon:Sparkles}].map(({name,icon:LogoIcon})=><div key={name} className="flex items-center justify-center gap-2 text-base font-semibold tracking-tight text-foreground-secondary"><LogoIcon aria-hidden="true" className="size-5" />{name}</div>)}</div></section>
  </Block>;
}

function FeatureGrid() {
  const features=[{icon:LayoutDashboard,title:"One clear view",body:"Bring priorities, progress and decisions into one workspace."},{icon:Users,title:"Work better together",body:"Keep conversations and work connected as your team grows."},{icon:ChartNoAxesCombined,title:"Useful insights",body:"Understand what is moving without adding more busywork."},{icon:ShieldCheck,title:"Built with care",body:"Keep your team's work secure and organised."}];
  return <Block id="feature-grid" title="Feature grid" description="A flexible feature section with concise benefits and consistent visual rhythm.">
    <section className="grid gap-3 sm:grid-cols-2">{features.map(({icon:FeatureIcon,title,body})=><Card key={title} padding="md"><FeatureIcon aria-hidden="true" className="size-5 text-foreground-secondary" /><h3 className="mt-4 text-sm font-semibold">{title}</h3><p className="mt-2 text-xs leading-5 text-foreground-secondary">{body}</p></Card>)}</section>
  </Block>;
}

function TestimonialSection() {
  return <Block id="testimonial-section" title="Testimonial section" description="A compact customer quote with attribution and contextual proof.">
    <figure className="mx-auto max-w-2xl py-6 text-center"><div className="flex justify-center gap-1 text-warning">{Array.from({length:5},(_,i)=><Star key={i} aria-hidden="true" className="size-4 fill-current" />)}</div><blockquote className="mt-5 text-xl font-medium leading-8 tracking-tight sm:text-2xl">“We replaced a patchwork of tools with one calm workspace. The team knows what matters and what to do next.”</blockquote><figcaption className="mt-6"><p className="text-xs font-semibold">Jordan Lee</p><p className="mt-1 text-[11px] text-foreground-secondary">Head of Operations · Northstar</p></figcaption></figure>
  </Block>;
}

function FaqSection() {
  const faqs=[["Can I try the product before paying?","Yes. Start with the free plan and upgrade when your team needs more."],["Can I invite my entire team?","You can invite teammates and manage access from workspace settings."],["Can I change plans later?","You can change or cancel your plan from the billing area."]];
  return <Block id="faq-section" title="Frequently asked questions" description="A scannable FAQ section for resolving common objections before conversion.">
    <section className="mx-auto max-w-2xl divide-y divide-border border-y border-border">{faqs.map(([question,answer])=><details key={question} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xs font-medium">{question}<ChevronDown aria-hidden="true" className="size-4 shrink-0 text-foreground-tertiary transition-transform group-open:rotate-180" /></summary><p className="mt-3 max-w-xl text-xs leading-5 text-foreground-secondary">{answer}</p></details>)}</section>
  </Block>;
}

function CtaBand() {
  return <Block id="cta-band" title="Call-to-action band" description="A clear closing action with one primary route and a low-pressure secondary option.">
    <section className="flex flex-col gap-5 rounded-xl bg-foreground px-6 py-8 text-background sm:flex-row sm:items-center sm:justify-between"><div className="max-w-lg"><h3 className="text-xl font-semibold tracking-tight">Ready to make work feel simpler?</h3><p className="mt-2 text-xs leading-5 text-background/70">Bring your team into one focused workspace. Start free and find your rhythm.</p></div><div className="flex shrink-0 flex-wrap gap-2"><Button className="bg-background text-foreground hover:bg-background/90">Get started</Button><Button variant="ghost" className="text-background hover:bg-background/10">Talk to sales</Button></div></section>
  </Block>;
}

function ContactForm() {
  const [sent,setSent]=useState(false);
  const submit=(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();setSent(true);};
  return <Block id="contact-form" title="Contact form" description="A concise lead form with clear field hierarchy, helper text and submission feedback.">
    <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-[0.8fr_1.2fr]"><div><h3 className="text-lg font-semibold tracking-tight">Let's talk about your project.</h3><p className="mt-2 text-xs leading-5 text-foreground-secondary">Tell us what you're working on and we'll get back to you shortly.</p><div className="mt-5 space-y-3 text-xs text-foreground-secondary"><p className="flex items-center gap-2"><Mail aria-hidden="true" className="size-4" /> hello@example.com</p><p className="flex items-center gap-2"><Clock3 aria-hidden="true" className="size-4" /> Replies within one business day</p></div></div><form onSubmit={submit} className="space-y-3">{sent?<div role="status" className="rounded-lg border border-success/20 bg-success/5 p-4"><p className="text-sm font-semibold text-success">Message received</p><p className="mt-1 text-xs text-foreground-secondary">This is a preview. Connect a form handler to deliver messages.</p><Button size="sm" variant="outline" className="mt-3" onClick={()=>setSent(false)}>Send another</Button></div>:<><Input label="Your name" placeholder="Full name" required/><Input label="Work email" type="email" placeholder="you@company.com" required/><Textarea label="How can we help?" placeholder="Tell us a little about your project…" rows={4} required/><Button type="submit" className="w-full">Send message <ArrowRight aria-hidden="true" className="size-4" /></Button></>}</form></div>
  </Block>;
}

function MultiColumnFooter() {
  const columns=[{title:"Product",links:["Features","Integrations","Pricing","Changelog"]},{title:"Resources",links:["Documentation","Guides","Customer stories","Support"]},{title:"Company",links:["About","Careers","Contact","Press"]}];
  return <Block id="multi-column-footer" title="Multi-column footer" description="A structured footer with clear navigation groups, product identity and legal links.">
    <footer className="border-t border-border pt-7"><div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]"><div><div className="flex items-center gap-2 text-sm font-semibold"><Boxes aria-hidden="true" className="size-4" /> Northstar</div><p className="mt-3 max-w-xs text-xs leading-5 text-foreground-secondary">A more considered workspace for teams doing meaningful work.</p></div>{columns.map((column)=><div key={column.title}><h3 className="text-xs font-semibold">{column.title}</h3><ul className="mt-3 space-y-2.5">{column.links.map((link)=><li key={link}><a href="#top" className="text-xs text-foreground-secondary hover:text-foreground">{link}</a></li>)}</ul></div>)}</div><div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-border pt-4 text-[10px] text-foreground-tertiary"><span>© 2026 Northstar, Inc.</span><div className="flex gap-4"><a href="#privacy">Privacy</a><a href="#terms">Terms</a><a href="#status">Status</a></div></div></footer>
  </Block>;
}

export function MarketingPatterns() {
  return <div className="space-y-4"><HeroSection/><LogoCloud/><FeatureGrid/><TestimonialSection/><FaqSection/><CtaBand/><ContactForm/><MultiColumnFooter/></div>;
}
