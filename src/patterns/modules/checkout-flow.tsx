import { useState } from "react";
import { Button, Card, Input, Progress, Select } from "../../components/ui";

export function CheckoutFlow() {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [delivery, setDelivery] = useState("standard");
  const [payment, setPayment] = useState("card");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);

  const deliveryFee = delivery === "express" ? 99 : 0;
  const total = 2499 + deliveryFee;
  const validateDelivery = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = "Enter the recipient name.";
    if (!email.trim()) next.email = "Enter an email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email address.";
    if (!address.trim()) next.address = "Enter a delivery address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const continueToPayment = () => {
    if (validateDelivery()) setStep(2);
  };

  if (confirmed) return <div className="rounded-lg border border-success/30 bg-surface-muted p-5 text-center" role="status">
    <span aria-hidden="true" className="material-symbols-rounded text-3xl text-success">check_circle</span>
    <h3 className="mt-2 text-sm font-semibold">Order preview confirmed</h3>
    <p className="mt-1 text-xs text-foreground-secondary">This demo has completed the checkout flow. No payment was processed.</p>
    <Button className="mt-4" size="sm" variant="outline" onClick={() => { setConfirmed(false); setStep(1); }}>Start another checkout</Button>
  </div>;

  const steps = ["Delivery", "Payment", "Review"];
  return <div className="space-y-4">
    <nav aria-label="Checkout steps">
      <ol className="grid grid-cols-3 gap-2">
        {steps.map((label, index) => {
          const number = index + 1;
          const complete = number < step;
          const current = number === step;
          return <li key={label}>
            <button type="button" disabled={number > step} aria-current={current ? "step" : undefined} onClick={() => { if (complete) setStep(number); }} className="flex w-full items-center gap-2 rounded-md text-left disabled:cursor-default">
              <span className={"flex size-7 shrink-0 items-center justify-center rounded-full text-xs " + (current || complete ? "bg-primary text-on-primary" : "bg-surface-muted text-foreground-secondary")}>{complete ? "✓" : number}</span>
              <span className={"text-xs " + (current ? "font-semibold text-foreground" : "text-foreground-secondary")}>{label}</span>
            </button>
          </li>;
        })}
      </ol>
    </nav>
    <Progress value={step / 3 * 100} label="Checkout progress" showValue={false} />
    {step === 1 && <section aria-labelledby="checkout-delivery-heading" className="space-y-3">
      <div><h3 id="checkout-delivery-heading" className="text-xs font-semibold">Delivery details</h3><p className="mt-1 text-[11px] text-foreground-secondary">Where should we send your order?</p></div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Input label="Recipient name" value={fullName} error={errors.fullName} autoComplete="name" onChange={(event) => { setFullName(event.target.value); setErrors((current) => ({ ...current, fullName: "" })); }} />
        <Input label="Email address" type="email" value={email} error={errors.email} autoComplete="email" onChange={(event) => { setEmail(event.target.value); setErrors((current) => ({ ...current, email: "" })); }} />
      </div>
      <Input label="Delivery address" value={address} error={errors.address} autoComplete="street-address" onChange={(event) => { setAddress(event.target.value); setErrors((current) => ({ ...current, address: "" })); }} />
      <Select label="Delivery speed" value={delivery} onChange={(event) => setDelivery(event.target.value)} options={[{label:"Standard · Free",value:"standard"},{label:"Express · ₹99",value:"express"}]} />
      {Object.values(errors).some(Boolean) && <p role="alert" className="text-xs text-danger">Complete the highlighted delivery fields to continue.</p>}
      <div className="flex justify-end"><Button size="sm" onClick={continueToPayment}>Continue to payment</Button></div>
    </section>}
    {step === 2 && <section aria-labelledby="checkout-payment-heading" className="space-y-3">
      <div><h3 id="checkout-payment-heading" className="text-xs font-semibold">Payment method</h3><p className="mt-1 text-[11px] text-foreground-secondary">Choose how you would like to pay. This is a demonstration only.</p></div>
      <Select label="Payment option" value={payment} onChange={(event) => setPayment(event.target.value)} options={[{label:"Credit or debit card ·•••• 4242",value:"card"},{label:"UPI",value:"upi"},{label:"Cash on delivery",value:"cod"}]} />
      <Card variant="subtle"><p className="text-xs font-medium">Delivery summary</p><p className="mt-1 text-xs text-foreground-secondary">{fullName} · {address}</p><p className="mt-1 text-xs text-foreground-secondary">{email}</p></Card>
      <div className="flex justify-between gap-2"><Button size="sm" variant="outline" onClick={() => setStep(1)}>Back</Button><Button size="sm" onClick={() => setStep(3)}>Review order</Button></div>
    </section>}
    {step === 3 && <section aria-labelledby="checkout-review-heading" className="space-y-3">
      <div><h3 id="checkout-review-heading" className="text-xs font-semibold">Review your order</h3><p className="mt-1 text-[11px] text-foreground-secondary">Check the details before confirming this demo order.</p></div>
      <Card variant="subtle">
        <div className="flex items-center justify-between"><p className="text-xs font-semibold">Delivery</p><Button size="sm" variant="ghost" onClick={() => setStep(1)}>Edit</Button></div>
        <p className="text-xs">{fullName}</p><p className="text-xs text-foreground-secondary">{email}</p><p className="text-xs text-foreground-secondary">{address}</p><p className="mt-1 text-xs text-foreground-secondary">{delivery === "express" ? "Express delivery" : "Standard delivery"}</p>
        <div className="mt-3 flex items-center justify-between border-t border-border pt-3"><p className="text-xs font-semibold">Payment</p><Button size="sm" variant="ghost" onClick={() => setStep(2)}>Edit</Button></div>
        <p className="text-xs text-foreground-secondary">{payment === "card" ? "Card ending in 4242" : payment === "upi" ? "UPI" : "Cash on delivery"}</p>
        <div className="mt-3 space-y-2 border-t border-border pt-3 text-xs"><div className="flex justify-between"><span>Subtotal</span><span>₹2,499</span></div><div className="flex justify-between"><span>Delivery</span><span>{deliveryFee ? "₹99" : "Free"}</span></div><div className="flex justify-between border-t border-border pt-2 text-sm font-semibold"><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></div></div>
      </Card>
      <div className="flex justify-between gap-2"><Button size="sm" variant="outline" onClick={() => setStep(2)}>Back</Button><Button size="sm" onClick={() => setConfirmed(true)}>Confirm order preview</Button></div>
    </section>}
  </div>;
}
