import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "exam_planner_session";

function authSecret() {
  return process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || "dev-exam-planner-secret";
}

function sign(value: string) {
  return createHmac("sha256", authSecret()).update(value).digest("hex");
}

export function createSessionValue(username: string) {
  const payload = Buffer.from(
    JSON.stringify({ username, issuedAt: Date.now() }),
    "utf8"
  ).toString("base64url");

  return `${payload}.${sign(payload)}`;
}

export function verifySessionValue(value?: string) {
  if (!value) {
    return false;
  }

  const [payload, signature] = value.split(".");
  if (!payload || !signature) {
    return false;
  }

  const expected = sign(payload);
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);

  return left.length === right.length && timingSafeEqual(left, right);
}

export function isAuthenticated() {
  return verifySessionValue(cookies().get(COOKIE_NAME)?.value);
}

export function sessionCookieName() {
  return COOKIE_NAME;
}
