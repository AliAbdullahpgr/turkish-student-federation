import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Megaphone, Phone } from "lucide-react";

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cx("mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx("font-label text-xs uppercase tracking-[0.1em] text-primary", className)}>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cx("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-4 font-display text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[3.5rem]">
        {title}
      </h2>
      {description ? <p className="mt-8 text-lg font-body leading-[1.6] text-muted">{description}</p> : null}
    </div>
  );
}

export function Monogram({
  initials,
  className,
  soft = false,
}: {
  initials: string;
  className?: string;
  soft?: boolean;
}) {
  return (
    <div
      className={cx(
        "inline-flex items-center justify-center rounded-xl font-label text-sm font-semibold uppercase tracking-[0.1em]",
        soft
          ? "bg-surface-variant text-primary"
          : "bg-[linear-gradient(135deg,var(--color-primary),var(--color-primary-container))] text-white",
        className,
      )}
    >
      {initials}
    </div>
  );
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded bg-surface-variant px-3 py-[0.375rem] font-label text-xs font-medium uppercase tracking-[0.05em] text-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function LinkButton({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "text";
  className?: string;
}) {
  const base =
    variant === "text"
      ? "inline-flex items-center gap-2 font-label text-xs font-semibold uppercase tracking-[0.1em] text-primary hover:text-primary-container"
      : cx(
          "inline-flex items-center justify-center rounded-full px-8 py-4 font-label text-xs font-semibold uppercase tracking-[0.1em] transition-all",
          variant === "primary"
            ? "bg-primary text-white shadow-[0_4px_14px_rgba(0,54,35,0.08)] hover:-translate-y-[1px] hover:bg-primary-container hover:shadow-xs"
            : "border border-outline-variant/20 bg-transparent text-primary hover:bg-primary/5",
        );

  return (
    <Link className={cx(base, className)} href={href}>
      {children}
      {variant === "text" ? <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /> : null}
    </Link>
  );
}

export function Panel({
  children,
  className,
  strong = false,
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
}) {
  return (
    <div
      className={cx(
        "rounded-[1.5rem] bg-surface-lowest p-8 border-none",
        strong ? "shadow-[0_20px_40px_rgba(0,33,20,0.03)]" : "shadow-none",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function ContactIcon({
  name,
  className,
}: {
  name: "mail" | "phone" | "map-pin" | "megaphone";
  className?: string;
}) {
  const iconClass = cx("h-5 w-5", className);
  switch (name) {
    case "mail":
      return <Mail className={iconClass} strokeWidth={1.9} />;
    case "phone":
      return <Phone className={iconClass} strokeWidth={1.9} />;
    case "map-pin":
      return <MapPin className={iconClass} strokeWidth={1.9} />;
    case "megaphone":
      return <Megaphone className={iconClass} strokeWidth={1.9} />;
  }
}
