import { cookies } from "next/headers";

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session")?.value;

  return (
    Boolean(process.env.ADMIN_SESSION_TOKEN) &&
    session === process.env.ADMIN_SESSION_TOKEN
  );
}