import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAdminEmail, getCrmSession, isAuthConfigured } from "@/lib/crm/auth";
import { LoginForm } from "@/components/crm/LoginForm";

export const dynamic = "force-dynamic";

export default async function CrmLoginPage() {
  const session = await getCrmSession();
  const h = await headers();
  const host = (h.get("x-forwarded-host") || h.get("host") || "").split(",")[0].trim().toLowerCase();
  const isCrmSubdomain = host === "crm.magicmotionstudio.com";

  if (session) {
    redirect(isCrmSubdomain ? "/" : "/crm/");
  }

  return (
    <LoginForm
      defaultEmail={getAdminEmail()}
      authConfigured={isAuthConfigured()}
      homePath={isCrmSubdomain ? "/" : "/crm/"}
    />
  );
}
