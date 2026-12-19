type FactLike = { value?: string | null; verified?: { status?: string | null } | null } | null | undefined

/**
 * Shows a verified-fact value. Unverified or missing values get a dotted marker in preview builds
 * (production builds cannot contain them: see `pnpm guard`).
 */
export function Fact({ fact, fallback = 'To be confirmed' }: { fact: FactLike; fallback?: string }) {
  const value = fact?.value?.trim()
  const verified = fact?.verified?.status === 'verified'
  if (!value) return <span className="unverified" title="Not yet confirmed by ASUL">{fallback}</span>
  return verified ? <>{value}</> : <span className="unverified" title="Not yet confirmed by ASUL">{value}</span>
}
