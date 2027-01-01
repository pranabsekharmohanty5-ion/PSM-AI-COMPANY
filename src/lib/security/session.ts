import type { AuthorizationPrincipal } from "./authorization";

/**
 * Authentication provider integration is intentionally not faked.
 * Replace this adapter with a verified provider implementation before
 * exposing protected routes or deploying the application.
 */
export interface SessionProvider {
  getPrincipalFromRequest(request: Request): Promise<AuthorizationPrincipal | null>;
}

let provider: SessionProvider | null = null;

export function configureSessionProvider(nextProvider: SessionProvider): void {
  if (provider) throw new Error("Session provider has already been configured");
  provider = nextProvider;
}

export async function requirePrincipal(request: Request): Promise<AuthorizationPrincipal> {
  if (!provider) throw new Error("AUTH_PROVIDER_NOT_CONFIGURED");
  const principal = await provider.getPrincipalFromRequest(request);
  if (!principal || !principal.isActive) throw new Error("UNAUTHENTICATED");
  return principal;
}
