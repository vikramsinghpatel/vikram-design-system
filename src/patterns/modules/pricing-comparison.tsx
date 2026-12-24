import { Check } from "lucide-react";
import { useState } from "react";
import { Button, Card, Switch } from "../../components/ui";

export function PricingComparison() {
  const [annual, setAnnual] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState("");
  const plans = [{name:"Starter",price:annual ? "₹499" : "₹599",features:["Up to 3 team members","Basic analytics","Email support"]},{name:"Growth",price:annual ? "₹1,499" : "₹1,799",features:["Unlimited team members","Advanced analytics","Priority support"]},{name:"Scale",price:annual ? "₹3,999" : "₹4,799",features:["Custom permissions","Dedicated success manager","SLA support"]}];
  return <div className="space-y-4"><div className="flex items-center justify-between"><p className="text-xs text-foreground-secondary">Choose a billing period</p><Switch checked={annual} onChange={setAnnual} label="Annual billing" /></div><div className="grid gap-3 md:grid-cols-3">{plans.map((plan, i) => <Card key={plan.name} variant={i === 1 ? "elevated" : "subtle"}><p className="text-xs font-semibold">{plan.name}</p><p className="mt-3 text-2xl font-semibold">{plan.price}<span className="text-xs font-normal text-foreground-secondary"> /mo</span></p><p className="mt-1 text-[10px] text-foreground-tertiary">per workspace</p><ul className="my-4 space-y-2">{plan.features.map((feature) => <li key={feature} className="flex gap-2 text-[11px] text-foreground-secondary"><Check aria-hidden="true" className="size-4 shrink-0 text-success" />{feature}</li>)}</ul><Button className="w-full" size="sm" variant={i === 1 ? "primary" : "outline"} onClick={() => setSelectedPlan(plan.name)}>Choose {plan.name}</Button></Card>)}</div>{selectedPlan && <p role="status" className="text-xs text-foreground-secondary">{selectedPlan} plan selected. Connect your checkout flow to complete subscription setup.</p>}</div>;
}
