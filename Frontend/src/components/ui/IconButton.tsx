import type { ButtonHTMLAttributes } from "react";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "default" | "danger";
};

export const IconButton = ({ tone = "default", className = "", ...props }: IconButtonProps) => (
  <button
    type="button"
    className={`flex h-8 w-8 items-center justify-center rounded-control border border-border bg-surface transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
      tone === "danger"
        ? "text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
        : "text-text-secondary hover:bg-soft-green hover:text-text"
    } ${className}`}
    {...props}
  />
);
