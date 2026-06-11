import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AdminShell } from "@/components/admin/admin-shell";
import { ToastProvider } from "@/components/ui/toast";

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Defense in depth: the proxy guards /admin/*, and the layout re-checks.
  const session = await auth();
  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <ToastProvider>
      <AdminShell
        user={{ name: session.user.name ?? "User", role: session.user.role ?? "EDITOR" }}
      >
        {children}
      </AdminShell>
    </ToastProvider>
  );
}
