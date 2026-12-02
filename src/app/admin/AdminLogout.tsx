
"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function AdminLogout() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/admin/login" })}
      className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm transition hover:border-red-400/50 hover:text-red-400"
    >
      <LogOut size={16} />
      Logout
    </button>
  );
}
