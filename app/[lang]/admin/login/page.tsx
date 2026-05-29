import { AdminLoginForm } from "@/components/admin/login-form";

export const dynamic = "force-dynamic";

export default function AdminLoginPage() {
  return (
    <div className="mx-auto max-w-[420px] py-6">
      <AdminLoginForm />
    </div>
  );
}
