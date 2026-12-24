import { useState, type FormEvent, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import { ArrowRight, Boxes, ChartNoAxesCombined, Check, ChevronDown, Clock3, Cloud, Code2, Database, FileText, Layers, LayoutDashboard, Mail, MessageSquare, Monitor, ShieldCheck, Sparkles, Star, Triangle, Users, Video } from "lucide-react";
import { Badge, Button, Card, Input, Textarea } from "./ui";

function Block({ id, title, description, children }: { id: string; title: string; description: string; children: ReactNode }) {
  const { sectionId, patternId } = useParams<{ sectionId?: string; patternId?: string }>();
  if ((patternId ?? sectionId) !== id) return null;
  return <article className="rounded-xl border border-border bg-surface p-5"><header className="mb-5"><h2 className="text-sm font-semibold">{title}</h2><p className="mt-1 text-xs leading-5 text-foreground-secondary">{description}</p></header>{children}</article>;
}

function HeroSection() {
  return <Block id="marketing-hero" title="Marketing hero" description="A focused value proposition with a single primary action and supporting product proof.">
    <section className="overflow-hidden rounded-xl bg-surface-muted px-5 py-12 text-center sm:px-10"><Badge tone="success">Introducing the new workspace</Badge><h3 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Make space for your best work.</h3><p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-foreground-secondary">A clear, connected workspace that helps your team move from scattered tasks to meaningful progress.</p><div className="mt-6 flex flex-wrap justify-center gap-2"><Button>Start free</Button><Button variant="outline">Explore product</Button></div><p className="mt-5 text-xs text-foreground-tertiary">No credit card required · Set up in minutes</p></section>
  </Block>;
}

function ProductHeroSplit() {
  return <Block id="product-hero-split" title="Product hero · split" description="A product-led landing hero pairing a clear promise with a believable interface preview.">
    <section className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-[#f8fafd] p-6 text-[#202124] sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="max-w-xl py-4"><Badge tone="info">A calmer way to work</Badge><h3 className="mt-5 text-4xl font-medium leading-[1.08] tracking-[-0.04em] sm:text-5xl">Bring your work together. Move forward faster.</h3><p className="mt-5 max-w-md text-base leading-7 text-[#5f6368]">Give every project, conversation and decision a connected place to live.</p><div className="mt-7 flex flex-wrap gap-3"><Button>Get started <ArrowRight className="size-4" /></Button><Button variant="outline">Explore the platform</Button></div><p className="mt-5 text-xs text-[#5f6368]">Flexible plans · Works across devices</p></div>
      <div className="rounded-[1.5rem] border border-[#dadce0] bg-white p-3 shadow-[0_18px_60px_rgba(60,64,67,0.14)] sm:p-5"><div className="flex items-center justify-between border-b border-[#e8eaed] pb-3"><div className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-[#1a73e8]" /><span className="text-xs font-medium">Workspace overview</span></div><span className="text-[11px] text-[#5f6368]">Today</span></div><div className="grid grid-cols-[76px_1fr] gap-3 pt-4"><div className="space-y-3 border-r border-[#e8eaed] pr-2">{["Overview","Projects","Reports","Settings"].map((x,i)=><div key={x} className={`rounded-lg px-2 py-2 text-[10px] ${i===0?"bg-[#e8f0fe] font-semibold text-[#174ea6]":"text-[#5f6368]"}`}>{x}</div>)}</div><div><p className="text-sm font-medium">Good morning, Alex</p><p className="mt-1 text-[10px] text-[#5f6368]">Here’s what’s happening across your team.</p><div className="mt-4 grid grid-cols-2 gap-2">{[["Projects","24"],["Completed","18"],["In review","04"],["Team","12"]].map(([k,v])=><div key={k} className="rounded-xl bg-[#f8fafd] p-3"><p className="text-[10px] text-[#5f6368]">{k}</p><p className="mt-1 text-xl font-medium">{v}</p></div>)}</div><div className="mt-3 rounded-xl border border-[#e8eaed] p-3"><div className="flex items-center justify-between"><span className="text-[10px] font-medium">Weekly activity</span><span className="text-[10px] text-[#188038]">+12.8%</span></div><div className="mt-4 flex h-14 items-end gap-1.5">{[30,48,38,68,52,82,62,95,72,88,60,100].map((h,i)=><span key={i} className="flex-1 rounded-t-sm bg-[#a8c7fa]" style={{height:`${h}%`}} />)}</div></div></div></div></div>
    </section>
  </Block>;
}

function EcosystemGrid() {
  const apps=[{icon:Mail,name:"Mail",desc:"Keep communication moving.",color:"bg-[#fce8e6] text-[#c5221f]"},{icon:Video,name:"Meet",desc:"Bring people together.",color:"bg-[#e6f4ea] text-[#188038]"},{icon:MessageSquare,name:"Chat",desc:"Make teamwork feel natural.",color:"bg-[#e8f0fe] text-[#1967d2]"},{icon:FileText,name:"Docs",desc:"Turn ideas into shared work.",color:"bg-[#e8f0fe] text-[#1967d2]"},{icon:Cloud,name:"Drive",desc:"Keep everything in reach.",color:"bg-[#fef7e0] text-[#b06000]"},{icon:ChartNoAxesCombined,name:"Analytics",desc:"Understand what happens next.",color:"bg-[#f3e8fd] text-[#8430ce]"}];
  return <Block id="ecosystem-grid" title="Product ecosystem" description="Show how individual products work better together as one connected platform.">
    <section className="rounded-[2rem] bg-[#f8fafd] px-5 py-9 text-[#202124] sm:px-8"><div className="mx-auto max-w-2xl text-center"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5f6368]">One connected ecosystem</p><h3 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">Everything works better, together.</h3><p className="mt-3 text-sm leading-6 text-[#5f6368]">Bring the tools your team relies on into one connected experience.</p></div><div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{apps.map(({icon:AppIcon,name,desc,color})=><div key={name} className="rounded-2xl border border-[#e8eaed] bg-white p-5 transition-shadow hover:shadow-md"><span className={`flex size-11 items-center justify-center rounded-2xl ${color}`}><AppIcon className="size-5" /></span><h4 className="mt-4 text-base font-medium">{name}</h4><p className="mt-1 text-sm text-[#5f6368]">{desc}</p><a href="#product" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#1a73e8]">Explore <ArrowRight className="size-4" /></a></div>)}</div></section>
  </Block>;
}

function FeatureStory() {
  return <Block id="feature-story" title="Feature story" description="A narrative feature section that explains one meaningful capability with a contextual product preview.">
    <section className="grid items-center gap-8 rounded-[2rem] bg-[#f1f3f4] p-6 text-[#202124] sm:p-9 lg:grid-cols-2"><div className="order-2 lg:order-1"><div className="rounded-2xl border border-[#dadce0] bg-white p-5 shadow-sm"><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-[#e8f0fe] text-[#1967d2]"><Sparkles className="size-5" /></span><div><p className="text-sm font-medium">Project summary</p><p className="text-xs text-[#5f6368]">Generated from your workspace</p></div></div><div className="mt-5 space-y-3">{["Key decisions from this week","Three priorities need attention","Next review is scheduled for Thursday"].map((line)=><div key={line} className="flex gap-3 rounded-xl bg-[#f8fafd] p-3"><span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#e6f4ea] text-[#188038]"><Check className="size-3" /></span><p className="text-xs leading-5 text-[#3c4043]">{line}</p></div>)}</div><div className="mt-4 flex items-center justify-between border-t border-[#e8eaed] pt-4 text-[10px] text-[#5f6368]"><span>Updated just now</span><span>View source</span></div></div></div><div className="order-1 lg:order-2"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5f6368]">Less busywork, more progress</p><h3 className="mt-3 text-3xl font-medium leading-tight tracking-tight sm:text-4xl">The right context, right when you need it.</h3><p className="mt-4 text-sm leading-6 text-[#5f6368]">Bring useful information forward, connect it to the work already happening and help people take the next step with confidence.</p><a href="#feature" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#1a73e8]">See how it works <ArrowRight className="size-4" /></a></div></section>
  </Block>;
}

function CapabilityGrid() {
  const capabilities=[{icon:Monitor,title:"Works across devices",body:"A consistent experience on desktop, tablet and mobile."},{icon:Code2,title:"Fits your workflow",body:"Connect the tools and services your team already uses."},{icon:Database,title:"Built to scale",body:"Keep information organised as your work grows."}];
  return <Block id="capability-grid" title="Capability grid" description="Explain platform-wide capabilities with concise, outcome-led cards.">
    <section className="grid gap-4 md:grid-cols-3">{capabilities.map(({icon:CapabilityIcon,title,body})=><div key={title} className="rounded-2xl bg-[#f8fafd] p-6"><CapabilityIcon className="size-6 text-[#1a73e8]" /><h3 className="mt-5 text-base font-medium">{title}</h3><p className="mt-2 text-sm leading-6 text-[#5f6368]">{body}</p></div>)}</section>
  </Block>;
}

function PricingPlans() {
  const plans=[{name:"Starter",price:"Free",description:"For trying the essentials.",features:["Core features","One workspace","Community support"]},{name:"Business",price:"$12",description:"For teams ready to grow.",features:["Everything in Starter","Team collaboration","Priority support"]},{name:"Enterprise",price:"Custom",description:"For complex organisations.",features:["Advanced controls","Dedicated support","Custom integrations"]}];
  return <Block id="pricing-plans" title="Pricing plans" description="Help visitors compare plan fit and understand the next step without hiding important differences.">
    <section className="grid gap-3 lg:grid-cols-3">{plans.map((plan,i)=><div key={plan.name} className={`rounded-2xl border p-6 ${i===1?"border-[#1a73e8] bg-[#f8fafd] shadow-sm":"border-border bg-surface"}`}><p className="text-sm font-medium">{plan.name}</p><p className="mt-4 text-3xl font-medium tracking-tight">{plan.price}{i===1&&<span className="text-sm font-normal text-foreground-secondary"> / user / month</span>}</p><p className="mt-2 text-sm text-foreground-secondary">{plan.description}</p><ul className="mt-6 space-y-3">{plan.features.map(feature=><li key={feature} className="flex items-center gap-2 text-sm"><Check className="size-4 text-[#188038]" />{feature}</li>)}</ul><Button variant={i===1?"primary":"outline"} className="mt-7 w-full">{i===2?"Contact sales":"Choose "+plan.name}</Button></div>)}</section>
  </Block>;
}

function SecurityTrust() {
  const items=["Data encrypted in transit and at rest","Access controls for every team","Clear ownership and audit history"];
  return <Block id="security-trust" title="Security & trust" description="Make trust tangible with concrete safeguards, clear language and links to deeper assurance.">
    <section className="grid items-center gap-6 rounded-[2rem] bg-[#f8fafd] p-6 sm:p-9 md:grid-cols-[1fr_1.1fr]"><div><span className="flex size-12 items-center justify-center rounded-2xl bg-[#e6f4ea] text-[#188038]"><ShieldCheck className="size-6" /></span><h3 className="mt-4 text-3xl font-medium tracking-tight">Your work deserves thoughtful protection.</h3><p className="mt-3 text-sm leading-6 text-[#5f6368]">Security should be built into the experience, not added as an afterthought.</p><a href="#security" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#1a73e8]">Explore security <ArrowRight className="size-4" /></a></div><div className="space-y-2">{items.map(item=><div key={item} className="flex items-center gap-3 rounded-xl border border-[#e8eaed] bg-white p-4 text-sm text-[#3c4043]"><Check className="size-4 shrink-0 text-[#188038]" />{item}</div>)}</div></section>
  </Block>;
}

function LogoCloud() {
  return <Block id="logo-cloud" title="Customer logo cloud" description="A restrained trust section that reinforces credibility without overpowering the message.">
    <section className="py-7"><p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-foreground-tertiary">Trusted by teams building what’s next</p><div className="mt-7 grid grid-cols-2 items-center gap-6 text-center sm:grid-cols-4">{[{name:"northstar",icon:Triangle},{name:"Layers",icon:Layers},{name:"vertex",icon:Boxes},{name:"Sonder",icon:Sparkles}].map(({name,icon:LogoIcon})=><div key={name} className="flex items-center justify-center gap-2 text-base font-semibold tracking-tight text-foreground-secondary"><LogoIcon aria-hidden="true" className="size-5" />{name}</div>)}</div></section>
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
    <figure className="mx-auto max-w-2xl py-6 text-center"><div className="flex justify-center gap-1 text-warning">{Array.from({length:5},(_,i)=><Star key={i} aria-hidden="true" className="size-4 fill-current" />)}</div><blockquote className="mt-5 text-xl font-medium leading-8 tracking-tight sm:text-2xl">“We replaced a patchwork of tools with one calm workspace. The team knows what matters and what to do next.”</blockquote><figcaption className="mt-6"><p className="text-xs font-semibold">Jordan Lee</p><p className="mt-1 text-xs text-foreground-secondary">Head of Operations · Northstar</p></figcaption></figure>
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
    <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-[0.8fr_1.2fr]"><div><h3 className="text-lg font-semibold tracking-tight">Let's talk about your project.</h3><p className="mt-2 text-xs leading-5 text-foreground-secondary">Tell us what you're working on and we'll get back to you shortly.</p><div className="mt-5 space-y-3 text-xs text-foreground-secondary"><p className="flex items-center gap-2"><Mail aria-hidden="true" className="size-4" /> hello@example.com</p><p className="flex items-center gap-2"><Clock3 aria-hidden="true" className="size-4" /> Replies within one business day</p></div></div><form onSubmit={submit} className="space-y-3">{sent?<div role="status" className="rounded-lg border border-success/20 bg-success/5 p-4"><p className="text-sm font-semibold text-success">Preview submitted</p><p className="mt-1 text-xs text-foreground-secondary">No message was sent. Connect a form handler to deliver enquiries.</p><Button size="sm" variant="outline" className="mt-3" onClick={()=>setSent(false)}>Send another</Button></div>:<><Input label="Your name" placeholder="Full name" required/><Input label="Work email" type="email" placeholder="you@company.com" required/><Textarea label="How can we help?" placeholder="Tell us a little about your project…" rows={4} required/><Button type="submit" className="w-full">Send message <ArrowRight aria-hidden="true" className="size-4" /></Button></>}</form></div>
  </Block>;
}

function MultiColumnFooter() {
  const columns=[{title:"Product",links:["Features","Integrations","Pricing","Changelog"]},{title:"Resources",links:["Documentation","Guides","Customer stories","Support"]},{title:"Company",links:["About","Careers","Contact","Press"]}];
  return <Block id="multi-column-footer" title="Multi-column footer" description="A structured footer with clear navigation groups, product identity and legal links.">
    <footer className="border-t border-border pt-7"><div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]"><div><div className="flex items-center gap-2 text-sm font-semibold"><Boxes aria-hidden="true" className="size-4" /> Northstar</div><p className="mt-3 max-w-xs text-xs leading-5 text-foreground-secondary">A more considered workspace for teams doing meaningful work.</p></div>{columns.map((column)=><div key={column.title}><h3 className="text-xs font-semibold">{column.title}</h3><ul className="mt-3 space-y-2.5">{column.links.map((link)=><li key={link}><a href="#top" className="text-xs text-foreground-secondary hover:text-foreground">{link}</a></li>)}</ul></div>)}</div><div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-border pt-4 text-xs text-foreground-tertiary"><span>© 2026 Northstar, Inc.</span><div className="flex gap-4"><a href="#privacy">Privacy</a><a href="#terms">Terms</a><a href="#status">Status</a></div></div></footer>
  </Block>;
}

export function MarketingPatterns() {
  return <div className="space-y-4"><HeroSection/><ProductHeroSplit/><EcosystemGrid/><FeatureStory/><CapabilityGrid/><PricingPlans/><SecurityTrust/><LogoCloud/><FeatureGrid/><TestimonialSection/><FaqSection/><CtaBand/><ContactForm/><MultiColumnFooter/></div>;
}
