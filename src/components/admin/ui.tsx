"use client";
import type { ReactNode } from "react";
import { Dialog } from "@/components/ui/dialog";

export function AdminTitle({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="text-3xl text-burgundy">{title}</h1>{text && <p className="mt-1 text-sm text-charcoal/70">{text}</p>}</div>
      {action}
    </div>
  );
}

export function Confirm({ open, title, text, action, onCancel, onConfirm }: { open: boolean; title: string; text: string; action: string; onCancel: () => void; onConfirm: () => void }) {
  return (
    <Dialog open={open} onClose={onCancel} title={title} variant="modal" className="!max-w-md">
      <p className="text-sm">{text}</p>
      <div className="mt-5 flex justify-end gap-3">
        <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
        <button type="button" className="btn btn-primary" onClick={onConfirm}>{action}</button>
      </div>
    </Dialog>
  );
}
