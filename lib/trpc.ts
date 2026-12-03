import type { AppRouter } from "@/server/router";
import { createTRPCClient, httpBatchLink, routerType } from "@trpc/client";

export const trpc = createTRPCClient({
  router: routerType<AppRouter>(),
  links: [httpBatchLink({ url: "/api/trpc" })],
});

export function getErrorMessage(err: unknown, fallback: string) {
  return err instanceof Error ? err.message : fallback;
}
