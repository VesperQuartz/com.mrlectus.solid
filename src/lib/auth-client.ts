import { createAuthClient } from "better-auth/client";
import { usernameClient } from "better-auth/client/plugins";
import { isServer } from "@solidjs/web";
import { createSignal, onCleanup, onSettled } from "solid-js";

export const authClient = createAuthClient({
  plugins: [usernameClient()],
});

export type Session = typeof authClient.$Infer.Session;

const sessionAtom = authClient.$store.atoms.session;

export const useSession = () => {
  const [session, setSession] = createSignal(sessionAtom.get());

  if (!isServer) {
    onSettled(() => {
      const unsubscribe = sessionAtom.subscribe(setSession);
      onCleanup(unsubscribe);
    });
  }

  return session;
};
