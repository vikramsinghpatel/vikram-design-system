import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Button, Card, Input, Select } from "../../components/ui";
import { MultiStepForm } from "../shared/ReusablePatterns";

export function CheckoutFlow() {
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

  if (confirmed) {
    return (
      <div className="rounded-lg border border-success/30 bg-surface-muted p-5 text-center" role="status">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-8 text-success" />
        <h3 className="mt-2 text-sm font-semibold">Order preview confirmed</h3>
        <p className="mt-1 text-xs text-foreground-secondary">This demo has completed the checkout flow. No payment was processed.</p>
        <Button className="mt-4" size="sm" variant="outline" onClick={() => {
          setFullName("");
          setEmail("");
          setAddress("");
          setDelivery("standard");
          setPayment("card");
          setErrors({});
          setConfirmed(false);
        }}>Start another checkout</Button>
      </div>
    );
  }

  return (
    <MultiStepForm
      steps={[
        {
          id: "delivery",
          title: "Delivery details",
          description: "Where should we send your order?",
          content: (
            <div className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <Input label="Recipient name" value={fullName} error={errors.fullName} autoComplete="name" onChange={(event) => {
                  setFullName(event.target.value);
                  setErrors((current) => ({ ...current, fullName: "" }));
                }} />
                <Input label="Email address" type="email" value={email} error={errors.email} autoComplete="email" onChange={(event) => {
                  setEmail(event.target.value);
                  setErrors((current) => ({ ...current, email: "" }));
                }} />
              </div>
              <Input label="Delivery address" value={address} error={errors.address} autoComplete="street-address" onChange={(event) => {
                setAddress(event.target.value);
                setErrors((current) => ({ ...current, address: "" }));
              }} />
              <Select label="Delivery speed" value={delivery} onChange={(event) => setDelivery(event.target.value)} options={[
                { label: "Standard · Free", value: "standard" },
                { label: "Express · ₹99", value: "express" },
              ]} />
            </div>
          ),
        },
        {
          id: "payment",
          title: "Payment method",
          description: "Choose how you would like to pay. This is a demonstration only.",
          content: (
            <div className="space-y-3">
              <Select label="Payment option" value={payment} onChange={(event) => setPayment(event.target.value)} options={[
                { label: "Credit or debit card ·•••• 4242", value: "card" },
                { label: "UPI", value: "upi" },
                { label: "Cash on delivery", value: "cod" },
              ]} />
              <Card variant="subtle">
                <p className="text-xs font-medium">Delivery summary</p>
                <p className="mt-1 text-xs text-foreground-secondary">{fullName} · {address}</p>
                <p className="mt-1 text-xs text-foreground-secondary">{email}</p>
              </Card>
            </div>
          ),
        },
        {
          id: "review",
          title: "Review your order",
          description: "Check the details before confirming this demo order.",
          content: (
            <Card variant="subtle">
              <p className="text-xs font-semibold">Delivery</p>
              <p className="mt-2 text-xs">{fullName}</p>
              <p className="text-xs text-foreground-secondary">{email}</p>
              <p className="text-xs text-foreground-secondary">{address}</p>
              <p className="mt-1 text-xs text-foreground-secondary">{delivery === "express" ? "Express delivery" : "Standard delivery"}</p>
              <div className="mt-3 border-t border-border pt-3">
                <p className="text-xs font-semibold">Payment</p>
                <p className="mt-1 text-xs text-foreground-secondary">{payment === "card" ? "Card ending in 4242" : payment === "upi" ? "UPI" : "Cash on delivery"}</p>
              </div>
              <div className="mt-3 space-y-2 border-t border-border pt-3 text-xs">
                <div className="flex justify-between"><span>Subtotal</span><span>₹2,499</span></div>
                <div className="flex justify-between"><span>Delivery</span><span>{deliveryFee ? "₹99" : "Free"}</span></div>
                <div className="flex justify-between border-t border-border pt-2 text-sm font-semibold"><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></div>
              </div>
            </Card>
          ),
        },
      ]}
      validateStep={(step) => step.id !== "delivery" || validateDelivery()}
      validationMessage={Object.values(errors).some(Boolean) ? "Complete the highlighted delivery fields to continue." : undefined}
      onComplete={() => setConfirmed(true)}
      nextLabel="Continue"
      completeLabel="Confirm order preview"
    />
  );
}
