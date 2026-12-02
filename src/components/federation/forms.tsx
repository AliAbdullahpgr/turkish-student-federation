"use client";

import { useState } from "react";
import { chapters } from "@/lib/federation-content";
import { Panel } from "./primitives";

type JoinState = {
  name: string;
  email: string;
  city: string;
  chapter: string;
  note: string;
};

type ContactState = {
  name: string;
  email: string;
  reason: string;
  message: string;
};

function validateJoinForm(values: JoinState) {
  const errors: Partial<Record<keyof JoinState, string>> = {};

  if (!values.name.trim()) errors.name = "Please tell us your full name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.city.trim()) errors.city = "Please share the city where you study.";
  if (!values.chapter.trim()) errors.chapter = "Please choose a chapter or the emerging chapter route.";

  return errors;
}

function validateContactForm(values: ContactState) {
  const errors: Partial<Record<keyof ContactState, string>> = {};

  if (!values.name.trim()) errors.name = "Please tell us your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.reason.trim()) errors.reason = "Choose the best inquiry route.";
  if (!values.message.trim()) errors.message = "Please include a short message.";

  return errors;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-2 text-sm text-primary">{message}</p>;
}

export function JoinForm() {
  const [values, setValues] = useState<JoinState>({
    name: "",
    email: "",
    city: "",
    chapter: "",
    note: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof JoinState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <Panel className="px-6 py-6 sm:px-7 sm:py-7" strong>
      <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
        Join the network
      </p>
      <h3 className="mt-4 font-headline text-4xl font-semibold tracking-[-0.04em] text-foreground">
        Start your chapter path
      </h3>
      <p className="mt-4 text-sm leading-7 text-muted">
        This frontend form simulates the launch flow. We validate the fields, show a live success
        state, and keep the structure ready for backend integration later.
      </p>

      <form
        className="mt-8 grid gap-5"
        onSubmit={async (event) => {
          event.preventDefault();
          const nextErrors = validateJoinForm(values);
          setErrors(nextErrors);
          setIsSuccess(false);

          if (Object.keys(nextErrors).length > 0) return;

          setIsSubmitting(true);
          await new Promise((resolve) => window.setTimeout(resolve, 800));
          setIsSubmitting(false);
          setIsSuccess(true);
          setValues({ name: "", email: "", city: "", chapter: "", note: "" });
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="font-label text-[0.68rem] uppercase tracking-[0.2em] text-muted">Full name</span>
            <input
              className="mt-2 h-12 w-full rounded-[1.2rem] border border-[rgba(26,34,51,0.12)] bg-white/80 px-4 text-sm text-foreground outline-none transition-shadow focus:shadow-[0_0_0_4px_rgba(198,31,50,0.08)]"
              onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
              value={values.name}
            />
            <FieldError message={errors.name} />
          </label>

          <label className="block">
            <span className="font-label text-[0.68rem] uppercase tracking-[0.2em] text-muted">Email</span>
            <input
              className="mt-2 h-12 w-full rounded-[1.2rem] border border-[rgba(26,34,51,0.12)] bg-white/80 px-4 text-sm text-foreground outline-none transition-shadow focus:shadow-[0_0_0_4px_rgba(198,31,50,0.08)]"
              onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
              type="email"
              value={values.email}
            />
            <FieldError message={errors.email} />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="font-label text-[0.68rem] uppercase tracking-[0.2em] text-muted">City</span>
            <input
              className="mt-2 h-12 w-full rounded-[1.2rem] border border-[rgba(26,34,51,0.12)] bg-white/80 px-4 text-sm text-foreground outline-none transition-shadow focus:shadow-[0_0_0_4px_rgba(198,31,50,0.08)]"
              onChange={(event) => setValues((current) => ({ ...current, city: event.target.value }))}
              value={values.city}
            />
            <FieldError message={errors.city} />
          </label>

          <label className="block">
            <span className="font-label text-[0.68rem] uppercase tracking-[0.2em] text-muted">Chapter route</span>
            <select
              className="mt-2 h-12 w-full rounded-[1.2rem] border border-[rgba(26,34,51,0.12)] bg-white/80 px-4 text-sm text-foreground outline-none transition-shadow focus:shadow-[0_0_0_4px_rgba(198,31,50,0.08)]"
              onChange={(event) => setValues((current) => ({ ...current, chapter: event.target.value }))}
              value={values.chapter}
            >
              <option value="">Choose a chapter</option>
              {chapters.map((chapter) => (
                <option key={chapter.slug} value={chapter.name}>
                  {chapter.name}
                </option>
              ))}
              <option value="Emerging chapter route">Emerging chapter route</option>
            </select>
            <FieldError message={errors.chapter} />
          </label>
        </div>

        <label className="block">
          <span className="font-label text-[0.68rem] uppercase tracking-[0.2em] text-muted">What are you hoping to find?</span>
          <textarea
            className="mt-2 min-h-32 w-full rounded-[1.2rem] border border-[rgba(26,34,51,0.12)] bg-white/80 px-4 py-3 text-sm text-foreground outline-none transition-shadow focus:shadow-[0_0_0_4px_rgba(198,31,50,0.08)]"
            onChange={(event) => setValues((current) => ({ ...current, note: event.target.value }))}
            placeholder="Mentorship, chapter life, volunteering, career support, or helping start a local circle"
            value={values.note}
          />
        </label>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 font-label text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#af1325] disabled:cursor-not-allowed disabled:opacity-70"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Sending application" : "Submit application"}
          </button>
          {isSuccess ? (
            <p className="text-sm text-secondary">
              Application captured. A chapter lead would normally follow up with your next step.
            </p>
          ) : (
            <p className="text-sm text-muted">No backend is connected in this release.</p>
          )}
        </div>
      </form>
    </Panel>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<ContactState>({
    name: "",
    email: "",
    reason: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <Panel className="px-6 py-6 sm:px-7 sm:py-7" strong>
      <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
        Contact the federation
      </p>
      <h3 className="mt-4 font-headline text-4xl font-semibold tracking-[-0.04em] text-foreground">
        Send the right inquiry to the right desk
      </h3>
      <p className="mt-4 text-sm leading-7 text-muted">
        The contact form is frontend-only in this release, but the states mirror a finished
        production flow.
      </p>

      <form
        className="mt-8 grid gap-5"
        onSubmit={async (event) => {
          event.preventDefault();
          const nextErrors = validateContactForm(values);
          setErrors(nextErrors);
          setIsSuccess(false);

          if (Object.keys(nextErrors).length > 0) return;

          setIsSubmitting(true);
          await new Promise((resolve) => window.setTimeout(resolve, 800));
          setIsSubmitting(false);
          setIsSuccess(true);
          setValues({ name: "", email: "", reason: "", message: "" });
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="font-label text-[0.68rem] uppercase tracking-[0.2em] text-muted">Name</span>
            <input
              className="mt-2 h-12 w-full rounded-[1.2rem] border border-[rgba(26,34,51,0.12)] bg-white/80 px-4 text-sm text-foreground outline-none transition-shadow focus:shadow-[0_0_0_4px_rgba(198,31,50,0.08)]"
              onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
              value={values.name}
            />
            <FieldError message={errors.name} />
          </label>

          <label className="block">
            <span className="font-label text-[0.68rem] uppercase tracking-[0.2em] text-muted">Email</span>
            <input
              className="mt-2 h-12 w-full rounded-[1.2rem] border border-[rgba(26,34,51,0.12)] bg-white/80 px-4 text-sm text-foreground outline-none transition-shadow focus:shadow-[0_0_0_4px_rgba(198,31,50,0.08)]"
              onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
              type="email"
              value={values.email}
            />
            <FieldError message={errors.email} />
          </label>
        </div>

        <label className="block">
          <span className="font-label text-[0.68rem] uppercase tracking-[0.2em] text-muted">Inquiry route</span>
          <select
            className="mt-2 h-12 w-full rounded-[1.2rem] border border-[rgba(26,34,51,0.12)] bg-white/80 px-4 text-sm text-foreground outline-none transition-shadow focus:shadow-[0_0_0_4px_rgba(198,31,50,0.08)]"
            onChange={(event) => setValues((current) => ({ ...current, reason: event.target.value }))}
            value={values.reason}
          >
            <option value="">Choose an inquiry route</option>
            <option value="Membership">Membership</option>
            <option value="Chapter partnership">Chapter partnership</option>
            <option value="Press and media">Press and media</option>
            <option value="General federation inquiry">General federation inquiry</option>
          </select>
          <FieldError message={errors.reason} />
        </label>

        <label className="block">
          <span className="font-label text-[0.68rem] uppercase tracking-[0.2em] text-muted">Message</span>
          <textarea
            className="mt-2 min-h-36 w-full rounded-[1.2rem] border border-[rgba(26,34,51,0.12)] bg-white/80 px-4 py-3 text-sm text-foreground outline-none transition-shadow focus:shadow-[0_0_0_4px_rgba(198,31,50,0.08)]"
            onChange={(event) => setValues((current) => ({ ...current, message: event.target.value }))}
            placeholder="Tell us who you are, what city or institution you are writing from, and what you need."
            value={values.message}
          />
          <FieldError message={errors.message} />
        </label>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 font-label text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#af1325] disabled:cursor-not-allowed disabled:opacity-70"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Sending message" : "Send inquiry"}
          </button>
          {isSuccess ? (
            <p className="text-sm text-secondary">
              Message captured. In production this would route to the right federation desk.
            </p>
          ) : (
            <p className="text-sm text-muted">Validated UI only, no server processing yet.</p>
          )}
        </div>
      </form>
    </Panel>
  );
}
