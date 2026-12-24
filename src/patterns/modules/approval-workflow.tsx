import { useState } from "react";
import { ApprovalWorkflowCard } from "../shared/ReusablePatterns";

type Decision = "approve" | "reject";

type PurchaseRequest = {
  id: string;
  requester: string;
  submitted: string;
  amount: string;
  department: string;
};

const request: PurchaseRequest = {
  id: "PR-1048",
  requester: "Maya Sharma",
  submitted: "23 Dec 2026",
  amount: "₹48,500",
  department: "Operations",
};

export function ApprovalWorkflow() {
  const [status, setStatus] = useState<"Pending review" | "Approved" | "Rejected">("Pending review");
  const isPending = status === "Pending review";

  return (
    <ApprovalWorkflowCard<PurchaseRequest, Decision>
      request={request}
      title={`Purchase request · ${request.id}`}
      status={status}
      statusTone={status === "Approved" ? "success" : status === "Rejected" ? "danger" : "warning"}
      summary={<p>Submitted by {request.requester} · {request.submitted}</p>}
      details={
        <dl className="grid grid-cols-2 gap-3">
          <div><dt className="text-sm text-foreground-secondary">Requested amount</dt><dd className="mt-1 text-lg font-semibold">{request.amount}</dd></div>
          <div><dt className="text-sm text-foreground-secondary">Department</dt><dd className="mt-1 text-sm font-medium">{request.department}</dd></div>
        </dl>
      }
      decisions={[
        { id: "approve", label: "Approve request", disabled: !isPending },
        { id: "reject", label: "Reject", tone: "danger", disabled: !isPending },
      ]}
      onDecision={(_, decision) => {
        if (!isPending) return;
        setStatus(decision === "approve" ? "Approved" : "Rejected");
      }}
    />
  );
}
