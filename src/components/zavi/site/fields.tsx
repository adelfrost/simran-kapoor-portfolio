"use client";

import { ReactNode } from "react";

/* ============================================================
   Shared, friendly field primitives for the content manager.
   Premium dark UI: bg #0f0e0c, text #ece7dd, gold #c9a25e.
   ============================================================ */

const INPUT_BASE =
  "w-full bg-[#15130f] border border-[#2a2620] rounded-lg px-3.5 py-2.5 text-[#ece7dd] text-sm placeholder-[#5c564b] focus:outline-none focus:border-[#c9a25e] focus:ring-1 focus:ring-[#c9a25e]/40 transition-colors";

export function FieldLabel({
  label,
  hint,
  htmlFor,
}: {
  label: string;
  hint?: string;
  htmlFor?: string;
}) {
  return (
    <div className="mb-1.5">
      <label
        htmlFor={htmlFor}
        className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b9b0a0]"
      >
        {label}
      </label>
      {hint && <p className="text-[11px] text-[#7d766a] mt-0.5 leading-snug">{hint}</p>}
    </div>
  );
}

export function TextField({
  label,
  hint,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <FieldLabel label={label} hint={hint} />
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={INPUT_BASE}
      />
    </div>
  );
}

export function TextArea({
  label,
  hint,
  value,
  onChange,
  placeholder,
  rows = 4,
  mono = false,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  mono?: boolean;
}) {
  return (
    <div>
      <FieldLabel label={label} hint={hint} />
      <textarea
        value={value}
        placeholder={placeholder}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        className={`${INPUT_BASE} resize-y leading-relaxed ${mono ? "font-mono text-[12.5px]" : ""}`}
      />
    </div>
  );
}

export function Toggle({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-4 py-1.5 cursor-pointer select-none">
      <span>
        <span className="block text-[13px] font-medium text-[#ece7dd]">{label}</span>
        {hint && <span className="block text-[11px] text-[#7d766a] mt-0.5">{hint}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-[#c9a25e]" : "bg-[#2a2620]"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-[#0f0e0c] shadow transition-transform mt-0.5 ${
            checked ? "translate-x-[22px]" : "translate-x-0.5"
          }`}
        />
      </button>
    </label>
  );
}

export function ColorField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  // Native color input needs a valid #hex; fall back gracefully.
  const safe = /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000";
  return (
    <div>
      <FieldLabel label={label} hint={hint} />
      <div className="flex items-center gap-2.5">
        <span
          className="h-10 w-10 shrink-0 rounded-lg border border-[#2a2620]"
          style={{ background: value }}
        />
        <input
          type="color"
          value={safe}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-12 shrink-0 cursor-pointer rounded-lg border border-[#2a2620] bg-[#15130f] p-1"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#000000"
          className={`${INPUT_BASE} font-mono`}
        />
      </div>
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-[#231f19] bg-[#13110d] p-5 ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="font-serif text-2xl text-[#ece7dd]">{title}</h2>
      {description && <p className="text-sm text-[#9a9182] mt-1 max-w-2xl">{description}</p>}
    </div>
  );
}

export function GoldButton({
  children,
  onClick,
  type = "button",
  disabled = false,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#c9a25e] px-4 py-2 text-[13px] font-semibold text-[#15130f] transition-opacity hover:opacity-90 disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  onClick,
  className = "",
  danger = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
        danger
          ? "border-red-500/20 text-red-400/80 hover:border-red-500/50 hover:text-red-400"
          : "border-[#2a2620] text-[#b9b0a0] hover:border-[#c9a25e]/50 hover:text-[#ece7dd]"
      } ${className}`}
    >
      {children}
    </button>
  );
}
