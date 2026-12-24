
"use client";

import { CheckCircle2, XCircle } from "lucide-react";

export default function ApprovalActionModal({
  status,
  onApprove,
  onReject,
}) {
  if (status !== "pending") {
    return null;
  }

  return (
    <>
      <button
        type="button"
        className="pending-approval-action pending-approval-approve"
        onClick={onApprove}
      >
        <CheckCircle2 size={14} />
        Approve
      </button>

      <button
        type="button"
        className="pending-approval-action pending-approval-reject"
        onClick={onReject}
      >
        <XCircle size={14} />
        Reject
      </button>
    </>
  );
}
