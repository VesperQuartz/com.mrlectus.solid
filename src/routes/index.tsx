import { createFileRoute, Link } from "@tanstack/solid-router";
import { Show } from "solid-js";
import { authClient, useSession } from "../lib/auth-client";

const App = () => {
  const loaderData = Route.useLoaderData();
  const session = useSession();

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  return (
    <div class="space-y-6 p-10">
      <div class="space-y-1">
        <h1 class="text-2xl font-semibold tracking-tight">Hello {loaderData().name}</h1>
        <p class="text-muted-foreground text-sm">Better Auth is wired up and ready to use.</p>
      </div>

      <Show
        when={session().data}
        fallback={
          <div class="flex items-center gap-3">
            <Link
              to="/sign-in"
              class="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-4 py-2 text-sm font-medium transition-colors"
            >
              Sign in
            </Link>
            <Link
              to="/sign-up"
              class="border-input hover:bg-accent hover:text-accent-foreground rounded-md border px-4 py-2 text-sm font-medium transition-colors"
            >
              Create account
            </Link>
          </div>
        }
      >
        {(currentSession) => (
          <div class="flex items-center gap-3">
            <p class="text-sm">
              Signed in as <span class="font-medium">{currentSession().user.email}</span>
            </p>
            <button
              type="button"
              onClick={handleSignOut}
              class="border-input hover:bg-accent hover:text-accent-foreground rounded-md border px-3 py-1.5 text-sm font-medium transition-colors"
            >
              Sign out
            </button>
          </div>
        )}
      </Show>
    </div>
  );
};

export const Route = createFileRoute("/")({
  component: App,
  loader: () => {
    return {
      name: "Jamal",
    };
  },
});
