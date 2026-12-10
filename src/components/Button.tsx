import type { ButtonHTMLAttributes } from "react";
export default function Button({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`rounded border border-current px-4 py-2 text-xs font-semibold transition hover:opacity-70 ${className}`} {...props} />;
}
