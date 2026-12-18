"use client";
import { useState } from "react";
import { Mail } from "lucide-react";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function Contact({ email }: { email: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const from = String(f.get("email") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    const err: Errors = {};
    if (name.length < 2) err.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) err.email = "Enter a valid email address.";
    if (message.length < 20) err.message = "Write at least 20 characters.";
    setErrors(err);
    if (Object.keys(err).length) return setDone(false);
    // No backend is configured, so this opens the visitor's email app with the message filled in.
    const body = `${message}\n\n${name} (${from})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent("Message from " + name)}&body=${encodeURIComponent(body)}`;
    setDone(true);
  }

  const field = (id: keyof Errors, label: string, el: React.ReactNode) => (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      {el}
      {errors[id] && <p id={`${id}-e`} role="alert" className="mt-1 text-sm text-red-500">{errors[id]}</p>}
    </div>
  );
  const cls = "w-full rounded-md border border-line bg-card px-3 py-2.5 outline-none transition-colors focus:border-accent";
  const aria = (id: keyof Errors) => ({ "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `${id}-e` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {field("name", "Name", <input id="name" name="name" autoComplete="name" className={cls} {...aria("name")} />)}
      {field("email", "Email", <input id="email" name="email" type="email" autoComplete="email" className={cls} {...aria("email")} />)}
      {field("message", "Message", <textarea id="message" name="message" rows={5} className={cls} {...aria("message")} />)}
      <button type="submit" className="btn btn-primary"><Mail size={16} /> Send by email</button>
      <p className="text-sm text-muted" aria-live="polite">
        {done ? "Your email app should now open with the message ready to send." : "This opens your email app with the message filled in. Nothing is sent from this page."}
      </p>
    </form>
  );
}
