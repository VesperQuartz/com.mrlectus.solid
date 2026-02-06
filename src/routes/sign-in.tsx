import { createFileRoute, Link } from "@tanstack/solid-router";
import { createSignal, Show } from "solid-js";
import { Button } from "../components/ui/button";
import { authClient } from "../lib/auth-client";

const SignInPage = () => {
  const [email, setEmail] = createSignal("");
  const [password, setPassword] = createSignal("");
  const [error, setError] = createSignal<string | null>(null);
  const [pending, setPending] = createSignal(false);
  const navigate = Route.useNavigate();

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    setError(null);
    setPending(true);

    const { error: signInError } = await authClient.signIn.email({
      email: email(),
      password: password(),
    });

    setPending(false);

    if (signInError) {
      setError(signInError.message ?? "Unable to sign in. Please try again.");
      return;
    }

    await navigate({ to: "/" });
  };

  return (
    <main class="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center gap-6 p-6">
      <div class="space-y-1">
        <h1 class="text-2xl font-semibold tracking-tight">Sign in</h1>
        <p class="text-muted-foreground text-sm">Welcome back. Enter your details to continue.</p>
      </div>

      <form class="space-y-4" onSubmit={handleSubmit}>
        <div class="space-y-2">
          <label class="text-sm font-medium" for="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            autocomplete="email"
            value={email()}
            onInput={(event) => setEmail(event.currentTarget.value)}
            class="border-input bg-background focus-visible:ring-ring h-10 w-full rounded-md border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
          />
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium" for="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            autocomplete="current-password"
            value={password()}
            onInput={(event) => setPassword(event.currentTarget.value)}
            class="border-input bg-background focus-visible:ring-ring h-10 w-full rounded-md border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
          />
        </div>

        <Show when={error()}>
          {(message) => <p class="text-destructive text-sm">{message()}</p>}
        </Show>

        <Button type="submit" class="w-full" disabled={pending()}>
          {pending() ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      <p class="text-muted-foreground text-center text-sm">
        Don't have an account?{" "}
        <Link to="/sign-up" class="text-primary font-medium hover:underline">
          Sign up
        </Link>
      </p>
    </main>
  );
};

export const Route = createFileRoute("/sign-in")({
  component: SignInPage,
});
