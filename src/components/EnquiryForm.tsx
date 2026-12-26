"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { academy } from "@/data/academy";

type FormState = {
  studentName: string;
  parentName: string;
  phone: string;
  standard: string;
  subject: string;
  board: string;
  message: string;
};

export default function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState<FormState>({
    studentName: "", parentName: "", phone: "", standard: "", subject: "", board: "", message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  function update(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.studentName.trim()) nextErrors.studentName = "Please enter the student's name.";
    if (!form.parentName.trim()) nextErrors.parentName = "Please enter the guardian's name.";
    if (!/^[+0-9 -]{8,15}$/.test(form.phone.trim())) nextErrors.phone = "Please enter a valid contact number.";
    if (!form.standard.trim()) nextErrors.standard = "Please enter the class or standard.";
    if (!form.subject.trim()) nextErrors.subject = "Please enter a preferred subject.";
    if (!form.board.trim()) nextErrors.board = "Please select an educational board.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const text = [
      "Hello Dolphin Academy,",
      "",
      `Student name: ${form.studentName}`,
      `Parent/Guardian name: ${form.parentName}`,
      `Contact number: ${form.phone}`,
      `Class/Standard: ${form.standard}`,
      `Preferred subject: ${form.subject}`,
      `Educational board: ${form.board}`,
      `Message: ${form.message || "I would like to know more about admissions."}`,
    ].join("\n");
    setSent(true);
    window.open(`https://wa.me/${academy.phone}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  const inputClass = "mt-2 w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? "grid gap-4" : "grid gap-5 sm:grid-cols-2"}>
      {sent && (
        <div className="sm:col-span-2 flex items-start gap-3 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" /> WhatsApp has been opened with your enquiry details.
        </div>
      )}
      <Field label="Student name" error={errors.studentName}>
        <input className={inputClass} value={form.studentName} onChange={(e) => update("studentName", e.target.value)} placeholder="Student's full name" />
      </Field>
      <Field label="Parent / Guardian name" error={errors.parentName}>
        <input className={inputClass} value={form.parentName} onChange={(e) => update("parentName", e.target.value)} placeholder="Guardian's full name" />
      </Field>
      <Field label="Contact number" error={errors.phone}>
        <input className={inputClass} type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+91 00000 00000" />
      </Field>
      <Field label="Class / Standard" error={errors.standard}>
        <input className={inputClass} value={form.standard} onChange={(e) => update("standard", e.target.value)} placeholder="For example: 8th Standard" />
      </Field>
      <Field label="Preferred subject" error={errors.subject}>
        <input className={inputClass} value={form.subject} onChange={(e) => update("subject", e.target.value)} placeholder="For example: Mathematics" />
      </Field>
      <Field label="Educational board" error={errors.board}>
        <select className={inputClass} value={form.board} onChange={(e) => update("board", e.target.value)}>
          <option value="">Select board</option>
          <option>GSEB</option>
          <option>CBSE</option>
          <option>Other / Confirm directly</option>
        </select>
      </Field>
      <Field label="Message (optional)" error={errors.message} className="sm:col-span-2">
        <textarea className={`${inputClass} min-h-28 resize-y`} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Share any questions or preferred timing" />
      </Field>
      <div className="sm:col-span-2">
        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-md bg-[#1d9a55] px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#168646] sm:w-auto">
          <MessageCircle size={18} /> SEND ENQUIRY ON WHATSAPP
        </button>
      </div>
    </form>
  );
}

function Field({ label, error, className = "", children }: { label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-bold uppercase tracking-[0.08em] text-slate-700">{label}</span>
      {children}
      {error && <span className="mt-2 block text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}
