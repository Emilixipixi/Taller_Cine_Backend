const blacklist = new Set<string>();

export function invalidarToken(token: string): void {
  blacklist.add(token);
}

export function estaInvalidado(token: string): boolean {
  return blacklist.has(token);
}