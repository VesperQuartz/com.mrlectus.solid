import type { JSX } from "@solidjs/web";
import { QueryClient, QueryClientProvider } from "@tanstack/solid-query";

const queryClient = new QueryClient();

const AppTanstackQueryProvider = (props: { children: JSX.Element }) => (
  <QueryClientProvider client={queryClient}>{props.children}</QueryClientProvider>
);

export default AppTanstackQueryProvider;
