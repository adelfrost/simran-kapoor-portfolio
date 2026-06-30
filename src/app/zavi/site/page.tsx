import { redirect } from "next/navigation";
import { getSessionFromCookies } from "@/lib/zaviAuth";
import { readContent } from "@/lib/content";
import SiteManager from "@/components/zavi/site/SiteManager";

export const metadata = {
  title: "Edit Live Site — Zavi",
  robots: { index: false, follow: false },
};

export default async function ZaviSitePage() {
  const session = await getSessionFromCookies();
  if (!session) redirect("/zavi/login");

  const content = readContent();

  return <SiteManager session={session} initialContent={content} />;
}
