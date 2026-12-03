import type { AppRouter } from "@/server/router";
import { createTRPCClient, httpBatchLink, routerType } from "@trpc/client";

export const trpc = createTRPCClient({
  router: routerType<AppRouter>(),
  links: [httpBatchLink({ url: "/api/trpc" })],
});

// A ideia dessa função é extrair uma mensagem legível de qualquer erro
// (o tRPC já traz a mensagem do servidor).
export function getErrorMessage(err: unknown, fallback: string) {
  return err instanceof Error ? err.message : fallback;
}
