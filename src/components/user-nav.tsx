import { Link } from "@tanstack/solid-router";
import { Show } from "solid-js";
import { authClient, useSession } from "../lib/auth-client";
import { Button } from "./ui/button";

export const UserNav = () => {
  const session = useSession();

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  return (
    <div class="flex items-center gap-3">
      <Show
        when={!session().isPending}
        fallback={<span class="text-sm text-gray-400">Loading...</span>}
      >
        <Show
          when={session().data}
          fallback={
            <>
              <Link to="/sign-in" class="text-sm font-medium text-gray-200 hover:text-white">
                Sign in
              </Link>
              <Link
                to="/sign-up"
                class="rounded-md bg-cyan-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-cyan-700"
              >
                Sign up
              </Link>
            </>
          }
        >
          {(currentSession) => (
            <>
              <span class="text-sm text-gray-200">{currentSession().user.name}</span>
              <Button variant="secondary" size="sm" onClick={handleSignOut}>
                Sign out
              </Button>
            </>
          )}
        </Show>
      </Show>
    </div>
  );
};
