import {
  ClientOnly,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/solid-router";
import type { JSX } from "@solidjs/web";
import { lazy, Loading } from "solid-js";

import styleCss from "../globals.css?url";
import TanStackQueryProvider from "../integrations/tanstack-query/provider.tsx";

const Devtools = import.meta.env.DEV
  ? lazy(() =>
      import("../components/devtools.tsx").then((module) => ({
        default: module.Devtools,
      })),
    )
  : null;

const RootComponent = (props: { children: JSX.Element }) => {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <TanStackQueryProvider>{props.children}</TanStackQueryProvider>
        <ClientOnly>
          {Devtools && (
            <Loading fallback={null}>
              <Devtools />
            </Loading>
          )}
        </ClientOnly>
        <Scripts />
      </body>
    </html>
  );
};

export const Route = createRootRouteWithContext()({
  head: () => ({
    links: [{ rel: "stylesheet", href: styleCss }],
  }),
  shellComponent: RootComponent,
});
