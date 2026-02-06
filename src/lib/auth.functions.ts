import { createServerFn } from "@tanstack/solid-start";
import { getRequestHeaders } from "@tanstack/solid-start/server";
import { auth } from "./auth";

export const getSession = createServerFn({ method: "GET" }).handler(async () => {
  return auth.api.getSession({
    headers: getRequestHeaders(),
  });
});

export const ensureSession = createServerFn({ method: "GET" }).handler(async () => {
  const session = await auth.api.getSession({
    headers: getRequestHeaders(),
  });

  if (!session) {
    throw new Error("Unauthorized");
  }

  return session;
});
