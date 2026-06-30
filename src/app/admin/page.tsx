import { redirect } from "next/navigation";

// The old /admin dashboard was retired. The content manager now lives at /zavi.
export default function AdminRedirectPage() {
  redirect("/zavi");
}
