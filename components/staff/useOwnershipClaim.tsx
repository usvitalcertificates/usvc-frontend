"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import { staffJson } from "@/lib/staff-client";
import { TimedActionModal } from "./ui";
import { useConfirmation } from "./useConfirmation";

export interface ClaimableOrder {
  id: string;
  publicNumber: string;
  assignedToMe: boolean;
  assignedTo?: string | null;
  assignedName: string | null;
}

/**
 * Take ownership of an order from any staff list. Unassigned orders are
 * claimed directly; an order someone else owns asks first, naming the owner
 * being overwritten. The request carries that owner's id, so the server
 * refuses if ownership changed after this list loaded.
 */
export function useOwnershipClaim({
  orders,
  openHref,
  reload,
  onError,
}: {
  orders: ClaimableOrder[];
  openHref: (id: string) => string;
  /** Reloads the list. May clear the page error, so errors are set after it. */
  reload: () => Promise<void>;
  onError: (message: string) => void;
}) {
  const [claimed, setClaimed] = useState<{ number: string; id: string } | null>(null);
  const confirmation = useConfirmation(
    JSON.stringify(orders.map((order) => [order.id, order.assignedTo ?? null])),
  );

  const send = async (order: ClaimableOrder, takeOverFrom?: string) => {
    onError("");
    let failure = "";
    try {
      const data = await staffJson<{ status?: string }>(`/staff/orders/${order.id}/claim`, {
        method: "POST",
        body: JSON.stringify(takeOverFrom ? { takeOverFrom } : {}),
      });
      // Claiming a GTG order means resuming it: the CS lane released it back
      // for fulfillment. Use the same audited transition as the detail page.
      if (data.status === "GTG") {
        try {
          await staffJson(`/orders/${order.id}/status`, {
            method: "PATCH",
            body: JSON.stringify({ status: "IN_REVIEW" }),
          });
        } catch {
          // Ownership is already assigned; the detail page offers Resume.
        }
      }
      setClaimed({ number: order.publicNumber, id: order.id });
    } catch (e) {
      failure = e instanceof Error ? e.message : "Could not take ownership of this order";
    }
    // Refresh either way so the row shows the real owner.
    await reload();
    if (failure) onError(failure);
  };

  const claim = (order: ClaimableOrder) => {
    if (!order.assignedName) {
      void send(order);
      return;
    }
    const owner = order.assignedTo;
    if (!owner) {
      onError("Could not confirm the current owner. Refresh and try again.");
      return;
    }
    confirmation.request({
      title: "Take Over Ownership",
      body: (
        <>
          <p>
            Order <strong>{order.publicNumber}</strong> is currently owned by{" "}
            <strong>{order.assignedName}</strong>.
          </p>
          <p>
            Claiming it overwrites their ownership and removes their access to this order right
            away. Are you sure you want to claim it?
          </p>
        </>
      ),
      confirmLabel: "Yes, Take Ownership",
      run: () => send(order, owner),
    });
  };

  const dialogs = (
    <>
      {confirmation.dialog}
      {claimed ? (
        <TimedActionModal
          key={claimed.id}
          title="Ownership Taken"
          orderNumber={claimed.number}
          primaryLabel="Open Order"
          primaryHref={openHref(claimed.id)}
          seconds={10}
          onClose={() => setClaimed(null)}
        />
      ) : null}
    </>
  );

  return { claim, dialogs };
}

/** Green when the order is free to claim, amber when it overwrites an owner. */
export function TakeOwnershipButton({
  order,
  onClaim,
}: {
  order: ClaimableOrder;
  onClaim: (order: ClaimableOrder) => void;
}) {
  const owned = !!order.assignedName;
  return (
    <button
      type="button"
      className={`staff-btn ${owned ? "amber" : "green"}`}
      title={
        owned
          ? `Owned by ${order.assignedName}. Taking ownership overwrites them.`
          : "Unassigned. Available to claim."
      }
      onClick={() => onClaim(order)}
    >
      <UserPlus aria-hidden style={{ width: 15, height: 15 }} /> Take Ownership
    </button>
  );
}
