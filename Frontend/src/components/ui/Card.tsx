import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement>;

export const Card = ({ className = "", children, ...props }: CardProps) => (
  <div
    className={`rounded-card border border-border bg-surface shadow-sm ${className}`}
    {...props}
  >
    {children}
  </div>
);
