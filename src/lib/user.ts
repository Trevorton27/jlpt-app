import { getSession } from "./auth";
import { db } from "./db";

export async function getOrCreateUserProfile() {
  const session = await getSession();
  if (!session) return null;
  const { user } = session;

  let profile = await db.userProfile.findUnique({
    where: { authUserId: user.id },
    include: { preferences: true },
  });

  if (!profile) {
    profile = await db.userProfile.create({
      data: {
        authUserId: user.id,
        email: user.email,
        name: user.name || null,
        imageUrl: user.image ?? null,
        preferences: {
          create: { jlptLevel: 5 },
        },
      },
      include: { preferences: true },
    });
  }

  return profile;
}

export async function getUserProfile() {
  const session = await getSession();
  if (!session) return null;

  return db.userProfile.findUnique({
    where: { authUserId: session.user.id },
    include: { preferences: true },
  });
}

export async function requireUserProfile() {
  const profile = await getOrCreateUserProfile();
  if (!profile) throw new Error("Unauthorized");
  return profile;
}
