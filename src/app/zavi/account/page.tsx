import { redirect } from "next/navigation";
import { getSessionFromCookies } from "@/lib/zaviAuth";
import { findUserById } from "@/lib/zaviUsers";
import AccountClient from "./AccountClient";

export const metadata = {
  title: "My Account — Zavi",
  robots: { index: false, follow: false },
};

export default async function ZaviAccountPage() {
  const session = await getSessionFromCookies();
  if (!session) redirect("/zavi/login");

  const user = findUserById(session.userId);
  if (!user) redirect("/zavi/login");

  return <AccountClient initial={{ username: user.username || "", name: user.name, email: user.email, role: user.role }} />;
}
