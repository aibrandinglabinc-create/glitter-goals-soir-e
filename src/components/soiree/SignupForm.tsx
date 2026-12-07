import { useState, type FormEvent } from "react";
import { z } from "zod";

const schema = z.object({
  firstName: z.string().trim().min(1, "Please share your first name.").max(80),
  lastName: z.string().trim().min(1, "Please share your last name.").max(80),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
});

type Status = "idle" | "sending" | "success" | "error";

/** Netlify Forms: posts to the static /__forms.html so Netlify's form handler receives it. */
export function SignupForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const parsed = schema.safeParse({ firstName: data.get("firstName"), lastName: data.get("lastName"), email: data.get("email") });
    if (!parsed.success) { setStatus("error"); setMessage(parsed.error.issues[0]?.message ?? "Please check your details."); return; }
    setStatus("sending"); setMessage("");
    const body = new URLSearchParams();
    data.forEach((v, k) => body.append(k, typeof v === "string" ? v : ""));
    try {
      const res = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("We could not add you just now. Please try again in a moment.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="py-6 text-center">
        <p className="label label-rule justify-center">You are on the list</p>
        <p className="mt-4 text-2xl text-(--ink)">
          Thank you. Your invitation to <span className="accent">Glitter &amp; Goals</span> will arrive by email when tickets open.
        </p>
      </div>
    );
  }

  return (
    <form name="save-the-date" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} noValidate className="grid gap-5">
      <input type="hidden" name="form-name" value="save-the-date" />
      <p className="hidden">
        <label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="firstName">First name</label>
          <input id="firstName" name="firstName" required autoComplete="given-name" />
        </div>
        <div className="field">
          <label htmlFor="lastName">Last name</label>
          <input id="lastName" name="lastName" required autoComplete="family-name" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" inputMode="email" required autoComplete="email" />
      </div>
      <div className="mt-2 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="gold-btn" disabled={status === "sending"}>
          {status === "sending" ? "Adding you" : "Add Me to the List"}
        </button>
        <p role="alert" aria-live="assertive" className="text-base text-(--ink-soft) min-h-[1.5rem]">{status === "error" ? message : ""}</p>
      </div>
    </form>
  );
}
