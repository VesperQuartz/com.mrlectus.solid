import { TanStackDevtools } from "@tanstack/solid-devtools";
import { TanStackRouterDevtoolsPanel } from "@tanstack/solid-router-devtools";

export const Devtools = () => (
  <TanStackDevtools
    config={{
      position: "bottom-right",
    }}
    plugins={[
      {
        name: "TanStack Router",
        render: <TanStackRouterDevtoolsPanel />,
      },
    ]}
  />
);
