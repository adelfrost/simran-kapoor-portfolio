import { NextRequest, NextResponse } from "next/server";
import { getSessionFromCookies, hashPassword, verifyPassword } from "@/lib/zaviAuth";
import { findUserById, findUserByEmail, updateUser } from "@/lib/zaviUsers";

export async function GET(): Promise<NextResponse> {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = findUserById(session.userId);
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  return NextResponse.json({ id: user.id, username: user.username || "", name: user.name, email: user.email, role: user.role });
}

export async function PUT(req: NextRequest): Promise<NextResponse> {
  const session = await getSessionFromCookies();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = findUserById(session.userId);
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  try {
    const body = (await req.json()) as {
      username?: string;
      name?: string;
      email?: string;
      currentPassword?: string;
      newPassword?: string;
    };

    const updates: Partial<typeof user> = {};

    if (typeof body.username === "string" && body.username.trim() && body.username.trim() !== user.username) {
      updates.username = body.username.trim();
    }

    if (typeof body.name === "string" && body.name.trim()) {
      updates.name = body.name.trim();
    }

    if (typeof body.email === "string" && body.email.trim() && body.email !== user.email) {
      const clash = findUserByEmail(body.email);
      if (clash && clash.id !== user.id) {
        return NextResponse.json({ error: "Email already in use" }, { status: 409 });
      }
      updates.email = body.email.trim();
    }

    if (body.newPassword) {
      // Require the current password before changing it.
      const ok = body.currentPassword
        ? await verifyPassword(body.currentPassword, user.passwordHash)
        : false;
      if (!ok) {
        return NextResponse.json({ error: "Current password is incorrect" }, { status: 400 });
      }
      if (body.newPassword.length < 6) {
        return NextResponse.json({ error: "New password must be at least 6 characters" }, { status: 400 });
      }
      updates.passwordHash = await hashPassword(body.newPassword);
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
    }

    const updated = updateUser(user.id, updates);
    if (!updated) return NextResponse.json({ error: "Update failed" }, { status: 500 });

    // Note: name/email changes are reflected on next login (the JWT keeps the old values until then).
    return NextResponse.json({ id: updated.id, name: updated.name, email: updated.email, role: updated.role });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
