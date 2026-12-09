import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getCrmSession } from "@/lib/crm/auth";
import { CrmApp } from "@/components/crm/CrmApp";

export const dynamic = "force-dynamic";

export default async function CrmPage() {
  const session = await getCrmSession();
  const h = await headers();
  const host = (h.get("x-forwarded-host") || h.get("host") || "").split(",")[0].trim().toLowerCase();
  const isCrmSubdomain = host === "crm.magicmotionstudio.com";
  const loginPath = isCrmSubdomain ? "/login/" : "/crm/login/";

  if (!session) {
    redirect(loginPath);
  }

  return <CrmApp initialEmail={session.email} loginPath={loginPath} />;
}
