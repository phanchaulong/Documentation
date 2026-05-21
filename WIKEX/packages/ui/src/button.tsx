import * as React from "react";

export function Button({ children }: { children: React.ReactNode }) {
  return <button className="rounded bg-black px-4 py-2 text-white">{children}</button>;
}
