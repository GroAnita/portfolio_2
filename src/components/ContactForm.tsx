"use client";
import { useActionState } from "react";
import { sendMessage } from "../app/actions";

const fieldStyles =
  "mt-2 block w-full rounded-lg border border-link bg-background px-4 py-3 text-text";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, {
    status: "idle",
  });

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-10"
    >
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="block">
        Your name
        <input
          type="text"
          name="name"
          defaultValue={state.name}
          autoComplete="name"
          required
          className={fieldStyles}
        />
      </label>
      <label className="block">
        Email address
        <input
          type="email"
          name="email"
          defaultValue={state.email}
          autoComplete="email"
          required
          className={fieldStyles}
        />
      </label>
      <label className="block">
        Message
        <textarea
          name="message"
          defaultValue={state.message}
          rows={5}
          required
          maxLength={5000}
          className={fieldStyles}
        />
      </label>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer rounded-lg bg-button-background px-6 py-3 font-medium whitespace-nowrap text-button-text transition-colors hover:bg-button-hover disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}{" "}
          <span aria-hidden="true">↗</span>
        </button>
        <p aria-live="polite" className="text-sm">
          {state.status === "sent" && "Thank you! Your message is on its way."}
          {state.status === "error" &&
            "Sorry, that didn’t send. Please try again or email me instead."}
        </p>
      </div>
    </form>
  );
}
