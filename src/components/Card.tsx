import type { ReactNode } from "react";
export default function Card({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-[#c8d2c8] p-5">{children}</div>;
}
