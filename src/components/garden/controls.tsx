import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = { variant?: "primary" | "secondary" };

export function Button({
  variant = "primary", type = "button", className = "", ...props
}: ComponentPropsWithoutRef<"button"> & Variant) {
  return <button type={type} className={`garden-action ${variant} ${className}`} {...props} />;
}

export function ButtonLink({
  variant = "secondary", className = "", ...props
}: ComponentPropsWithoutRef<"a"> & Variant & { href: string }) {
  return <a className={`garden-action ${variant} ${className}`} {...props} />;
}

export function Container({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={`garden-container ${className}`} {...props} />;
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return <h2 className="garden-heading">{children}</h2>;
}
