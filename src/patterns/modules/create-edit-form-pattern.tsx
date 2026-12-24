import { useRef, useState, type FormEvent } from "react";
import { Button, Checkbox, Input, Select } from "../../components/ui";

export function CreateEditFormPattern() {
  const summaryRef = useRef<HTMLDivElement>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("designer");
  const [department, setDepartment] = useState("");
  const [updates, setUpdates] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = "Enter the team member’s full name.";
    if (!email.trim()) next.email = "Enter a work email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email address.";
    if (!department) next.department = "Choose a department.";
    setErrors(next);
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");
    const next = validate();
    if (Object.keys(next).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus(`Profile ${isEditing ? "updated" : "created"} for ${fullName.trim()}.`);
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setRole("designer");
    setDepartment("");
    setUpdates(false);
    setIsEditing(false);
    setErrors({});
    setStatus("Form reset. No changes were saved.");
  };

  const updateField = (field: string) => {
    if (errors[field]) setErrors((current) => ({ ...current, [field]: "" }));
    setStatus("");
  };

  return <div className="space-y-4">
    <form noValidate onSubmit={handleSubmit} className="space-y-5">
      {Object.keys(errors).some((key) => errors[key]) && <div ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby="profile-form-errors" className="rounded-lg border border-danger/30 bg-danger/5 p-3 outline-none focus-visible:ring-2 focus-visible:ring-focus">
        <h4 id="profile-form-errors" className="text-xs font-semibold text-danger">Review the highlighted fields</h4>
        <ul className="mt-2 list-inside list-disc space-y-1 text-xs text-foreground-secondary">
          {errors.fullName && <li><a className="underline underline-offset-2" href="#profile-full-name">Full name: {errors.fullName}</a></li>}
          {errors.email && <li><a className="underline underline-offset-2" href="#profile-email">Work email: {errors.email}</a></li>}
          {errors.department && <li><a className="underline underline-offset-2" href="#profile-department">Department: {errors.department}</a></li>}
        </ul>
      </div>}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] text-foreground-secondary">{isEditing ? "Editing an existing team member." : "Create a new team member profile."}</p>
        <Button type="button" size="sm" variant="outline" onClick={() => {
          if (isEditing) resetForm();
          else {
            setFullName("Aditi Sharma");
            setEmail("aditi@example.com");
            setRole("engineer");
            setDepartment("engineering");
            setUpdates(true);
            setErrors({});
            setStatus("");
            setIsEditing(true);
          }
        }}>{isEditing ? "Switch to create mode" : "Load existing profile"}</Button>
      </div>
      <section aria-labelledby="profile-details-heading" className="space-y-3">
        <div><h4 id="profile-details-heading" className="text-xs font-semibold">Personal details</h4><p className="mt-1 text-[11px] text-foreground-secondary">Basic information used in the team directory.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input id="profile-full-name" label="Full name" placeholder="e.g. Aditi Sharma" value={fullName} error={errors.fullName} autoComplete="name" onChange={(event) => { setFullName(event.target.value); updateField("fullName"); }} />
          <Input id="profile-email" label="Work email" type="email" placeholder="name@company.com" value={email} error={errors.email} autoComplete="email" onChange={(event) => { setEmail(event.target.value); updateField("email"); }} />
        </div>
      </section>
      <section aria-labelledby="profile-work-heading" className="space-y-3 border-t border-border pt-4">
        <div><h4 id="profile-work-heading" className="text-xs font-semibold">Work details</h4><p className="mt-1 text-[11px] text-foreground-secondary">Set the team member’s role and department.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Select label="Primary role" value={role} onChange={(event) => setRole(event.target.value)} options={[{label:"Product designer",value:"designer"},{label:"Frontend engineer",value:"engineer"},{label:"Product manager",value:"manager"}]} />
          <Select id="profile-department" label="Department" value={department} error={errors.department} onChange={(event) => { setDepartment(event.target.value); updateField("department"); }} options={[{label:"Choose department",value:""},{label:"Design",value:"design"},{label:"Engineering",value:"engineering"},{label:"Product",value:"product"},{label:"Operations",value:"operations"}]} />
        </div>
      </section>
      <section className="border-t border-border pt-4">
        <Checkbox label="Send product and company updates" checked={updates} onChange={(event) => setUpdates(event.currentTarget.checked)} description="Optional. The team member can change this preference later." />
      </section>
      <div className="flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] text-foreground-secondary">Fields without an optional label are required.</p>
        <div className="flex justify-end gap-2"><Button type="button" size="sm" variant="outline" onClick={resetForm}>Cancel</Button><Button type="submit" size="sm">{isEditing ? "Save changes" : "Create profile"}</Button></div>
      </div>
      {status && <p role="status" className="rounded-lg border border-success/30 bg-surface-muted p-3 text-xs text-foreground">{status}</p>}
    </form>
  </div>;
}
