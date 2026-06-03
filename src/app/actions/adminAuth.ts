"use server";

export async function verifyAdmin(email: string, pass: string) {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPass = process.env.ADMIN_PASS;

  return email === adminEmail && pass === adminPass;
}