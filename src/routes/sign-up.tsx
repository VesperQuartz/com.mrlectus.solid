import { createFileRoute, Link } from "@tanstack/solid-router";
import { createSignal, Show } from "solid-js";
import { Button } from "../components/ui/button";
import { authClient } from "../lib/auth-client";

const SignUpPage = () => {
  const [name, setName] = createSignal("");
  const [email, setEmail] = createSignal("");
  const [username, setUsername] = createSignal("");
  const [password, setPassword] = createSignal("");
  const [error, setError] = createSignal<string | null>(null);
  const [pending, setPending] = createSignal(false);
  const navigate = Route.useNavigate();

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    setError(null);
    setPending(true);

    const trimmedUsername = username().trim();
    const { error: signUpError } = await authClient.signUp.email({
      name: name(),
      email: email(),
      password: password(),
      ...(trimmedUsername ? { username: trimmedUsername } : {}),
    });

    setPending(false);

    if (signUpError) {
      setError(signUpError.message ?? "Unable to create your account. Please try again.");
      return;
    }

    await navigate({ to: "/" });
  };

  return (
    <main class="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center gap-6 p-6">
      <div class="space-y-1">
        <h1 class="text-2xl font-semibold tracking-tight">Create an account</h1>
        <p class="text-muted-foreground text-sm">Sign up to get started.</p>
      </div>

      <form class="space-y-4" onSubmit={handleSubmit}>
        <div class="space-y-2">
          <label class="text-sm font-medium" for="name">
            Name
          </label>
          <input
            id="name"
            type="text"
            required
            autocomplete="name"
            value={name()}
            onInput={(event) => setName(event.currentTarget.value)}
            class="border-input bg-background focus-visible:ring-ring h-10 w-full rounded-md border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
          />
        </div>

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
          <label class="text-sm font-medium" for="username">
            Username <span class="text-muted-foreground font-normal">(optional)</span>
          </label>
          <input
            id="username"
            type="text"
            autocomplete="username"
            value={username()}
            onInput={(event) => setUsername(event.currentTarget.value)}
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
            minlength={8}
            autocomplete="new-password"
            value={password()}
            onInput={(event) => setPassword(event.currentTarget.value)}
            class="border-input bg-background focus-visible:ring-ring h-10 w-full rounded-md border px-3 text-sm focus-visible:ring-2 focus-visible:outline-none"
          />
        </div>

        <Show when={error()}>
          {(message) => <p class="text-destructive text-sm">{message()}</p>}
        </Show>

        <Button type="submit" class="w-full" disabled={pending()}>
          {pending() ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <p class="text-muted-foreground text-center text-sm">
        Already have an account?{" "}
        <Link to="/sign-in" class="text-primary font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </main>
  );
};

export const Route = createFileRoute("/sign-up")({
  component: SignUpPage,
});
